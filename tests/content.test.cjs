const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const content=require('../language-journey-content/content.js');
const {validate,format}=require('../language-journey-content/validate.cjs');

const copy=()=>structuredClone(content.manifest);
const codes=result=>result.diagnostics.map(d=>d.code);

test('current curriculum validates with no errors',()=>assert.equal(validate().counts.ERROR,0));
test('foundation and thematic levels have renderable adapter data',()=>{
  assert.equal(content.levels.length,20);
  assert.equal(content.langLessons.length,10);
  assert.equal(content.smallLessons.length,5);
  for(let n=6;n<=10;n++)assert.ok(content.advancedCourses[n-1].lessons.length>=5);
  for(let n=11;n<=20;n++)assert.equal(content.thematicCourses[n-1].lessons.length,5);
  assert.equal(content.hira.flat().length,46);
  assert.equal(content.kata.flat().length,46);
  assert.ok(content.numberLessons.length>0);
  for(const lesson of [...content.langLessons,...content.smallLessons,...Object.values(content.advancedCourses).flatMap(c=>c.lessons)]){
    assert.ok(lesson.title);
    assert.ok((lesson.words||lesson.examples||[]).every(tuple=>Array.isArray(tuple)&&tuple.length>=3));
  }
});
test('app script parses, imports registry and preserves storage key',()=>{
  const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
  const match=html.match(/<script>\s*([\s\S]*?)<\/script>/);
  assert.ok(match);
  new vm.Script(match[1]);
  assert.match(html,/language-journey-content\/content\.js/);
  const platform=fs.readFileSync(path.join(__dirname,'../platform.js'),'utf8');
  assert.ok(platform.includes("storageKey:'taal-japanse-leerapp-v1'"));
  assert.match(html,/const STORAGE_VERSION=9/);
});
test('knowledge state is cumulative and excludes later and legacy words',()=>{
  const first=content.getKnowledgeState('4-1'),last=content.getKnowledgeState('10-complete');
  assert.ok(first.vocabulary.some(v=>v.japanese==='ねこ'));
  assert.ok(!first.vocabulary.some(v=>v.japanese==='あれ'));
  assert.ok(last.vocabulary.some(v=>v.japanese==='あれ'));
  assert.ok(!last.vocabulary.some(v=>v.coreOrContext==='legacy'));
  assert.ok(content.getKnowledgeState('3').kana.length>content.getKnowledgeState('1').kana.length);
  assert.ok(content.getKnowledgeState('5').kana.length>content.getKnowledgeState('3').kana.length);
  assert.ok(content.pointOrder('11-1-A')<content.pointOrder('11-1-B'));
  assert.ok(content.pointOrder('10-complete')<content.pointOrder('11-1-A'));
});
test('future vocabulary and grammar are rejected',()=>{
  const m=copy();
  m.lessons.find(l=>l.id==='l4-1').wordIds.push('vocab-あれ');
  m.lessons.find(l=>l.id==='l4-1').grammarIds.push('grammar-no');
  const result=validate(m,{checkFiles:false});
  assert.ok(codes(result).filter(c=>c==='FUTURE_KNOWLEDGE').length>=2);
});
test('explicit context vocabulary is allowed in a reading, but not a core reference',()=>{
  const m=copy(),reading=m.readings[0];
  reading.lessonId='l4-1';reading.introducedAt='4-1';reading.contextVocabIds=['vocab-あれ'];reading.contextIntroductions=[{vocabId:'vocab-あれ',kana:'あれ',romaji:'are',meaning:'dat daar'}];
  assert.ok(!codes(validate(m,{checkFiles:false})).includes('FUTURE_KNOWLEDGE'));
  reading.requiredVocabIds=['vocab-あれ'];
  assert.ok(codes(validate(m,{checkFiles:false})).includes('FUTURE_KNOWLEDGE'));
});
test('duplicate IDs and unknown references are errors',()=>{
  const m=copy();
  m.vocabulary.push(structuredClone(m.vocabulary[0]));
  m.lessons[0].wordIds.push('vocab-does-not-exist');
  const found=codes(validate(m,{checkFiles:false}));
  assert.ok(found.includes('DUPLICATE_ID'));
  assert.ok(found.includes('UNKNOWN_REFERENCE'));
});
test('kanji can follow a known word but not precede it',()=>{
  const m=copy(),word=m.vocabulary.find(v=>v.japanese==='ねこ');
  word.kanjiForm='猫';word.kanjiIntroducedAt='11-1-A';
  assert.ok(!codes(validate(m,{checkFiles:false})).includes('KANJI_BEFORE_WORD'));
  word.kanjiIntroducedAt='3-1';
  assert.ok(codes(validate(m,{checkFiles:false})).includes('KANJI_BEFORE_WORD'));
  word.kanjiIntroducedAt=word.introducedAt;
  assert.ok(codes(validate(m,{checkFiles:false})).includes('KANJI_BEFORE_WORD'),'a new lexeme and its kanji must not be introduced together');
});
test('optional bonus is linked without changing core lesson IDs',()=>{
  const m=copy();
  m.bonus.push({id:'bonus-test-l4-1',lessonId:'l4-1',type:'dialogue',optional:true,availableFrom:'4-1'});
  m.lessons[0].bonusIds=['bonus-test-l4-1'];
  assert.ok(!codes(validate(m,{checkFiles:false})).includes('UNKNOWN_REFERENCE'));
  assert.equal(content.manifest.levels[3].lessonIds[0],'l4-1');
});
test('a playable Level 11 needs five lessons and both modules',()=>{
  const m=copy();
  m.levels.find(l=>l.number===11).lessonIds=[];
  assert.ok(codes(validate(m,{checkFiles:false})).includes('FUTURE_LEVEL_STRUCTURE'));
});
test('route validator rejects a future bridge and an unregistered Japanese instruction',()=>{
  const m=copy();
  m.levels.find(level=>level.number===12).nextDestinationVocabularyId='vocab-にんじん';
  m.lessons.find(lesson=>lesson.id==='l12-1').applications[0].instructionId='missing-instruction';
  const found=codes(validate(m,{checkFiles:false}));
  assert.ok(found.includes('FUTURE_BRIDGE'));
  assert.ok(found.includes('UNKNOWN_INSTRUCTION'));
});
test('audio references and missing files have distinct severities',()=>{
  const m=copy(),word=m.vocabulary.find(v=>v.japanese==='ねこ');
  word.audioId='audio-neko';
  assert.ok(codes(validate(m,{checkFiles:false})).includes('UNKNOWN_AUDIO'));
  m.audio.assets.push({id:'audio-neko',speakerId:'ren',path:'audio/not-recorded-neko.mp3'});
  const result=validate(m);
  assert.ok(codes(result).includes('MISSING_AUDIO_FILE'));
  assert.ok(!codes(result).includes('UNKNOWN_AUDIO'));
});
test('Level 11–15 travel route is chronological and preserves supermarket lesson IDs',()=>{
  const levels=content.manifest.levels;
  assert.deepEqual(levels.slice(10,15).map(level=>level.number),[11,12,13,14,15]);
  assert.deepEqual(levels.slice(10,15).map(level=>level.theme),['Vakantiecursus thuis','くうこう','Vervoer naar het hotel','Inchecken in het hotel','Boodschappen doen']);
  assert.deepEqual(levels.find(level=>level.number===15).lessonIds,['l11-1','l11-2','l11-3','l11-4','l11-5']);
  assert.equal(content.manifest.vocabulary.filter(word=>word.themes.includes('home-preparation')&&word.introducedAt?.startsWith('11-')).length,40);
  assert.deepEqual(content.manifest.phases.find(phase=>phase.id==='foundation').levels.map(level=>level.number),[1,2,3,4,5,6,7,8,9,10]);
});
test('instruction resolver data and destination bridges are centrally registered',()=>{
  assert.ok(content.manifest.instructions.length>=5);
  for(const instruction of content.manifest.instructions){assert.ok(instruction.textJa);assert.ok(instruction.translations.nl);assert.ok(instruction.translations.en);assert.ok(instruction.translations.de);assert.ok(instruction.requiredVocabIds.length);assert.ok(Object.hasOwn(instruction,'audioRef'))}
  for(const level of content.manifest.levels.filter(item=>item.number>=11&&item.nextDestinationVocabularyId))assert.ok(content.manifest.vocabulary.some(word=>word.id===level.nextDestinationVocabularyId&&content.pointOrder(word.introducedAt)<=level.number*10000+9999));
  const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
  assert.match(html,/savedVersion<=6&&s\.level===10\?14:s\.level/);
  assert.match(html,/ranks\['l15-exam'\]=ranks\['l11-exam'\]/);
});
test('report has human-readable summary',()=>{
  const output=format(validate());
  assert.match(output,/SUMMARY 20 levels/);
  assert.match(output,/0 errors/);
});
test('Levels 11–15 have five two-part lessons with staged words and optional bonus',()=>{
  for(const number of [11,12,13,14,15]){
    const level=content.manifest.levels.find(l=>l.number===number);
    assert.equal(level.status,'playable');
    assert.equal(level.lessonIds.length,5);
    const activeBonus=content.manifest.bonus.filter(bonus=>!bonus.legacy&&level.lessonIds.includes(bonus.lessonId));
    assert.equal(activeBonus.length,1);
    assert.equal(level.bonusId,activeBonus[0].id);
    assert.equal(activeBonus[0].optional,true);
    assert.ok(activeBonus[0].text);
    for(const lessonId of level.lessonIds){
      const lesson=content.manifest.lessons.find(l=>l.id===lessonId);
      assert.equal(lesson.applications.length,2);
      assert.equal(lesson.applications[0].kind,'story');
      assert.equal(lesson.applications[1].kind,'real-world');
      assert.notEqual(lesson.applications[0].readingId,lesson.applications[1].readingId);
      for(const app of lesson.applications){
        if(lesson.integrationExam)assert.equal(app.wordIds.length,0);else assert.ok(app.wordIds.length>=2);
        assert.ok(app.questions.length>=2);
        assert.ok(content.manifest.readings.some(r=>r.id===app.readingId&&r.translation));
      }
      assert.deepEqual(lesson.bonusIds,[],'the level bonus is separate from Modules A and B and from lesson completion');
    }
  }
  const a=content.getKnowledgeState('15-1-A'),b=content.getKnowledgeState('15-1-B');
  assert.ok(a.vocabulary.some(v=>v.japanese==='りんご'));
  assert.ok(!a.vocabulary.some(v=>v.japanese==='ねだん'));
  assert.ok(b.vocabulary.some(v=>v.japanese==='ねだん'));
  assert.equal(new Set(content.manifest.vocabulary.map(v=>v.id)).size,content.manifest.vocabulary.length);
});
test('foundation lesson labels and vocabulary timing match the taught sequence',()=>{
  const lesson=id=>content.manifest.lessons.find(item=>item.id===id);
  const word=id=>content.manifest.vocabulary.find(item=>item.id===id);
  assert.equal(content.manifest.levels.find(level=>level.number===5).theme,'Kleine kana en lange klanken');
  assert.match(lesson('l6-1').review,/わたし, ひと en ともだち.*geen nieuwe woorden/);
  assert.match(lesson('l6-2').grammar,/eigen ouders.*iemand anders.*aanspreekt/);
  assert.match(lesson('l7-2').goal,/vier personen/);
  assert.equal(lesson('l8-6').title,'Een eenvoudige agenda lezen');
  assert.ok(!lesson('l8-6').wordIds.includes('vocab-やくそく'));
  assert.ok(lesson('l10-3').wordIds.includes('vocab-やくそく'));
  assert.equal(word('vocab-やくそく').introducedAt,'10-3');
});
