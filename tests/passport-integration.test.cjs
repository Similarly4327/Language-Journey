const test=require('node:test');
const assert=require('node:assert/strict');
const csv=require('../passport-csv.js');
const content=require('../language-journey-content/content.js');
const {createCrashCourseProbe}=require('./app-probe.cjs');

const personal={lemma:'怖い',reading:'こわい',meaning:'eng',contexts:[{example_sentence:'この本は怖いです。',example_translation:'Dit boek is eng.'}]};
const future={lemma:'かばん',reading:'かばん',meaning:'tas'};
const plan=(app,items)=>app.passportImportPlan(csv.exportCSV({items}));
const apply=(app,rows)=>app.applyPassportImport(rows,app.state.passportKnowledge);

test('the primary Progress button opens Passport and both backup actions even after visiting Knowledge',()=>{
  const app=createCrashCourseProbe({savedState:{progressTab:'knowledge'}});
  app.renderSession();
  assert.equal(app.element('progressPassport').innerHTML,'');
  app.toggleProgress();
  assert.equal(app.state.progressTab,'progress');
  const passport=app.element('progressPassport').innerHTML;
  for(const id of ['passportExport','passportImport','passportBackupExport','passportBackupImport'])assert.ok(passport.includes(`id="${id}"`));
});

test('confirmed Passport imports use course identity or a stable personal card without awarding progress',()=>{
  const sharedStorage=new Map();
  const app=createCrashCourseProbe({sharedStorage,savedRanks:{'l4-1':{rank:'Gold',attempts:3}}});
  const original=app.persisted();
  const preview=plan(app,[personal,future]);
  assert.equal(preview.valid,true);
  assert.ok(preview.rows.some(row=>row.officialId==='vocab-かばん'));
  assert.equal(app.persisted().state.passportKnowledge,undefined);
  assert.equal(apply(app,preview.rows),true);
  assert.equal(app.rankState['l4-1'].rank,'Gold');
  assert.equal(app.rankState['l12-3'].rank,null);
  assert.equal(app.state.thematicCompleted['l12-3'],undefined);
  assert.equal(app.state.jlptMilestones.lexemes['vocab-かばん'],undefined);
  assert.ok(app.recallCards('jp-nl').some(card=>card.id==='vocab-かばん'));
  const imported=app.recallCards('jp-nl').find(card=>card.kana==='こわい');
  assert.equal(imported.id,'passport-1');assert.equal(imported.audioKey,null);
  assert.match(app.dictionaryArticleHtml(app.dictionaryById[imported.id]),/この本は怖いです/);
  const same=plan(app,[personal,future]);
  assert.equal(apply(app,same.rows),true);
  assert.equal(app.state.passportKnowledge.entries.length,2);
  assert.equal(app.state.passportKnowledge.entries[0].contexts.length,1);
  app.state.flashcardProgress.cards['passport-1::jp-nl']={repetitions:2,intervalDays:3,lapses:0,dueAt:400,lastReviewedAt:100,lastGrade:'knew'};
  assert.equal(app.saveProgress(),true);
  const reloaded=createCrashCourseProbe({sharedStorage});
  assert.equal(reloaded.state.flashcardProgress.cards['passport-1::jp-nl'].repetitions,2);
  assert.equal(reloaded.state.passportKnowledge.entries[0].id,imported.id);
  assert.ok(reloaded.passportItems().some(item=>item.id===imported.id));
  assert.equal(reloaded.rankState['l4-1'].rank,original.ranks['l4-1'].rank);
});

