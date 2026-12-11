const test=require('node:test');
const assert=require('node:assert/strict');
const content=require('../language-journey-content/content.js');
const lexemes=require('../language-journey-content/lexemes.js');
const {createCrashCourseProbe}=require('./app-probe.cjs');

test('authored modules contain distinct canonical targets with three practice forms',()=>{
  const seen=new Set(),characters=new Set();
  for(const lesson of content.manifest.lessons.filter(item=>item.moduleFlow)){
    const {A,B}=lesson.moduleFlow;
    assert.ok(lesson.order<5);
    for(const [part,module] of Object.entries({A,B})){
      assert.deepEqual(module.wordGroups.map(group=>group.length),part==='A'?[3,3]:[3]);
      const words=module.wordGroups.flat();
      assert.equal(module.context.length,words.length*3);
      for(const id of words){
        const canonical=lexemes.canonicalId(id);
        assert.ok(content.vocabById[id]&&!seen.has(canonical),`${lesson.id}: ${id}`);
        seen.add(canonical);
        const questions=module.context.filter(q=>q.wordId===id);
        assert.equal(questions.length,3,id);
        const build=questions.find(q=>q.kind==='build');
        const bank=[...build.choices];
        for(const token of build.answer.split(' ')){
          const index=bank.indexOf(token);
          assert.ok(index>=0,`${lesson.id} ${id}: missing ${token}`);
          bank.splice(index,1);
        }
        for(const q of questions.filter(q=>q!==build))assert.ok(q.choices.includes(q.answer),id);
      }
      for(const variant of [module.lessonTest,...module.lessonTest.variants||[]]){
        assert.ok(variant.text&&variant.questions.length>=2,lesson.id);
        for(const q of variant.questions)assert.ok(q.choices.includes(q.answer),lesson.id);
        if(part==='B')assert.ok(variant.text.includes(B.kanji.form),lesson.id);
      }
    }
    const previous=content.manifest.lessons.find(item=>item.id===B.kanji.firstTaughtLessonId);
    assert.ok(previous&&content.pointOrder(`${previous.level}-${previous.order}`)<content.pointOrder(`${lesson.level}-${lesson.order}`),lesson.id);
    assert.ok(B.kanji.characters.some(item=>!characters.has(item.character)),lesson.id);
    for(const item of B.kanji.characters)characters.add(item.character);
  }
});

test('level 13 keeps groups gated and promotes A and B independently across reloads',()=>{
  const initialDay=new Date(2026,11,11,12).getTime(),nextDay=new Date(2026,11,12,12).getTime(),storage=new Map();
  let app=createCrashCourseProbe({sharedStorage:storage,now:initialDay,savedState:{introducedVocabIds:['vocab-えき']},savedRanks:{'l4-9':{rank:'Copper'}}});
  const open=()=>{app.state.level=12;app.openThematicLesson(0);return app.thematicCourses[12].lessons[0]};
  let lesson=open();
  const study=(part,step,group)=>{
    app.state.thematic.part=part;
    app.startModuleStudyQuiz(lesson,part,step,group);
    app.state.quiz.score=app.state.quiz.questions.length;
    app.state.quiz.index=app.state.quiz.questions.length;
    app.finishQuiz();
  };
  assert.equal(app.moduleStudyAvailable(lesson,'A','context'),false);
  assert.equal(app.moduleStudyAvailable(lesson,'B','words'),false);
  study('A','words',0);
  assert.equal(app.state.quiz.questions.length,6);
  assert.equal(app.moduleStudyAvailable(lesson,'A','context'),false);
  assert.ok(!app.state.introducedVocabIds.includes(lesson.moduleFlow.A.wordGroups[1][0]));
  study('A','words',1);
  study('A','context');
  assert.equal(app.state.quiz.questions.length,18);
  study('A','test');
  assert.equal(app.moduleStudyProgress(lesson,'A').rank,'Copper');
  assert.equal(app.state.thematic.step,'lesson');
  assert.equal(app.state.thematicCompleted[lesson.id]?.B,undefined);
  assert.equal(app.currentLessonRank(lesson.id),null);
  study('B','words',0);
  study('B','kanji');
  assert.equal(app.moduleStudyProgress(lesson,'B').rank,null);
  study('B','context');
  assert.equal(app.state.quiz.questions.length,9);
  study('B','test');
  assert.equal(app.moduleStudyProgress(lesson,'B').rank,'Copper');
  assert.equal(app.currentLessonRank(lesson.id),'Copper');
  study('A','words');
  assert.equal(app.moduleStudyProgress(lesson,'A').rank,'Copper');

  app=createCrashCourseProbe({sharedStorage:storage,now:nextDay});
  lesson=open();
  study('A','words');
  assert.equal(app.state.quiz.questions.length,12);
  study('B','context');
  study('A','test');
  assert.equal(app.moduleStudyProgress(lesson,'A').rank,'Silver');
  assert.equal(app.moduleStudyProgress(lesson,'B').rank,'Silver');
  assert.equal(app.currentLessonRank(lesson.id),'Silver');
  assert.deepEqual(Object.keys(app.state.jlptMilestones.attempts),[]);
});
