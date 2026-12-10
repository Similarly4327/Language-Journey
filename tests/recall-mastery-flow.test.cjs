'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {createCrashCourseProbe}=require('./app-probe.cjs');
const csv=require('../passport-csv.js');
const cat='vocab-ねこ',dog='vocab-いぬ',key='taal-japanse-leerapp-v1';
const today=new Date(2026,11,7,12).getTime();
const known={historicalIntroducedVocabIds:[cat,dog],introducedVocabIds:[cat,dog]};
const score=(app,id=cat)=>app.state.jlptMilestones.lexemes[id]?.scoreUnits||0;
const card=(direction='nl-jp',round=0)=>({cardId:cat,direction,round,answerChoices:direction==='nl-jp'?['ねこ','いぬ']:['kat','hond']});
function answer(app,{direction='nl-jp',assisted=false,correct=true,round=0}={}){
  app.createFlashcardSession([card(direction,round)],'scheduled');
  app.element(assisted?'fcAssisted':'fcIndependent').onclick();
  app.state.flashcardSession.revealed=true;
  app.flashcardRate(correct?'knew':'again',direction==='nl-jp'?(correct?'ねこ':'いぬ'):(correct?'kat':'hond'));
}
test('routes precede real choices; assisted scores once, recovery keeps the plan and an actual next due review can score',()=>{
  const app=createCrashCourseProbe({now:today,savedState:known});
  app.createFlashcardSession([card()],'scheduled');
  const view=app.element('flashcardView');
  assert.match(view.innerHTML,/Ik weet het.*Goede gok/);
  assert.doesNotMatch(view.innerHTML,/data-fc-answer|>ねこ<|>いぬ</);
  app.element('fcAssisted').onclick();
  assert.match(view.innerHTML,/data-fc-answer/);
  assert.equal(score(app),0);
  app.state.flashcardSession.revealed=true;
  app.flashcardRate('knew','ねこ');
  assert.equal(score(app),6);
  assert.match(view.innerHTML,/Goede gok, goed gekozen \(\+0,02\)/);
  app.flashcardRate('knew','ねこ');
  assert.equal(score(app),6);
  const first=app.state.flashcardProgress.cards[cat+'::nl-jp'];
  assert.equal(first.lastGrade,'hard');
  answer(app,{round:1});
  assert.equal(score(app),6);
  assert.deepEqual(app.state.flashcardProgress.cards[cat+'::nl-jp'],first);
  answer(app,{direction:'jp-nl'});
  assert.equal(score(app),6);
  const saved=app.saved(),later=createCrashCourseProbe({now:first.dueAt,savedState:saved.state,savedRanks:saved.ranks});
  answer(later);
  assert.equal(score(later),66);
  assert.match(later.element('flashcardView').innerHTML,/Zelfstandig goed \(\+0,20\)/);
  assert.deepEqual(Array.from(Object.values(later.state.jlptMilestones.attempts),event=>event.route),['assisted','independent','independent']);
});
test('a confirmed Passport word starts at zero and the true flip path needs explicit self-assessment',()=>{
  const app=createCrashCourseProbe({now:today});
  const input=csv.exportCSV({items:[{lemma:'します',reading:'します',meaning:'doen',explanation:'Beleefde vorm.'}]});
  const plan=app.passportImportPlan(input);
  assert.equal(app.applyPassportImport(plan.rows,app.state.passportKnowledge),true);
  assert.match(app.dictionaryArticleHtml(app.dictionaryById['passport-1']),/Beleefde vorm/);
  assert.equal(score(app,'passport-1'),0);
  const item={cardId:'passport-1',direction:'nl-jp',answerChoices:['します']};
  app.createFlashcardSession([item],'scheduled');
  const view=app.element('flashcardView');
  assert.doesNotMatch(view.innerHTML,/します/);
  app.element('fcAssisted').onclick();
  assert.doesNotMatch(view.innerHTML,/します/);
  app.element('fcShowSolution').onclick();
  assert.match(view.innerHTML,/id="fcSolution">します/);
  assert.doesNotMatch(view.innerHTML,/Had ik goed/);
  app.element('fcSolutionNext').onclick();
  assert.equal(score(app,'passport-1'),0);
  assert.equal(app.state.flashcardProgress.cards['passport-1::nl-jp'],undefined);
  app.createFlashcardSession([item],'scheduled');
  app.element('fcIndependent').onclick();
  assert.match(view.innerHTML,/Had ik goed/);
  assert.equal(score(app,'passport-1'),0);
  app.element('fcSelfCorrect').onclick();
  assert.equal(score(app,'passport-1'),60);
  const backup=app.passportBackup.export(),restored=createCrashCourseProbe({now:today});
  const preview=restored.passportBackup.preview(backup);
  assert.equal(restored.passportBackup.restore(preview,{confirmed:true}).ok,true);
  const reloaded=createCrashCourseProbe({now:today,savedState:restored.persisted().state});
  assert.equal(score(reloaded,'passport-1'),60);
});
test('legacy backup is exact and historical full credit remains after a real lapse',()=>{
  const oldProgress={dueAt:today,intervalDays:7,repetitions:3,lapses:0,lastReviewedAt:today-604800000,lastGrade:'knew'};
  const source={...known,jlptMilestones:{version:2,scale:'LJ-JLPT-v2',lexemes:{[cat]:{everMastered:true,creditUnits:5}},attempts:{old:{correct:true}}},
    flashcardProgress:{version:1,cards:{[cat+'::nl-jp']:oldProgress}}};
  const original=JSON.stringify({version:9,state:source,ranks:{}});
  const sharedStorage=new Map([[key,original]]),app=createCrashCourseProbe({sharedStorage,now:today});
  assert.equal(sharedStorage.get(key+':before-recall-mastery-v4'),original);
  assert.deepEqual(JSON.parse(JSON.stringify(app.state.flashcardProgress.cards[cat+'::nl-jp'])),oldProgress);
  answer(app,{correct:false});
  assert.equal(score(app),318);
  assert.equal(app.state.flashcardProgress.cards[cat+'::nl-jp'].dueAt,today+21600000);
  assert.equal(app.state.jlptMilestones.attempts.old.correct,true);
  assert.match(app.element('flashcardView').innerHTML,/Nog oefenen \(−0,04\)/);
  app.saved();
  const reloaded=createCrashCourseProbe({sharedStorage,now:today+21600000});
  assert.equal(score(reloaded),318);
  assert.ok(reloaded.getRecallSession().queue.some(q=>q.cardId===cat&&q.direction==='nl-jp'));
});

