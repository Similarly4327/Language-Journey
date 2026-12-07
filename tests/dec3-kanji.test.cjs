const test=require('node:test'),assert=require('node:assert/strict');
const content=require('../language-journey-content/content.js');
const {createCrashCourseProbe}=require('./app-probe.cjs');
const plain=value=>JSON.parse(JSON.stringify(value));
test('Level 13 reuses Level 8 time building blocks without resetting saved review history',()=>{
 const ids=['vocab-じ','vocab-ふん'],lesson=content.thematicCourses[12].lessons[3];
 assert.deepEqual(ids.map(id=>content.vocabById[id].lessonId),['l8-5','l8-minutes']);
 for(const id of ids){assert.equal(content.vocabCatalog.filter(w=>w.id===id).length,1);assert.ok(!lesson.didactics.newWordIds.includes(id));assert.ok(lesson.didactics.microblocks.every(block=>!block.wordIds.includes(id)))}
 assert.ok(lesson.didactics.newWordIds.includes('vocab-じかん'));
 const cards={'vocab-じ::jp-nl':{dueAt:9000,repetitions:3,intervalDays:7},'vocab-ふん::nl-jp':{dueAt:12000,repetitions:2,intervalDays:3}};
 const ranks={'l13-4':{rank:'Silver',attempts:2,last:.9}},app=createCrashCourseProbe({savedState:{introducedVocabIds:ids,flashcardProgress:{cards}},savedRanks:ranks});
 for(const [id,card] of Object.entries(cards))for(const [field,value] of Object.entries(card))assert.equal(app.state.flashcardProgress.cards[id][field],value);
 assert.equal(app.rankState['l13-4'].rank,'Silver');
 assert.ok(ids.every(id=>app.flashcardEligibleCards().some(card=>card.id===id)));
 const rankOnly=createCrashCourseProbe({savedState:{thematicRevision:1},savedRanks:ranks});
 assert.ok(ids.every(id=>rankOnly.flashcardEligibleCards().some(card=>card.id===id)));
});
test('locative lesson text translates the place while preserving Japanese and audio source',()=>{
 const lesson=content.thematicCourses[12].lessons[2],model=lesson.models.find(m=>m.sentence==='おりば は ホテルまえ です。');
 assert.ok(model);assert.equal(model.meaning,'De uitstapplaats is voor het hotel.');assert.equal(model.audioTextKana,'おりば わ ホテルまえ です。');
 for(const r of content.manifest.readings.filter(r=>r.lessonId?.startsWith('l13-')))assert.doesNotMatch(r.translation||'',/Hotelmae/);
 const dialogue=content.manifest.didacticDialogues.find(d=>d.lessonId==='l13-5'&&d.part==='B');assert.ok(dialogue.lines.length);
});
test('Level 13 reuses canonical words for whole spelling and explicitly taught component goals',()=>{
 const lesson=content.thematicCourses[12].lessons[0],checks=lesson.didactics.microblocks.flatMap(b=>b.kanjiRecognitions||[]);
 for(const id of ['vocab-えき','vocab-でんしゃ']){
  assert.ok(checks.some(q=>q.wordId===id&&q.answer.includes(content.vocabById[id].kana)));
  assert.ok(checks.some(q=>q.wordId===id&&q.answer===content.vocabById[id].kanji));
 }
 assert.deepEqual(checks.filter(q=>q.component).map(q=>q.component.character),['電','車']);
 for(const check of checks)assert.ok(content.manifest.exercises.some(e=>e.id===check.sourceId));
 for(const q of checks)for(const choice of q.choices){const reading=choice.match(/（([^）]+)）/);if(reading)assert.doesNotMatch(reading[1],/\p{Script=Han}/u)}
 assert.equal(content.vocabCatalog.filter(w=>w.id==='vocab-でんしゃ').length,1);
 assert.deepEqual(content.vocabById['vocab-でんしゃ'].kanjiComponents.map(n=>[n.character,n.reading,n.meaning]),[['電','でん','elektriciteit'],['車','しゃ','voertuig / auto']]);
 assert.ok(content.manifest.kanjiIntroductionReview.some(row=>row.wordId==='vocab-ひと'));
});
test('shared validation rejects invented or incomplete contextual component data',()=>{
 const {validate}=require('../language-journey-content/validate.cjs'),manifest=structuredClone(content.manifest);
 const word=manifest.vocabulary.find(w=>w.id==='vocab-でんしゃ');word.kanjiComponents[0].reading='電';
 assert.ok(validate(manifest).diagnostics.some(d=>d.code==='KANJI_COMPONENT_DATA'&&d.severity==='ERROR'&&d.location===word.id));
});
test('known kana still gets the new introduction and no reading/audio leaks during each existing check',()=>{
 const initial={thematicRevision:1,introducedVocabIds:['vocab-えき','vocab-でんしゃ'],thematicCompleted:{'l13-1':{A:true,B:true}}};
 const app=createCrashCourseProbe({savedState:initial,savedRanks:{'l10-4':{rank:'Copper',attempts:2,last:1}}});
 app.state.level=12;app.state.screen='module';app.openThematicLesson(0);app.startThematicPart('A');
 assert.match(app.element('thematicBody').innerHTML,/電[\s\S]*でん[\s\S]*elektriciteit/);
 app.element('thematicWordsNext').onclick();assert.equal(app.state.thematic.step,'kanji-check');
 const checks=content.thematicCourses[12].lessons[0].didactics.microblocks[0].kanjiRecognitions;
 for(const [index,q] of checks.entries()){
  Object.assign(app.state.thematic,{questionIndex:index,answered:false,optionsRevealed:true});app.renderMain();
  const active=app.element('thematicBody').innerHTML;assert.match(active,/data-thematic-choice/);assert.doesNotMatch(active,/reading-support|class="audio-speaker"/);
  Object.assign(app.state.thematic,{answered:true,selected:q.answer});app.renderMain();assert.match(app.element('thematicBody').innerHTML,new RegExp(q.reading));
 }
 const saved=app.saved();assert.deepEqual(plain(saved.state.thematicCompleted),initial.thematicCompleted);assert.equal(saved.ranks['l10-4'].rank,'Copper');
});
test('unknown component metadata is quarantined for review, never replaced with its word gloss',()=>{
 for(const row of content.manifest.kanjiComponentReview){const word=content.vocabById[row.wordId];assert.ok(word);assert.ok(row.reason)}
 const app=createCrashCourseProbe({savedState:{introducedVocabIds:['vocab-でんしゃ'],kanjiExposureIds:['vocab-でんしゃ'],kanjiComponentEvidence:{'vocab-でんしゃ':['電','車','偽']}} ,savedRanks:{'l10-4':{rank:'Copper',attempts:1,last:1}}});
 const cards=app.flashcardEligibleCards().filter(c=>c.kanjiCharacter);assert.equal(cards.find(c=>c.kanjiCharacter==='電').meaning,'elektriciteit');assert.equal(cards.find(c=>c.kanjiCharacter==='車').meaning,'voertuig / auto');
 assert.deepEqual(plain(app.state.kanjiComponentEvidence['vocab-でんしゃ']),['電','車']);
});