test('additional senses have separate cards, one word in the export, and a round-trip-safe preview',()=>{
  const app=createCrashCourseProbe();
  assert.equal(apply(app,plan(app,[personal]).rows),true);
  const extra={...personal,record_type:'SENSE',lexeme_id:'passport-1',meaning:'beangstigend',contexts:[]};
  const preview=plan(app,[extra]);
  assert.equal(preview.rows[0].status,'new-sense');
  assert.equal(apply(app,preview.rows),true);
  const items=app.passportItems();
  assert.equal(app.passportWordCount(items),1);
  assert.match(app.jlptProgressHtml(),/0 \/ 1000/);
  assert.equal(items.filter(item=>['SENSE','VOCABULARY'].includes(item.record_type)).length,2);
  assert.equal(app.passportImportPlan(csv.exportCSV({items})).valid,true);
  const fresh=createCrashCourseProbe(),roundTrip=plan(fresh,items);
  assert.equal(roundTrip.valid,true);
  assert.equal(apply(fresh,roundTrip.rows),true);
  assert.equal(fresh.passportWordCount(fresh.passportItems()),1);
  assert.match(app.dictionaryArticleHtml(app.dictionaryById['passport-1']),/beangstigend/);
  assert.equal(app.passportBackup.preview(app.passportBackup.export()).knownWordCount,1);
});

test('supplementary context on a seen word preserves its existing Recall eligibility',()=>{
  const app=createCrashCourseProbe({savedState:{vocabFirstSeen:{'vocab-かばん':'2026-11-27'}}});
  const seen=app.dictionaryById['vocab-かばん'];
  assert.equal(app.knowledgeWordIsKnown(seen),true);
  assert.ok(!app.recallCards('jp-nl').some(card=>card.id===seen.id));
  assert.equal(apply(app,plan(app,[{...future,explanation:'Een tas die je draagt.'}]).rows),true);
  assert.equal(app.state.passportKnowledge.entries[0].contextOnly,true);
  assert.ok(!app.recallCards('jp-nl').some(card=>card.id===seen.id));
  assert.match(app.dictionaryArticleHtml(seen),/Een tas die je draagt/);
});

test('eleven confirmed lexemes move 292 to 303 and award no credit without reviews',()=>{
  const {canonicalId}=require('../language-journey-content/lexemes.js');
  const introducedVocabIds=content.vocabCatalog.filter(word=>!word.legacy&&canonicalId(word.id)===word.id).slice(0,292).map(word=>word.id);
  const sharedStorage=new Map();
  const at='2026-12-03T11:05:00.000Z',now=Date.parse('2026-12-03T12:15:00.000Z');
  const lesson={id:'lesson-session',title:'Les',startedAt:'2026-12-03T11:00:00.000Z',endedAt:at,effectiveSeconds:300,snapshotEnd:{at,vocab:292,kanjiEncountered:2}};
  const app=createCrashCourseProbe({sharedStorage,now,savedState:{introducedVocabIds,studyTracker:{sessions:[lesson],events:[]}}});
  const entries=[...'あいうえおかきくけこさ'].map(kana=>({lemma:`テスト${kana}`,reading:`てすと${kana}`,meaning:`testwoord ${kana}`}));
  const preview=plan(app,entries);
  assert.equal(preview.valid,true);
  assert.equal(app.knowledgeSnapshot().vocab,292);
  assert.equal(apply(app,preview.rows),true);
  assert.equal(app.knowledgeSnapshot().vocab,303);
  assert.deepEqual(Array.from(app.progressSummaryPoints('words'),point=>[point.at,point.value]),[[Date.parse(at),292],[now,303]]);
  assert.equal(app.state.studyTracker.events.at(-1).title,'Language Passport — 11 nieuwe woorden toegevoegd');
  assert.equal(app.totalStudySeconds(),300);
  assert.deepEqual(Array.from(app.progressSummaryPoints('kanji'),point=>point.value),[2]);
  assert.equal(app.passportWordCount(app.passportItems()),303);
  assert.match(app.jlptProgressHtml(),/0 \/ 1000/);
  assert.deepEqual(Object.keys(app.state.jlptMilestones.attempts),[]);
  assert.deepEqual(Object.keys(app.state.jlptMilestones.kanji),[]);
  assert.deepEqual(Object.keys(app.state.flashcardProgress.cards),[]);
  assert.equal(apply(app,plan(app,entries).rows),true);
  const reload=createCrashCourseProbe({sharedStorage});
  assert.equal(reload.knowledgeSnapshot().vocab,303);
  assert.deepEqual(Array.from(reload.progressSummaryPoints('words'),point=>point.value),[292,303]);
  assert.equal(reload.totalStudySeconds(),300);
  assert.match(reload.jlptProgressHtml(),/0 \/ 1000/);
  assert.equal(reload.dictionarySearch(entries[0].lemma)[0].id,'passport-1');
  assert.ok(reload.recallCards('jp-nl').some(card=>card.id==='passport-1'));
});

