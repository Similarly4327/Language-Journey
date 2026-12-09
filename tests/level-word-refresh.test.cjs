const test=require('node:test');
const assert=require('node:assert/strict');
const {createCrashCourseProbe}=require('./app-probe.cjs');

test('thematic exam tile gates a separate choice and refresh preserves all learning state',()=>{
  for(let level=12;level<=14;level++){
    const p=createCrashCourseProbe(),course=p.thematicCourses[level-1],box=p.element('thematicRefreshTest');
    p.state.level=level-1;
    p.renderThematicList(box,course);
    assert.doesNotMatch(box.innerHTML,/Woorden opfrissen/);
    assert.match(box.innerHTML,/id="thematicExam"[^>]*disabled/);
    for(const lesson of course.lessons)p.state.thematicCompleted[lesson.id]={A:true,B:true};
    p.renderThematicList(box,course);
    p.element('thematicExam').onclick();
    assert.match(box.innerHTML,/Start leveltoets/);
    assert.match(box.innerHTML,/Nieuwe woorden opfrissen/);
    const before=JSON.stringify({state:p.state,ranks:p.rankState,vocab:p.vocabMastery,items:p.itemMastery});
    p.element('levelWordsRefresh').onclick();
    const run=p.activeWordCrashCourse;
    assert.equal(run.refresh,true);
    const expected=new Set(course.lessons.filter(l=>!l.integrationExam).flatMap(l=>l.didactics?.newWordIds||[]));
    assert.equal(run.words.length,expected.size);
    assert.equal(run.deck.length,expected.size*2);
    assert.deepEqual(new Set(run.deck.map(q=>q.direction)),new Set(['jp-nl','nl-jp']));
    while(p.activeWordCrashCourse.phase!=='summary'){
      const q=run.queue[run.index];q.revealed=true;q.answerUnlockAt=0;
      p.answerWordCrashCourse(q.accepted[0]);p.advanceWordCrashCourse();
    }
    assert.match(box.innerHTML,/Terug naar het level-examen/);
    p.completeWordCrashCourse();
    assert.match(box.innerHTML,/Start leveltoets/);
    assert.equal(JSON.stringify({state:p.state,ranks:p.rankState,vocab:p.vocabMastery,items:p.itemMastery}),before);
    p.element('levelWordsRefresh').onclick();p.navigateBack();
    assert.match(box.innerHTML,/Start leveltoets/);
    assert.equal(p.activeWordCrashCourse,null);
  }
});

test('Level 11 integration exam keeps its gate and offers the same optional return path',()=>{
  const p=createCrashCourseProbe(),course=p.thematicCourses[10],box=p.element('level11RefreshTest');
  p.state.level=10;p.state.thematic.level=11;p.state.thematic.lessonIndex=4;p.state.thematic.step='lesson';
  p.renderThematicLesson(box,course);
  assert.match(box.innerHTML,/id="levelWordsRefresh"[^>]*disabled/);
  for(const lesson of course.lessons.slice(0,4))p.state.thematicCompleted[lesson.id]={A:true,B:true};
  p.renderThematicLesson(box,course);
  p.element('levelWordsRefresh').onclick();
  assert.equal(p.activeWordCrashCourse.words.length,40);
  assert.equal(p.activeWordCrashCourse.deck.length,80);
  p.navigateBack();
  assert.match(box.innerHTML,/Begin het examen/);
  assert.match(box.innerHTML,/Nieuwe woorden opfrissen/);
});

test('Level 13 uses its 24 lesson introductions, excluding older context words',()=>{
  const p=createCrashCourseProbe(),course=p.thematicCourses[12],box=p.element('level13Refresh');
  p.state.level=12;
  for(const lesson of course.lessons)p.state.thematicCompleted[lesson.id]={A:true,B:true};
  p.renderThematicList(box,course);p.element('thematicExam').onclick();
  assert.match(box.innerHTML,/24 nieuwe woorden · 48 snelle vragen/);
  p.element('levelWordsRefresh').onclick();
  const ids=new Set(p.activeWordCrashCourse.words.map(word=>word.id));
  assert.equal(ids.size,24);
  for(const id of ['vocab-でんしゃ','vocab-バス','vocab-ホテル','vocab-ひだり'])assert.equal(ids.has(id),false);
  for(const id of ['vocab-きっぷ','vocab-いきさき','vocab-ばんせん'])assert.equal(ids.has(id),true);
});

test('Level 15 uses the annotated first introductions in its lessons',()=>{
  const p=createCrashCourseProbe(),course=p.thematicCourses[14],box=p.element('level15Refresh');
  p.state.level=14;
  for(const lesson of course.lessons)p.state.thematicCompleted[lesson.id]={A:true,B:true};
  p.renderThematicList(box,course);p.element('thematicExam').onclick();
  assert.match(box.innerHTML,/30 nieuwe woorden · 60 snelle vragen/);
});

test('a single-word microblock does not expose later groups as answer options',()=>{
  for(const seed of [1,2,3,7,17]){
    const p=createCrashCourseProbe({seed}),lesson=p.thematicCourses[12].lessons[0];
    const first=lesson.didactics.microblocks[0].wordIds, future=lesson.didactics.microblocks.slice(1).flatMap(block=>block.wordIds);
    assert.deepEqual(first,['vocab-つきます']);
    // Retrieve the exact canonical word from the lesson's own refresher.
    const box=p.element('groupProbe');p.state.level=12;
    for(const l of p.thematicCourses[12].lessons)p.state.thematicCompleted[l.id]={A:true,B:true};
    p.renderThematicList(box,p.thematicCourses[12]);p.element('thematicExam').onclick();p.element('levelWordsRefresh').onclick();
    const words=p.activeWordCrashCourse.words,word=words.find(item=>item.id===first[0]);
    p.state.introducedVocabIds=[word.id];
    for(const q of p.wordCrashCourseDeck([word])){
      const later=words.filter(item=>future.includes(item.id)).flatMap(item=>[item.jp,item.meaning]);
      assert.equal(q.choices.some(choice=>later.includes(choice)),false);
    }
  }
});

test('refresh never substitutes untaught kanji for the available kana reading',()=>{
  const p=createCrashCourseProbe({savedState:{introducedVocabIds:['vocab-country-japan']}}),course=p.thematicCourses[11],box=p.element('level12KanjiRefresh');
  p.state.level=11;
  for(const lesson of course.lessons)p.state.thematicCompleted[lesson.id]={A:true,B:true};
  p.renderThematicList(box,course);p.element('thematicExam').onclick();p.element('levelWordsRefresh').onclick();
  assert.equal(p.activeWordCrashCourse.words.find(word=>word.id==='vocab-country-japan').jp,'にほん');
  p.navigateBack();
  p.state.kanjiExposureIds.push('vocab-country-japan');
  p.element('levelWordsRefresh').onclick();
  const word=p.activeWordCrashCourse.words.find(word=>word.id==='vocab-country-japan');
  assert.equal(word.jp,'にほん'); // Exposure alone cannot introduce an unannotated spelling.
});
