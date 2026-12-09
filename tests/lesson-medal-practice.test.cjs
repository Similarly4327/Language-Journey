const test=require('node:test');
const assert=require('node:assert/strict');
const {createCrashCourseProbe}=require('./app-probe.cjs');
function ready(level=11,index=0){
  const app=createCrashCourseProbe({now:new Date(2026,11,9,12).getTime()});
  const lesson=app.thematicCourses[level-1].lessons[index];
  app.state.level=level-1;app.state.screen='module';app.state.thematicCompleted[lesson.id]={A:true,B:true};app.rankState[lesson.id].rank='Copper';app.openThematicLesson(index);
  app.element('lessonMedalStart').onclick();return{app,lesson};
}
function answerNext(app,correct){const course=app.activeWordCrashCourse,q=course.queue[course.index];q.revealed=true;q.answerUnlockAt=0;assert.equal(app.answerWordCrashCourse(correct?q.correct:'incorrect'),true);app.advanceWordCrashCourse()}
test('lesson decks use actual new words, two separated directions and no credit',()=>{
  for(const [level,index,count] of [[11,0,20],[12,3,16],[13,2,16],[14,1,16]]){
    const {app}=ready(level,index),course=app.activeWordCrashCourse;assert.equal(course.deck.length,count);
    for(let i=1;i<course.deck.length;i++)assert.notEqual(course.deck[i].word.id,course.deck[i-1].word.id);
    const before=JSON.stringify([app.itemMastery,app.vocabMastery,app.state.flashcardProgress,app.state.introducedVocabIds]);
    while(course.phase==='initial')answerNext(app,true);
    assert.equal(course.phase,'summary');assert.equal(course.initialCorrect,count);assert.equal(course.resultRank.next,'Silver');
    assert.equal(JSON.stringify([app.itemMastery,app.vocabMastery,app.state.flashcardProgress,app.state.introducedVocabIds]),before);
    assert.equal(app.persisted().state.lessonMedalPractice.phase,'summary');
  }
});
test('base result is final before optional bounded recovery, including refresh',()=>{
  const {app,lesson}=ready(),course=app.activeWordCrashCourse;
  answerNext(app,false);while(course.phase==='initial')answerNext(app,true);
  assert.equal(course.initialCorrect,19);assert.equal(course.queue.length,20);assert.equal(course.phase,'summary');
  const rankAttempts=app.rankState[lesson.id].attempts;assert.equal(app.advanceWordCrashCourse(),false);assert.equal(course.phase,'summary');assert.equal(app.rankState[lesson.id].attempts,rankAttempts);
  const rank=app.rankState[lesson.id].rank,snapshot=app.saved();
  const reload=createCrashCourseProbe({savedState:snapshot.state,savedRanks:snapshot.ranks});reload.state.level=10;reload.openThematicLesson(0);
  assert.equal(reload.activeWordCrashCourse.phase,'summary');assert.equal(reload.activeWordCrashCourse.initialCorrect,19);
  app.element('lessonMedalErrors').onclick();let attempts=0;while(course.phase==='recovery'){answerNext(app,false);attempts++}
  assert.equal(attempts,3);assert.equal(course.phase,'recovery-summary');assert.equal(course.initialCorrect,19);assert.equal(app.rankState[lesson.id].rank,rank);
});
test('introduced kanji are separate reading targets with no pre-answer reading hint',()=>{
  const app=createCrashCourseProbe({savedState:{introducedVocabIds:['vocab-わたし'],kanjiExposureIds:['vocab-わたし'],thematicCompleted:{'l11-home-1':{A:true,B:true}}},savedRanks:{'l4-3':{rank:'Copper'},'l11-home-1':{rank:'Copper'}}});
  app.state.level=10;app.state.screen='module';app.openThematicLesson(0);app.element('lessonMedalStart').onclick();const course=app.activeWordCrashCourse;
  const targets=course.deck.filter(q=>q.kanjiTarget);assert.equal(targets.length,2);assert.equal(course.deck.length,22);assert.ok(targets.every(q=>q.correct==='わたし'));
  while(!course.queue[course.index].kanjiTarget)answerNext(app,true);
  assert.match(app.element('thematicBody').innerHTML,/<h2 lang="ja">私<\/h2>/);assert.doesNotMatch(app.element('thematicBody').innerHTML,/data-speak|reading-support/);
});
test('two failed directions together still have at most three recovery turns per target',()=>{
  const {app}=ready(),course=app.activeWordCrashCourse,id=course.queue[0].word.id;
  while(course.phase==='initial')answerNext(app,course.queue[course.index].word.id!==id);
  app.element('lessonMedalErrors').onclick();let turns=0;while(course.phase==='recovery'){answerNext(app,false);turns++}assert.equal(turns,3);
});
test('each lesson has its own local-day promotion boundary and never downgrades',()=>{
  const {app,lesson}=ready();
  assert.equal(app.applyRank(lesson.id,0,.75).next,'Copper');assert.equal(app.applyRank(lesson.id,1,.75).next,'Silver');assert.equal(app.applyRank(lesson.id,1,.75).next,'Silver');
  const other=app.thematicCourses[10].lessons[1];app.state.thematicCompleted[other.id]={A:true,B:true};assert.equal(app.applyRank(other.id,1,.75).next,'Copper');
  app.setNow(new Date(2026,11,10,0,1).getTime());assert.equal(app.applyRank(lesson.id,1,.75).next,'Gold');assert.equal(app.applyRank(lesson.id,0,.75).next,'Gold');
  const snapshot=app.saved();assert.equal(snapshot.ranks[lesson.id].lastRankUpLocalDate,'2026-12-10');
});
test('A and B finish at the lesson menu and first Copper consumes that lesson day',()=>{
  for(const level of [11,12,13,14]){
    const app=createCrashCourseProbe({feedbackTimers:true}),lesson=app.thematicCourses[level-1].lessons[0];app.state.level=level-1;app.state.screen='module';app.openThematicLesson(0);
    for(const part of ['A','B']){
      app.state.thematic.part=part;app.state.thematic.step='questions';app.state.thematic.questionIndex=1;app.state.thematic.answered=true;app.thematicNextQuestion(2,'done');
      assert.equal(app.state.thematic.step,'lesson');assert.equal(app.state.thematic.part,part);assert.equal(app.state.thematicCompleted[lesson.id][part],true);
      for(let timer=0;timer<app.crashTimers.length;timer++)app.fireCrashTimer(timer);
      assert.equal(app.state.thematic.step,'lesson');
    }
    assert.equal(app.rankState[lesson.id].rank,'Copper');assert.equal(app.applyRank(lesson.id,1,.75).next,'Copper');
    const saved=app.saved(),reload=createCrashCourseProbe({savedState:saved.state,savedRanks:saved.ranks});assert.equal(reload.state.thematic.step,'lesson');assert.equal(reload.rankState[lesson.id].rank,'Copper');
  }
});