test('a saved Passport import without a measurement is reconciled once at the real time of loading',()=>{
  const at='2026-12-03T11:05:00.000Z',now=Date.parse('2026-12-03T13:00:00.000Z');
  const sharedStorage=new Map();
  const history={sessions:[{id:'lesson',startedAt:at,endedAt:at,effectiveSeconds:60,snapshotEnd:{at,vocab:0}}],events:[]};
  const app=createCrashCourseProbe({now,sharedStorage,savedState:{studyTracker:history,passportKnowledge:{version:1,entries:[{...personal,id:'passport-1',acquiredAt:'2026-12-03T11:15:00.000Z'}]}}});
  assert.deepEqual(Array.from(app.progressSummaryPoints('words'),p=>[p.at,p.value]),[[Date.parse(at),0],[now,1]]);
  assert.equal(app.persisted().state.studyTracker.events[0].at,new Date(now).toISOString());
  assert.equal(app.totalStudySeconds(),60);
  const reload=createCrashCourseProbe({now:now+3600000,sharedStorage});
  assert.equal(reload.state.studyTracker.events.length,1);
  assert.equal(reload.progressSummaryPoints('words').at(-1).at,now);
});

test('failed Passport persistence does not publish an import measurement',()=>{
  const app=createCrashCourseProbe({failSave:true});
  assert.equal(apply(app,plan(app,[personal]).rows),false);
  assert.equal(app.state.passportKnowledge.entries.length,0);
  assert.equal(app.state.studyTracker.events.length,0);
});

test('an earlier personal import and its later course identity keep a single introduction and strongest existing evidence',()=>{
  const {createCrashCourseProbe}=require('./app-probe.cjs');
  const profile={version:2,scale:'LJ-JLPT-v2',lexemes:{'passport-1':{streak:3,creditUnits:3},'vocab-かばん':{streak:2,creditUnits:2}}};
  const app=createCrashCourseProbe({savedState:{introducedVocabIds:['vocab-かばん'],jlptMilestones:profile,passportKnowledge:{version:1,entries:[{...future,id:'passport-1'}]}}});
  assert.equal(app.knowledgeSnapshot().vocab,1);
  assert.equal(app.passportWordCount(app.passportItems()),1);
  assert.match(app.jlptProgressHtml(),/0,6 \/ 1000/);
  assert.equal(app.state.jlptMilestones.lexemes['passport-1'],undefined);
  assert.equal(app.state.jlptMilestones.lexemes['vocab-かばん'].scoreUnits,180);
});