test('checkpoint quota leaves the exact legacy mastery and SRS in ordinary saves, imports and emergency export',()=>{
  const card={dueAt:today,intervalDays:7,repetitions:3,lapses:0,lastReviewedAt:today-604800000,lastGrade:'knew'};
  const legacy={...known,jlptMilestones:{version:2,scale:'LJ-JLPT-v2',lexemes:{[cat]:{everMastered:true,creditUnits:5}},attempts:{old:{correct:true}}},
    jlptPracticeScores:{version:1,words:{'vocab-いぬ':{units:2}}},flashcardProgress:{version:1,cards:{[cat]:card}}};
  const original=JSON.stringify({version:9,state:legacy,ranks:{}}),checkpoint=key+':before-recall-mastery-v4';
  const sharedStorage=new Map([[key,original],[checkpoint,'existing recovery point']]);
  const onStorageWrite=target=>{if(target.startsWith(checkpoint))throw new DOMException('fixture','QuotaExceededError')};
  const app=createCrashCourseProbe({sharedStorage,now:today,onStorageWrite});
  assert.equal(score(app),330,'legacy mastery is visible');
  app.createFlashcardSession([{cardId:cat,direction:'jp-nl',answerChoices:['kat']}],'scheduled');
  assert.equal(app.state.flashcardSession,null,'scheduled Recall does not mutate a read-only mastery view');
  assert.equal(app.saveProgress(),true);
  const input=csv.exportCSV({items:[{lemma:'先生',reading:'せんせい',meaning:'leraar'}]});
  assert.equal(app.applyPassportImport(app.passportImportPlan(input).rows,app.state.passportKnowledge),true);
  const durable=app.persisted().state;
  for(const field of ['jlptMilestones','jlptPracticeScores','flashcardProgress']){
    assert.deepEqual(durable[field],legacy[field]);
    assert.deepEqual(JSON.parse(app.passportBackup.export()).progress.state[field],legacy[field]);
  }
  assert.equal(sharedStorage.get(checkpoint),'existing recovery point');
  const reload=createCrashCourseProbe({sharedStorage,now:today,onStorageWrite});
  assert.equal(score(reload),330);
  const before=sharedStorage.get(key);
  assert.equal(reload.applyPassportImport(reload.passportImportPlan(input).rows,reload.state.passportKnowledge),true);
  assert.equal(sharedStorage.get(key),before);

  const converted=createCrashCourseProbe({sharedStorage,now:today});
  assert.equal(sharedStorage.get(checkpoint+':1'),before);
  assert.equal(converted.saveProgress(),true);
  assert.equal(converted.persisted().state.jlptMilestones.version,4);
  assert.equal(sharedStorage.get(checkpoint),'existing recovery point');
});
