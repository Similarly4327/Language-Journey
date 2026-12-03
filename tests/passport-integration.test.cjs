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
  assert.match(app.jlptProgressHtml(),/0,2 \/ 1000/);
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

test('eleven confirmed lexemes move 292 to 303 and contribute 2.2 word equivalents without reviews',()=>{
  const introducedVocabIds=content.vocabCatalog.filter(word=>!word.legacy).slice(0,292).map(word=>word.id);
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
  assert.match(app.jlptProgressHtml(),/2,2 \/ 1000/);
  assert.deepEqual(Object.keys(app.state.jlptMilestones.attempts),[]);
  assert.deepEqual(Object.keys(app.state.jlptMilestones.kanji),[]);
  assert.deepEqual(Object.keys(app.state.flashcardProgress.cards),[]);
  assert.equal(apply(app,plan(app,entries).rows),true);
  const reload=createCrashCourseProbe({sharedStorage});
  assert.equal(reload.knowledgeSnapshot().vocab,303);
  assert.deepEqual(Array.from(reload.progressSummaryPoints('words'),point=>point.value),[292,303]);
  assert.equal(reload.totalStudySeconds(),300);
  assert.match(reload.jlptProgressHtml(),/2,2 \/ 1000/);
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
  const milestones=require('../language-journey-content/jlpt-milestones.js');
  const profile=milestones.empty();
  profile.lexemes['passport-1']={streak:3,creditUnits:3};
  profile.lexemes['vocab-かばん']={streak:2,creditUnits:2};
  const app=createCrashCourseProbe({savedState:{introducedVocabIds:['vocab-かばん'],jlptMilestones:profile,passportKnowledge:{version:1,entries:[{...future,id:'passport-1'}]}}});
  assert.equal(app.knowledgeSnapshot().vocab,1);
  assert.equal(app.passportWordCount(app.passportItems()),1);
  assert.match(app.jlptProgressHtml(),/0,6 \/ 1000/);
  assert.equal(app.state.jlptMilestones.lexemes['passport-1'].creditUnits,3);
  assert.equal(app.state.jlptMilestones.lexemes['vocab-かばん'].creditUnits,2);
});