test('completed lesson and Passport delta survive reload with the full profile preserved',()=>{
  const {canonicalId}=require('../language-journey-content/lexemes.js');
  const lesson=content.thematicCourses[10].lessons[0];
  const lessonWords=lesson.didactics.newWordIds;
  const initialIds=['vocab-ただしい',...content.vocabCatalog.filter(word=>!word.legacy&&canonicalId(word.id)===word.id&&!lessonWords.includes(word.id)).slice(0,327).map(word=>word.id)];
  const sharedStorage=new Map(),now=Date.parse('2026-12-09T12:15:00Z');
  const reviewKey=`${initialIds[1]}::jp-nl`,review={repetitions:2,dueAt:now+86400000};
  const oldAt='2026-12-08T08:27:00Z';
  const oldSession={id:'old',startedAt:oldAt,endedAt:oldAt,effectiveSeconds:63720,snapshotEnd:{at:oldAt,vocab:328}};
  const app=createCrashCourseProbe({sharedStorage,now,savedState:{introducedVocabIds:initialIds,flashcardProgress:{version:1,cards:{[reviewKey]:review}},studyTracker:{sessions:[oldSession],events:[]}}});
  assert.equal(app.knowledgeSnapshot().vocab,328);
  app.state.level=10;app.openThematicLesson(0);
  app.state.thematicCompleted[lesson.id]={A:true,B:false};
  app.beginStudySession({title:lesson.title,source:'lesson:thematic'});
  app.state.introducedVocabIds=[...new Set([...initialIds,...lessonWords])];
  Object.assign(app.state.thematic,{part:'B',step:'questions',answered:true,questionIndex:0,correct:1});
  app.thematicNextQuestion(1,'done');
  assert.equal(app.knowledgeSnapshot().vocab,337);
  assert.equal(app.persisted().ranks[lesson.id].rank,'Copper');
  const reopened=createCrashCourseProbe({sharedStorage,now:now+60000});
  assert.equal(reopened.passportWordCount(reopened.passportItems()),337);
  assert.deepEqual(reopened.persisted().state.thematicCompleted[lesson.id],{A:true,B:true});
  assert.equal(reopened.saveProgress(),true);
  const words=[{lemma:'先生',reading:'せんせい',meaning:'leraar'},{lemma:'はなします',reading:'はなします',meaning:'spreken'},{lemma:'そのあと',reading:'そのあと',meaning:'daarna'}];
  const kanji=['先','生'].map(lemma=>({record_type:'KANJI',lemma}));
  const known=[{lemma:'正しい',reading:'ただしい',meaning:'correct',lexeme_id:'wrong-id'},{lemma:'間違い',reading:'まちがい',meaning:'vergissing',lexeme_id:'vocab-ただしい'}];
  const preview=plan(reopened,[...words,...kanji,...known]);
  assert.equal(preview.valid,true);
  assert.deepEqual(Array.from(preview.rows,row=>row.status),['personal','personal','personal','kanji','kanji','duplicate','duplicate']);
  const before=reopened.persisted(),beforeKanji=reopened.knowledgeSnapshot().kanjiEncountered;
  assert.equal(apply(reopened,preview.rows),true);
  const after=reopened.persisted();
  const {passportKnowledge:afterKnowledge,studyTracker:afterTracker,...afterState}=after.state;
  const {passportKnowledge:beforeKnowledge,studyTracker:beforeTracker,...beforeState}=before.state;
  assert.deepEqual(afterState,beforeState);
  assert.deepEqual(after.ranks,before.ranks);
  assert.deepEqual(after.itemMastery,before.itemMastery);
  assert.deepEqual(after.vocabMastery,before.vocabMastery);
  assert.deepEqual(afterTracker.sessions,beforeTracker.sessions);
  assert.deepEqual(afterTracker.events.slice(0,-1),beforeTracker.events);
  assert.equal(afterTracker.events.at(-1).snapshot.kanjiEncountered,beforeKanji+2);
  assert.equal(afterTracker.events.at(-1).snapshot.vocab,340);
  assert.deepEqual(afterKnowledge.kanji,['先','生']);
  const recovery=JSON.parse(sharedStorage.get('taal-japanse-leerapp-v1:passport-import-recovery'));
  assert.deepEqual(recovery.entries,[['passport-1',null],['passport-2',null],['passport-3',null]]);
  assert.deepEqual(recovery.kanji,['先','生']);
  assert.deepEqual(beforeKnowledge.kanji,[]);
  assert.equal(reopened.passportWordCount(reopened.passportItems()),340);
  const final=createCrashCourseProbe({sharedStorage,now:now+120000});
  assert.equal(final.passportWordCount(final.passportItems()),340);
  assert.equal(final.knowledgeSnapshot().kanjiEncountered,beforeKanji+2);
  assert.equal(final.kanjiInventory().unlocked,reopened.kanjiInventory().unlocked);
  assert.equal(final.currentLessonRank(lesson.id),'Copper');
  assert.ok(final.passportItems().some(item=>item.record_type==='KANJI'&&item.lemma==='先'));
  const saved=sharedStorage.get('taal-japanse-leerapp-v1');
  assert.ok(plan(final,[...words,...kanji,...known]).rows.every(row=>row.status==='duplicate'));
  assert.equal(apply(final,plan(final,[...words,...kanji,...known]).rows),true);
  assert.equal(sharedStorage.get('taal-japanse-leerapp-v1'),saved);
  assert.equal(plan(final,[{record_type:'KANJI',lemma:'先生'}]).valid,false);
  assert.equal(sharedStorage.get('taal-japanse-leerapp-v1'),saved);
  assert.equal(plan(final,[{...known[1],meaning:'verwisseling van loketnummers'}]).rows[0].status,'new-sense');
});

