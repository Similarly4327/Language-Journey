'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const content=require('../language-journey-content/content.js');
const manifest=require('../assets/audio/ja/manifest.js');
const {createProbe}=require('../scripts/audio-course-coverage.cjs');
const {audit}=require('../scripts/recall-audio-audit.cjs');
const newModuleTexts=new Set([
  ...content.vocabCatalog.filter(word=>word.moduleFlowNew).map(word=>word.kana),
  ...content.manifest.lessons.filter(lesson=>lesson.moduleFlow).flatMap(lesson=>{
    const intro=lesson.moduleFlow.B.kanji;
    return [intro.form,...intro.characters.map(item=>item.character)];
  })
]);
const existingMissing=report=>report.uniqueMissingTexts.filter(text=>!newModuleTexts.has(text));

test('reported Recall options use one resolver for correct answer and imported polite-form decoy',()=>{
  const probe=createProbe(),before=JSON.stringify(probe.state);
  const texts=['なんじ','します','どれ','きょう'];
  for(const text of texts){
    const markup=probe.answerOptionAudioHtml(text,['vocab-どれ','passport:shimasu']);
    assert.match(markup,/data-audio-key=/,text);
    const ref=content.resolveAudioEntry(probe.answerOptionAudioKey(text),text);
    assert.equal(ref.pronunciation.audioTextKana,text);
  }
  assert.equal(content.resolveAudioEntry(null,'します').id,'utterance-form-shimasu');
  assert.ok(!content.vocabById['vocab-します'],'no invented vocabulary/progress ID');
  assert.equal(JSON.stringify(probe.state),before,'audio lookups never change Recall/SRS/progress');
});

test('missing polite-form recording stays silent and is reported without substituting a dictionary form',()=>{
  const recordings=structuredClone(manifest);
  recordings.assets=recordings.assets.filter(a=>a.entryId!=='utterance-form-shimasu');
  const probe=createProbe(recordings);
  assert.equal(probe.answerOptionAudioHtml('します'), '');
  assert.match(probe.answerOptionAudioHtml('どれ'),/data-audio-key=/);
  const report=audit({recordings});
  assert.deepEqual(existingMissing(report),['します']);
  const missing=report.missing.find(item=>item.text==='します');
  assert.equal(missing.status,'missing-recording');
  assert.equal(missing.reading,'します');
});

test('existing Recall candidates retain local audio while new module recordings remain auditable',()=>{
  const report=audit();
  assert.ok(report.cards>400);assert.equal(report.generatedQuestions,report.cards*2);
  assert.ok(report.intentionallyHiddenOrthographyAnswers>0);
  assert.deepEqual(report.uninspectedCandidateTexts,[]);
  assert.deepEqual(existingMissing(report),[]);
  for(const item of report.missing)assert.ok(!item.paths.length&&newModuleTexts.has(item.text),item.text);
  const missingDisk=audit({exists:file=>!file.includes('8e2d462a693f8721-')});
  assert.deepEqual(existingMissing(missingDisk),['します']);
  assert.equal(missingDisk.missing.find(item=>item.text==='します').status,'missing-file');
});

test('kana and known whole kanji options retain exact canonical pronunciation',()=>{
  const probe=createProbe();
  for(const word of content.vocabCatalog.filter(w=>w.kanji&&w.pronunciation?.audioTextKana)){
    const key=probe.answerOptionAudioKey(word.kanji,[word.id]);
    assert.notEqual(key,null,word.kanji);
    assert.equal(content.resolveAudioEntry(key,word.kanji).pronunciation.audioTextKana,word.pronunciation.audioTextKana);
  }
  for(const text of ['あ','が','きゃ'])assert.match(probe.answerOptionAudioHtml(text),/data-audio-key=/,text);
});

test('the four reported choices have exact audio, including the imported polite past',()=>{
  const probe=createProbe(),before=JSON.stringify(probe.state);
  const choices=['みせ','よみました','てつづき','ゆっくり'];
  for(const text of choices){
    const key=probe.answerOptionAudioKey(text,['vocab-よみます','passport:past-reading']);
    assert.notEqual(key,null,text);
    assert.equal(content.resolveAudioEntry(key,text).pronunciation.audioTextKana,text);
    assert.match(probe.answerOptionAudioHtml(text,['vocab-よみます']),/data-audio-key=/,text);
  }
  assert.equal(content.resolveAudioEntry(null,'よみました').id,'utterance-yomimashita');
  assert.equal(content.vocabCatalog.some(word=>word.kana==='よみました'),false);
  assert.equal(JSON.stringify(probe.state),before);

  const recordings={...manifest,assets:manifest.assets.filter(asset=>asset.entryId!=='utterance-yomimashita')};
  const withoutRecording=createProbe(recordings);
  assert.equal(withoutRecording.answerOptionAudioHtml('よみました',['vocab-よみます']),'');
  assert.match(withoutRecording.answerOptionAudioHtml('よみます'),/data-audio-key=/);
});
