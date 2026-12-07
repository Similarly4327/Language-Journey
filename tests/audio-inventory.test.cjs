'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const content=require('../language-journey-content/content.js');
const manifest=require('../assets/audio/ja/manifest.js');
const playback=require('../audio/playback.js');
const {inventory}=require('../scripts/audio-audit.cjs');

test('inventory records actual paths and distinguishes resolver availability from file presence',()=>{
 const result=inventory(content,manifest,{exists:()=>false});
 assert.equal(result.entries.length,content.audioEntries.length);
 const word=result.entries.find(x=>x.id==='vocab-わたし');
 const resolved=playback.resolve(content,manifest,word.id,undefined,'A');
 assert.equal(word.reading,content.audioEntryById[word.id].pronunciation.audioTextKana);
 assert.deepEqual(word.resolutions.A.paths,resolved.assets.map(a=>a.path));
 assert.equal(word.resolutions.A.filesPresent,false);
 assert.ok(word.assets.some(a=>a.voiceRole==='A'&&a.path===resolved.assets[0].path&&a.current&&a.reviewed&&!a.exists));
 const dialogue=result.entries.find(x=>x.kind==='dialogue');
 assert.deepEqual(dialogue.dialogue.lines,content.audioEntryById[dialogue.id].entry.lines.map(x=>({sentenceId:x.sentenceId,speakerRole:x.speakerRole})));
 assert.deepEqual(dialogue.resolutions.A.paths,playback.resolve(content,manifest,dialogue.id,undefined,'A').assets.map(a=>a.path));
});