test('a stale Passport preview cannot commit after another tab advances the profile',async()=>{
  const sharedStorage=new Map();
  const queued=[];
  const locks={request(_key,action){return new Promise(resolve=>queued.push(()=>resolve(action())))}};
  const reader=createCrashCourseProbe({sharedStorage,locks});
  const learner=createCrashCourseProbe({sharedStorage,locks});
  const preview=plan(reader,[personal]);
  learner.state.introducedVocabIds.push('vocab-ねこ');
  const importing=apply(reader,preview.rows),saving=learner.saveProgress();
  queued.pop()();
  assert.equal(await saving,true);
  const durable=sharedStorage.get('taal-japanse-leerapp-v1');
  queued.shift()();
  assert.equal(await importing,false);
  assert.equal(reader.state.passportKnowledge.entries.length,0);
  assert.equal(sharedStorage.get('taal-japanse-leerapp-v1'),durable);
  assert.ok(learner.persisted().state.introducedVocabIds.includes('vocab-ねこ'));
});

test('a legacy spelling variant retains its personal notes and review without a second counted word',()=>{
  const review={repetitions:2,dueAt:2000};
  const app=createCrashCourseProbe({savedState:{
    introducedVocabIds:['vocab-ただしい'],
    flashcardProgress:{version:1,cards:{'passport-1::jp-nl':review}},
    passportKnowledge:{version:1,entries:[{id:'passport-1',lemma:'正しい',reading:'ただしい',meaning:'correct',note:'Mijn bron'}]}
  }});
  assert.equal(app.knowledgeSnapshot().vocab,1);
  assert.ok(app.recallCards('jp-nl').some(card=>card.id==='passport-1'&&card.officialId==='vocab-ただしい'));
  assert.match(app.dictionaryArticleHtml(app.dictionaryById['passport-1']),/Mijn bron/);
  assert.equal(app.state.flashcardProgress.cards['passport-1::jp-nl'].repetitions,2);
});

test('a compact checkpoint allows import when an additional full profile would exceed quota',()=>{
  const sharedStorage=new Map(),storageKey='taal-japanse-leerapp-v1';
  const size=storage=>[...storage].reduce((bytes,[key,value])=>bytes+(key.length+value.length)*2,0);
  let quota=Infinity;
  const app=createCrashCourseProbe({sharedStorage,onStorageWrite(key,value,storage){
    if(size(new Map([...storage,[key,value]]))>quota)throw Object.assign(new Error('quota'),{name:'QuotaExceededError'});
  }});
  assert.equal(app.saveProgress(),true);
  const original=sharedStorage.get(storageKey);
  quota=size(sharedStorage)+6000;
  assert.ok(size(sharedStorage)+original.length*2>quota,'an additional full snapshot would fail');
  assert.equal(apply(app,plan(app,[personal]).rows),true);
  assert.ok(sharedStorage.get(`${storageKey}:passport-import-recovery`).length<500);
  assert.equal(createCrashCourseProbe({sharedStorage}).knowledgeSnapshot().vocab,1);
});

test('failed or unverified imports preserve progress and can be retried',()=>{
  for(const [failure,reason] of [['QuotaExceededError','quota'],['SecurityError','security'],['drop','unverified']]){
    const sharedStorage=new Map(),key='taal-japanse-leerapp-v1';
    let activeFailure=null;
    const app=createCrashCourseProbe({sharedStorage,onStorageWrite(target){
      if(target!==key||!activeFailure)return;
      if(activeFailure==='drop')return false;
      throw Object.assign(new Error('simulated write failure'),{name:activeFailure});
    }});
    const raw=sharedStorage.get(key),before=JSON.stringify(app.state.passportKnowledge),history=JSON.stringify(app.state.studyTracker);
    activeFailure=failure;
    assert.equal(apply(app,plan(app,[personal]).rows),false);
    assert.equal(app.passportImportError(),reason);
    assert.equal(sharedStorage.get(key),raw);
    assert.equal(JSON.stringify(app.state.passportKnowledge),before);
    assert.equal(JSON.stringify(app.state.studyTracker),history);
    activeFailure=null;
    assert.equal(apply(app,plan(app,[personal]).rows),true);
    assert.equal(app.knowledgeSnapshot().vocab,1);
  }
});

test('a serialization failure cannot publish knowledge and a canceled lock wait cannot commit it',async()=>{
  const sharedStorage=new Map(),key='taal-japanse-leerapp-v1';
  let release;
  const app=createCrashCourseProbe({sharedStorage,locks:{request(_key,action){return new Promise((resolve,reject)=>{release=()=>{try{resolve(action())}catch(error){reject(error)}}})}}});
  const raw=sharedStorage.get(key),rows=plan(app,[personal]).rows;
  let active=true;
  const canceled=app.applyPassportImport(rows,app.state.passportKnowledge,()=>active);
  active=false;release();
  assert.equal(await canceled,false);
  assert.equal(sharedStorage.get(key),raw);
  app.state.studyTracker.events.push({test:1n});
  const failed=apply(app,rows);release();
  assert.equal(await failed,false);
  assert.equal(app.passportImportError(),'failed');
  assert.equal(sharedStorage.get(key),raw);
  assert.equal(app.state.passportKnowledge.entries.length,0);
});

test('the verified Japanese polite form keeps one lexeme, one Recall ID and its exact acquired form',()=>{
  const base={lemma:'話す',reading:'はなす',meaning:'spreken'};
  const polite={lemma:'はなします',reading:'はなします',meaning:'praten / spreken',contexts:[{example_sentence:'先生と はなします。'}]};
  for(const existing of [false,true]){
    const sharedStorage=new Map(),app=createCrashCourseProbe({sharedStorage});
    if(existing)assert.equal(apply(app,plan(app,[base]).rows),true);
    const preview=plan(app,[polite]);
    assert.equal(preview.rows[0].status,existing?'form':'personal');
    assert.equal(apply(app,preview.rows),true);
    const fresh=createCrashCourseProbe({sharedStorage});
    assert.equal(fresh.passportWordCount(fresh.passportItems()),1);
    assert.equal(fresh.recallCards('jp-nl').filter(card=>card.id==='passport-1').length,1);
    assert.match(fresh.dictionaryArticleHtml(fresh.dictionaryById['passport-1']),/先生と はなします/);
    assert.equal(fresh.dictionarySearch('話す')[0].id,'passport-1');
    assert.equal(fresh.dictionarySearch('はなします')[0].id,'passport-1');
    assert.equal(apply(fresh,plan(fresh,[polite,base]).rows),true);
    assert.equal(fresh.knowledgeSnapshot().vocab,1);
    assert.equal(fresh.kanjiInventory().encountered,0);
  }
});
