const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const content=require('../language-journey-content/content.js');
const music=require('../language-journey-content/music.js');
const {createCrashCourseProbe}=require('./app-probe.cjs');
const audioManifest=require('../assets/audio/ja/manifest.js');
const playback=require('../audio/playback.js');
function interactiveChoices(host){
  let current='';const cache={};host.querySelectorAll=selector=>{if(current!==host.innerHTML){current=host.innerHTML;for(const key of Object.keys(cache))delete cache[key]}if(!cache[selector]){const attr=selector.match(/^\[data-(music-(?:practice|check|answer|context-answer))\]$/)?.[1];if(!attr)return [];const key=attr.replace(/-([a-z])/g,(_,c)=>c.toUpperCase());cache[selector]=[...host.innerHTML.matchAll(new RegExp(`data-${attr}="(\\d+)"`,'g'))].map(match=>({dataset:{[key]:match[1]},disabled:false}))}return cache[selector]};
}
function finishMusicFeedback(probe){const index=probe.crashTimers.findLastIndex(timer=>timer.delay===1500&&!timer.cancelled&&!timer.fired);assert.ok(index>=0,'correct answer schedules one feedback timer');probe.fireCrashTimer(index)}
test('music inventory uses canonical catalog IDs, unique words and small blocks',()=>{
  const ids=music.groups.flat();assert.equal(new Set(ids).size,ids.length);assert.ok(music.groups.every(group=>group.length<=3));
  for(const id of ids)assert.ok(content.vocabById[id],id);
  for(const id of [...ids,...music.contexts.map(item=>item.id)]){const ref=content.audioEntryById[id];assert.ok(ref?.pronunciation?.audioTextKana,id+' needs a kana reading');const asset=playback.resolve(content,audioManifest,id);assert.ok(asset,id+' needs a working static audio asset');for(const file of asset.assets)assert.ok(fs.existsSync(require('node:path').join(__dirname,'..',file.path)),file.path)}
  const copy={vocabulary:[{id:'vocab-existing-joy',japanese:'よろこび',meaning:'vreugde',kanjiForm:'喜び',coreOrContext:'core'}]};
  music.apply(copy);assert.ok(music.groups.flat().includes('vocab-existing-joy'));
  // Restore the module in isolation; the app content was constructed before this check.
  delete require.cache[require.resolve('../language-journey-content/music.js')];
});
test('music word status reflects mastery without modifying progress',()=>{
  const p=createCrashCourseProbe();const id='vocab-music-kimochi';
  const unlocked=content.manifest.music.groups[0];p.state.music={introduced:[...unlocked],kanjiIntroduced:[],score:null};
  assert.equal(p.musicWordStatus(id),'new');p.state.introducedVocabIds.push(id);assert.equal(p.musicWordStatus(id),'review');
  p.state.jlptMilestones.lexemes[id]={everMastered:true};assert.equal(p.musicWordStatus(id),'mastered');
  const before=JSON.stringify({ranks:p.rankState,recall:p.state.flashcardProgress,mastery:p.vocabMastery});
  assert.equal(JSON.stringify({ranks:p.rankState,recall:p.state.flashcardProgress,mastery:p.vocabMastery}),before);
  p.state.jlptMilestones.lexemes[id].everMastered=false;p.state.music.kanjiIntroduced=[id];p.state.kanjiExposureIds.push(id);assert.ok(unlocked.includes(id));
});

test('song lesson exposes exactly two blocks and a non-mutating word/kanji info popup',()=>{
  const p=createCrashCourseProbe(),host=p.element('music-host');p.state.screen='music';p.state.music={introduced:[],kanjiIntroduced:[],score:null};p.renderMusic(host);
  assert.equal((host.innerHTML.match(/class="music-main-block"/g)||[]).length,2);assert.match(host.innerHTML,/Woorden leren/);assert.match(host.innerHTML,/Context leren/);assert.match(host.innerHTML,/51 unieke woorden/);assert.match(host.innerHTML,/unieke kanji/);
  assert.equal((host.innerHTML.match(/data-dictionary-open="vocab-music-/g)||[]).length,music.entries.length);const progress=JSON.stringify({words:p.state.introducedVocabIds,exposure:p.state.kanjiExposureIds,recall:p.state.flashcardProgress,ranks:p.rankState,milestones:p.state.jlptMilestones});
  p.element('musicInfoOpen').onclick();assert.equal(progress,JSON.stringify({words:p.state.introducedVocabIds,exposure:p.state.kanjiExposureIds,recall:p.state.flashcardProgress,ranks:p.rankState,milestones:p.state.jlptMilestones}));p.element('musicInfoClose').onclick();
  assert.equal(p.element('musicQuiz').onclick,undefined,'there is no separate song exam');assert.equal(p.element('musicKanji').onclick,undefined,'kanji is not a separate block');
});

test('context block introduces short fragments with nuance, dictionary links and sentence audio without unlocking words',()=>{
  const p=createCrashCourseProbe({feedbackTimers:true}),host=p.element('music-host');p.state.screen='music';p.state.music={introduced:[],kanjiIntroduced:[],score:null};interactiveChoices(host);p.renderMusic(host);
  const before=JSON.stringify({words:p.state.introducedVocabIds,exposure:p.state.kanjiExposureIds,recall:p.state.flashcardProgress,ranks:p.rankState});p.element('musicContextStart').onclick();p.renderMusic(host);p.element('musicContextItem0').onclick();p.renderMusic(host);
  assert.match(host.innerHTML,/Context leren · fragment 1\/3/);assert.match(host.innerHTML,/data-audio/);assert.match(host.innerHTML,/Nuance/);assert.match(host.innerHTML,/data-dictionary-open="vocab-music-kimi"/);
  for(const item of content.manifest.music.contexts){assert.ok(content.audioEntryById[item.id]?.pronunciation?.audioTextKana);assert.equal(item.kana,content.audioEntryById[item.id].pronunciation.audioTextKana);assert.doesNotMatch(`${item.note} ${item.question}`,/\p{Script=Han}/u,'context explanations keep kanji behind the Words block')}
  p.element('musicContextQuestion').onclick();p.renderMusic(host);assert.match(host.innerHTML,/Contextcheck/);const button=host.querySelectorAll('[data-music-context-answer]')[0];button.dataset.musicContextAnswer=String(content.manifest.music.contexts[0].choices.indexOf(content.manifest.music.contexts[0].answer));button.onclick();finishMusicFeedback(p);assert.equal(p.musicSession.step,'context-list');assert.ok(p.state.music.contextDone.includes(content.manifest.music.contexts[0].id));
  assert.equal(before,JSON.stringify({words:p.state.introducedVocabIds,exposure:p.state.kanjiExposureIds,recall:p.state.flashcardProgress,ranks:p.rankState}));
});

test('opening a word block never unlocks it; only a Copper block check releases its catalog IDs',()=>{
  const p=createCrashCourseProbe(),host=p.element('music-host');p.state.screen='music';p.state.music={introduced:[],kanjiIntroduced:[],score:null};
  p.renderMusic(host);const before=JSON.stringify({ranks:p.rankState,recall:p.state.flashcardProgress});
  p.element('musicStart').onclick();p.renderMusic(host);p.element('musicWordGroup0').onclick();assert.equal(p.state.music.introduced.length,0);
  p.element('musicNext').onclick();assert.equal(p.state.music.introduced.length,0);assert.equal(p.state.introducedVocabIds.length,0);
  p.musicSession.practiceIndex=p.musicSession.practiceOrder.length;p.renderMusic(host);
  p.musicSession.testIndex=p.musicSession.groupIds.length*2;p.musicSession.testScore=5;p.renderMusic(host);
  p.element('musicGroupDone').onclick();assert.equal(p.state.music.introduced.length,3);
  assert.deepEqual(Object.values(p.state.music.wordRanks),['Copper']);
  for(const id of p.state.music.introduced)assert.ok(p.flashcardEligibleCards().some(card=>card.id===id));
  assert.equal(JSON.stringify({ranks:p.rankState,recall:p.state.flashcardProgress}),before);
  const saved=p.saved();const reloaded=createCrashCourseProbe({savedState:saved.state,savedRanks:saved.ranks});assert.deepEqual(Array.from(reloaded.state.music.introduced),Array.from(p.state.music.introduced));assert.deepEqual(Object.values(reloaded.state.music.wordRanks),['Copper']);reloaded.musicSession.step='overview';reloaded.renderMusic(reloaded.element('music-host'));assert.equal((reloaded.element('music-host').innerHTML.match(/class="music-main-block"/g)||[]).length,2);
});

test('music word practice mixes both directions, hides the solution and retries an error before its two-direction check',()=>{
  const p=createCrashCourseProbe(),host=p.element('music-host');interactiveChoices(host);p.state.screen='music';p.state.music={introduced:[],kanjiIntroduced:[],score:null};p.renderMusic(host);p.element('musicStart').onclick();p.renderMusic(host);p.element('musicWordGroup0').onclick();p.renderMusic(host);p.element('musicNext').onclick();p.renderMusic(host);
  const ids=p.musicSession.groupIds,order=p.musicSession.practiceOrder;assert.equal(order.length,ids.length*3);
  for(const id of ids){const items=order.filter(item=>item.id===id);assert.equal(items.length,3);assert.ok(items.some(item=>item.direction==='jp-nl'));assert.ok(items.some(item=>item.direction==='nl-jp'))}
  for(let i=1;i<order.length;i++)assert.notEqual(order[i-1].id,order[i].id);
  const q=p.musicSession.practiceQuestion,wrong=q.choices.findIndex(choice=>choice!==q.answer),before=order.length;assert.ok(wrong>=0);assert.doesNotMatch(host.innerHTML,/<p>Antwoord:/);host.querySelectorAll('[data-music-practice]')[wrong].onclick();assert.equal(order.length,before+1);assert.equal(order.at(-1).id,q.word.id);assert.equal(p.state.music.introduced.length,0);
  p.element('musicPracticeNext').onclick();p.musicSession.practiceIndex=order.length;p.renderMusic(host);assert.equal(p.musicSession.step,'group-test');
  for(const id of ids){const items=p.musicSession.testOrder.filter(item=>item.id===id);assert.equal(items.length,2);assert.deepEqual(Array.from(items,item=>item.direction).sort(),['jp-nl','nl-jp'])}
});

test('music questions share static audio for Japanese prompts, choices and kana readings',()=>{
  const p=createCrashCourseProbe(),host=p.element('music-host'),ids=content.manifest.music.groups[0],words=ids.map(id=>content.vocabById[id]);
  p.state.screen='music';p.state.music={introduced:[...ids],kanjiIntroduced:[],score:null};p.state.introducedVocabIds=[...ids];
  p.musicSession.step='group-practice';p.musicSession.groupIds=ids;p.musicSession.practiceIndex=0;p.musicSession.practiceOrder=[{id:ids[0],direction:'jp-nl'}];p.renderMusic(host);
  assert.match(host.innerHTML,new RegExp(`data-audio-key="${ids[0]}"`));
  p.musicSession.practiceQuestion={word:words[0],direction:'nl-jp',prompt:'gevoel',answer:words[0].jp,choices:words.map(word=>word.jp)};p.renderMusic(host);
  assert.equal((host.innerHTML.match(/class="audio-speaker"/g)||[]).length,3,'each Japanese choice has its own shared speaker');
  p.musicSession.practiceQuestion={word:words[0],direction:'jp-nl',prompt:words[0].jp,answer:'gevoel',choices:['gevoel','liefde','droom']};p.renderMusic(host);
  assert.equal((host.innerHTML.match(/class="audio-speaker"/g)||[]).length,1,'Dutch choices do not gain speakers');
  p.musicSession.step='kanji-practice';p.musicSession.index=0;p.musicSession.questions=[{kind:'kanji-meaning',word:words[0],prompt:words[0].kanji,answer:'gevoel',choices:['gevoel','liefde']}];p.renderMusic(host);
  assert.doesNotMatch(host.innerHTML,/class="audio-speaker"|data-reading-word=/,'active kanji recognition has no kana-reading answer leak');
  const reading=content.audioEntryById[ids[0]].pronunciation.audioTextKana;assert.equal(reading,words[0].kana);assert.ok(playback.resolve(content,audioManifest,ids[0],words[0].kanji));
});

test('music kanji stays preview-only until its recognition check passes, then enters mixed Recall',()=>{
  const p=createCrashCourseProbe(),host=p.element('music-host'),id=music.groups[0].find(wordId=>content.vocabById[wordId]?.kanji);p.state.screen='music';p.state.music={introduced:[...music.groups[0]],kanjiIntroduced:[],score:null};p.state.introducedVocabIds=[...music.groups[0]];
  p.musicSession.step='kanji';p.renderMusic(host);assert.equal(p.state.kanjiExposureIds.length,0);p.element('musicKanjiNext').onclick();assert.equal(p.state.kanjiExposureIds.length,0);const testedId=p.musicSession.kanjiWords[0];
  assert.equal(p.musicSession.step,'kanji-practice');assert.ok(p.musicSession.questions.length<=5);assert.equal(p.musicSession.questions.some(q=>q.kind==='kanji-component'),!!content.vocabById[testedId].kanjiComponents.length,'only vetted component data generates component questions');
  p.musicSession.index=p.musicSession.questions.length;p.renderMusic(host);assert.equal(p.musicSession.step,'kanji-test');
  for(const q of p.musicSession.questions.filter(q=>q.kind==='kanji-component'))p.musicSession.componentResults[q.character]=true;
  p.musicSession.index=p.musicSession.questions.length;p.musicSession.score=p.musicSession.questions.length;p.renderMusic(host);
  assert.ok(p.state.music.kanjiIntroduced.includes(testedId));assert.ok(p.state.kanjiExposureIds.includes(testedId));
  const characters=[...new Set([...content.vocabById[testedId].kanji].filter(character=>/\p{Script=Han}/u.test(character)))];
  for(const character of characters){if(content.vocabById[testedId].kanjiComponents.some(n=>n.character===character))assert.ok(p.flashcardEligibleCards().some(card=>card.id===`kanji-card:${character}`));else{assert.ok(!p.flashcardEligibleCards().some(card=>card.id===`kanji-card:${character}`));assert.ok(p.flashcardEligibleCards().some(card=>card.id===`kanji-word:${testedId}`),'unknown components fall back to whole-word recognition')}}
});

test('known song kanji follow the word groups inside the same Words learning block',()=>{
  const p=createCrashCourseProbe(),host=p.element('music-host');p.state.screen='music';p.state.music={introduced:[...music.groups.flat()],kanjiIntroduced:[],score:null};p.state.introducedVocabIds=[...music.groups.flat()];p.renderMusic(host);p.element('musicStart').onclick();p.renderMusic(host);p.element('musicWordKanji0').onclick();p.renderMusic(host);
  assert.equal(p.musicSession.step,'kanji');assert.match(host.innerHTML,/Woorden leren · kanji/);assert.doesNotMatch(host.innerHTML,/Kanji →|musicKanji"/);assert.match(host.innerHTML,/Oefen deze schrijfwijze/);
});

test('song compounds are sourced notes on whole-word IDs; each component requires its own correct check before release',()=>{
  const catalog=content.vocabById,groups=content.manifest.music.groups.flat();for(const id of groups){const word=catalog[id],chars=[...new Set([...(word.kanji||'')].filter(c=>/\p{Script=Han}/u.test(c)))];if(chars.length!==2)continue;const notes=music.components[id];assert.ok(notes,`${id} needs verified notes or must remain out of teaching`);assert.deepEqual(notes.map(note=>note.character).sort(),chars.sort());for(const note of notes){assert.ok(word.kana.includes(note.reading));assert.match(note.source,/^https:\/\/www\.kanjipedia\.jp\//);assert.ok(note.meaning)}}
  const p=createCrashCourseProbe(),host=p.element('music-host'),id='vocab-music-kimochi';interactiveChoices(host);p.state.screen='music';p.state.music={introduced:[id],kanjiIntroduced:[],score:null};p.state.introducedVocabIds=[id];
  const beforeWords=JSON.stringify(p.state.introducedVocabIds),beforeCredit=JSON.stringify(p.state.jlptMilestones);p.musicSession.step='kanji';p.renderMusic(host);assert.match(host.innerHTML,/気 \(き in dit woord\)/);assert.match(host.innerHTML,/持 \(も in dit woord\)/);assert.equal(JSON.stringify(p.state.introducedVocabIds),beforeWords);assert.equal(p.state.kanjiExposureIds.length,0);
  p.element('musicKanjiNext').onclick();p.musicSession.index=p.musicSession.questions.length;p.renderMusic(host);assert.equal(p.musicSession.questions.filter(q=>q.kind==='kanji-component').length,2);assert.ok(p.musicSession.questions.some(q=>q.direction==='kana-to-kanji'));assert.ok(p.musicSession.questions.some(q=>q.direction==='kanji-to-kana'));
  p.musicSession.score=p.musicSession.questions.length;p.musicSession.componentResults={'気':true,'持':false};p.musicSession.index=p.musicSession.questions.length;p.renderMusic(host);assert.equal(p.state.kanjiExposureIds.length,0,'a missed character cannot be released even with an otherwise high score');
  p.element('musicDone').onclick();p.renderMusic(host);p.element('musicKanjiNext').onclick();p.musicSession.index=p.musicSession.questions.length;p.renderMusic(host);p.musicSession.score=p.musicSession.questions.length;p.musicSession.componentResults={'気':true,'持':true};p.musicSession.index=p.musicSession.questions.length;p.renderMusic(host);
  p.renderMusic(host);assert.deepEqual(Array.from(p.state.music.kanjiIntroduced),[id]);assert.equal(p.state.music.kanjiRanks[id],undefined);assert.equal(JSON.stringify(p.state.introducedVocabIds),beforeWords);assert.equal(JSON.stringify(p.state.jlptMilestones),beforeCredit);assert.ok(p.flashcardEligibleCards().some(card=>card.id==='kanji-card:気'));assert.ok(p.flashcardEligibleCards().some(card=>card.id==='kanji-card:持'));assert.ok(p.flashcardEligibleCards().some(card=>card.id===`kanji-word:${id}`));
  const saved=p.saved(),again=createCrashCourseProbe({savedState:saved.state,savedRanks:saved.ranks});assert.equal(again.state.music.kanjiRanks[id],undefined);assert.deepEqual(Array.from(again.state.music.componentEvidence[id]).sort(),['持','気'].sort());assert.ok(again.flashcardEligibleCards().some(card=>card.id===`kanji-word:${id}`));assert.ok(again.flashcardEligibleCards().some(card=>card.id==='kanji-card:持'));
});

test('compound practice is compact, varied, and uses real song kanji as distractors without unlocking them',()=>{
  const p=createCrashCourseProbe(),word=content.vocabById['vocab-music-kimochi'];
  const before=JSON.stringify({words:p.state.introducedVocabIds,exposure:p.state.kanjiExposureIds,recall:p.state.flashcardProgress,milestones:p.state.jlptMilestones});
  const practice=p.musicKanjiQuestions(word,true),check=p.musicKanjiQuestions(word,false),all=[...practice,...check];
  assert.equal(practice.length,5);assert.equal(check.length,4);assert.equal(all.length,9);
  for(const goal of ['whole','character:気','character:持'])assert.equal(all.filter(q=>q.goal===goal).length,3,goal);
  assert.ok(check.some(q=>q.direction==='kana-to-kanji'));assert.ok(check.some(q=>q.direction==='kanji-to-kana'));
  assert.ok(practice.some(q=>q.kind==='kanji-meaning'&&q.answer==='gevoel'));
  for(const character of ['気','持'])assert.ok(practice.some(q=>q.kind==='kanji-reading'&&q.character===character));
  const forms=new Set(music.groups.flat().map(id=>content.vocabById[id]?.kanji).filter(Boolean));
  const characters=new Set([...forms].flatMap(form=>[...form].filter(char=>/\p{Script=Han}/u.test(char))));
  for(const q of all){assert.equal(new Set(q.choices).size,q.choices.length);assert.ok(q.choices.includes(q.answer));
    if(q.kind==='kanji-component')assert.ok(q.choices.every(choice=>characters.has(choice)||choice==='Geen van deze'));
    if(q.direction==='kana-to-kanji')assert.ok(q.choices.every(choice=>forms.has(choice)||choice==='Geen van deze'));
    if(q.kind==='kanji-reading')assert.ok(!q.prompt.includes(word.kana),'reading is not displayed in its own question');
  }
  for(const set of [practice,check])for(let i=1;i<set.length;i++)assert.notEqual(set[i-1].choices.indexOf(set[i-1].answer),set[i].choices.indexOf(set[i].answer));
  assert.equal(before,JSON.stringify({words:p.state.introducedVocabIds,exposure:p.state.kanjiExposureIds,recall:p.state.flashcardProgress,milestones:p.state.jlptMilestones}));
});

test('last check error repeats only that goal, preserving correct answers without premature credit',()=>{
  const p=createCrashCourseProbe({feedbackTimers:true}),host=p.element('mainView'),id='vocab-music-kimochi';interactiveChoices(host);
  p.state.screen='music';p.state.music={introduced:[id],kanjiIntroduced:[],score:null};p.state.introducedVocabIds=[id];p.musicSession.step='kanji';p.musicSession.groupIds=[id];p.renderMusic(host);
  p.element('musicKanjiNext').onclick();const practiceCount=p.musicSession.questions.length;p.musicSession.index=practiceCount;p.renderMusic(host);
  assert.equal(p.musicSession.step,'kanji-test');const total=p.musicSession.questions.length,initialKeys=p.musicSession.questions.map(q=>q.key);
  for(let index=0;index<total;index++){
    p.renderMusic(host);const q=p.musicSession.questions[p.musicSession.index],correctIndex=q.choices.indexOf(q.answer),chosen=index===total-1?(correctIndex+1)%q.choices.length:correctIndex;
    assert.match(host.innerHTML,/role="progressbar"/);assert.doesNotMatch(host.innerHTML,/<mark>/);
    host.querySelectorAll('[data-music-answer]')[chosen].onclick();if(index===total-1)p.element('musicContinue').onclick();else finishMusicFeedback(p);
  }
  p.renderMusic(host);assert.match(host.innerHTML,/Gericht opnieuw proberen/);assert.equal(p.state.kanjiExposureIds.length,0);assert.ok(!p.state.music.kanjiRanks[id]);
  p.element('musicDone').onclick();p.renderMusic(host);assert.equal(p.musicSession.step,'kanji-retry');assert.equal(p.musicSession.questions.length,1);assert.equal(p.musicSession.questions[0].key,initialKeys.at(-1));assert.match(host.innerHTML,/Eerder goed beantwoorde onderdelen blijven bewaard/);
  const q=p.musicSession.questions[0];host.querySelectorAll('[data-music-answer]')[q.choices.indexOf(q.answer)].onclick();finishMusicFeedback(p);p.renderMusic(host);
  assert.match(host.innerHTML,/Na gerichte herkansing/);assert.ok(p.state.music.kanjiIntroduced.includes(id));assert.equal(p.state.music.kanjiRanks[id],undefined);
  for(const c of ['気','持'])assert.ok(p.flashcardEligibleCards().some(card=>card.id===`kanji-card:${c}`));
  assert.ok(p.flashcardEligibleCards().some(card=>card.id===`kanji-word:${id}`));assert.deepEqual(Array.from(p.state.introducedVocabIds),[id]);
});

test('recovering a check error never promotes an existing kanji rank',()=>{
  for(const rank of ['Copper','Silver','Gold']){
    const p=createCrashCourseProbe({feedbackTimers:true}),host=p.element('mainView'),id='vocab-music-kimochi';interactiveChoices(host);
    p.state.screen='music';p.state.music={introduced:[id],kanjiIntroduced:[id],kanjiRanks:{[id]:rank},score:null};p.state.introducedVocabIds=[id];
    p.musicSession.step='kanji';p.musicSession.groupIds=[id];p.musicSession.groupKanjiOnly=true;p.renderMusic(host);p.element('musicKanjiNext').onclick();p.musicSession.index=p.musicSession.questions.length;p.renderMusic(host);
    const total=p.musicSession.questions.length;
    for(let i=0;i<total;i++){
      p.renderMusic(host);const q=p.musicSession.questions[p.musicSession.index],correct=q.choices.indexOf(q.answer);
      host.querySelectorAll('[data-music-answer]')[i===total-1?(correct+1)%q.choices.length:correct].onclick();
      if(i===total-1)p.element('musicContinue').onclick();else finishMusicFeedback(p);
    }
    p.renderMusic(host);assert.equal(p.state.music.kanjiRanks[id],rank);p.element('musicDone').onclick();p.renderMusic(host);
    const retry=p.musicSession.questions[0];host.querySelectorAll('[data-music-answer]')[retry.choices.indexOf(retry.answer)].onclick();finishMusicFeedback(p);p.renderMusic(host);
    assert.equal(p.state.music.kanjiRanks[id],rank);assert.match(host.innerHTML,new RegExp(`${total-1} van ${total} bij de eerste check`));
  }
});

test('music kanji completion adds an outline without changing the word medal and survives reload',()=>{
  const p=createCrashCourseProbe(),host=p.element('music-host'),ids=content.manifest.music.groups[0],kanjiIds=ids.filter(id=>content.vocabById[id]?.kanji),blockId=`words:${ids.join('|')}`;
  assert.ok(kanjiIds.length);
  p.state.screen='music';p.state.music={introduced:[...ids],kanjiIntroduced:[],wordRanks:{[blockId]:'Copper'},kanjiRanks:{},score:null};
  p.musicSession.step='words-list';p.renderMusic(host);
  assert.doesNotMatch(host.innerHTML,/music-kanji-complete/);
  p.state.music.kanjiIntroduced=[...kanjiIds];p.renderMusic(host);
  assert.match(host.innerHTML,/music-kanji-complete/);assert.match(host.innerHTML,/Kanji geoefend/);assert.equal(p.state.music.wordRanks[blockId],'Copper');
  const saved=p.saved(),again=createCrashCourseProbe({savedState:saved.state,savedRanks:saved.ranks}),againHost=again.element('music-host');
  again.state.screen='music';again.musicSession.step='words-list';again.renderMusic(againHost);
  assert.match(againHost.innerHTML,/music-kanji-complete/);assert.equal(again.state.music.wordRanks[blockId],'Copper');
  // Historical kanji ranks were only written after a passing check. They remain
  // evidence for the outline without rewriting ranks or unlocking knowledge.
  again.state.music.kanjiIntroduced=[];again.state.music.kanjiRanks=Object.fromEntries(kanjiIds.map(id=>[id,'Gold']));
  const before=JSON.stringify({words:again.state.introducedVocabIds,exposure:again.state.kanjiExposureIds,ranks:again.state.music.kanjiRanks});
  again.renderMusic(againHost);assert.match(againHost.innerHTML,/music-kanji-complete/);
  assert.equal(JSON.stringify({words:again.state.introducedVocabIds,exposure:again.state.kanjiExposureIds,ranks:again.state.music.kanjiRanks}),before);
});

test('optional music vocabulary is a validated route consumer, not a level lesson',()=>{
  const {validate}=require('../language-journey-content/validate.cjs');
  const manifest=structuredClone(content.manifest),ids=manifest.music.groups.flat();
  assert.ok(!validate(manifest).diagnostics.some(d=>d.code==='ORPHAN_VOCAB'&&ids.includes(d.id)));
  assert.ok(manifest.lessons.every(lesson=>lesson.id!=='music-quintuplets'));
  manifest.music.groups[0].push('vocab-not-real');
  assert.ok(validate(manifest).diagnostics.some(d=>d.code==='UNKNOWN_MUSIC_VOCAB'));
});

 test('music group selection, resume, ranks and back navigation survive reload without preview credit',()=>{
  const p=createCrashCourseProbe(),host=p.element('music-host');p.state.screen='music';p.renderMusic(host);p.element('musicStart').onclick();p.renderMusic(host);
  assert.equal((host.innerHTML.match(/id="musicWordGroup\d+"/g)||[]).length,music.groups.length);assert.match(host.innerHTML,/Verder leren · les 1/);
  const before=JSON.stringify({words:p.state.introducedVocabIds,exposure:p.state.kanjiExposureIds,recall:p.state.flashcardProgress,milestones:p.state.jlptMilestones});
  p.element('musicWordGroup7').onclick();assert.equal(p.musicSession.index,7);p.element('sceneTransition').hidden=true;for(const id of ['sessionView','flashcardView','quizView','resultView'])p.element(id).classList.add('hidden');p.navigateBack();assert.equal(p.musicSession.step,'words-list');assert.equal(before,JSON.stringify({words:p.state.introducedVocabIds,exposure:p.state.kanjiExposureIds,recall:p.state.flashcardProgress,milestones:p.state.jlptMilestones}));
  const saved=p.saved(),q=createCrashCourseProbe({savedState:saved.state,savedRanks:saved.ranks}),view=q.element('music-host');q.state.screen='music';q.musicSession.step='words-list';q.renderMusic(view);assert.match(view.innerHTML,/Verder leren · les 8/);q.element('musicWordsResume').onclick();assert.equal(q.musicSession.index,7);
  const block=ids=>'words:'+ids.join('|');q.state.music.wordRanks[block(music.groups[7])]='Gold';q.musicSession.step='words-list';q.renderMusic(view);assert.match(view.innerHTML,/Verder leren · les 9/);assert.match(view.innerHTML,/Gold/);q.element('musicWordGroup7').onclick();assert.equal(q.musicSession.index,7);
  for(const ids of content.manifest.music.groups)q.state.music.wordRanks[block(ids)]='Copper';q.musicSession.step='words-list';q.renderMusic(view);assert.match(view.innerHTML,/Alle woordgroepen zijn afgerond/);assert.doesNotMatch(view.innerHTML,/id="musicWordsResume"/);
 });

test('context selection and completed checks resume without word credit',()=>{
 const p=createCrashCourseProbe(),host=p.element('music-host');interactiveChoices(host);p.state.screen='music';p.renderMusic(host);p.element('musicContextStart').onclick();p.renderMusic(host);p.element('musicContextItem2').onclick();p.renderMusic(host);p.element('sceneTransition').hidden=true;for(const id of ['sessionView','flashcardView','quizView','resultView'])p.element(id).classList.add('hidden');p.navigateBack();assert.equal(p.musicSession.step,'context-list');
 const saved=p.saved(),q=createCrashCourseProbe({savedState:saved.state,savedRanks:saved.ranks}),view=q.element('music-host');q.state.screen='music';q.musicSession.step='context-list';q.renderMusic(view);assert.match(view.innerHTML,/Verder leren · fragment 3/);q.element('musicContextResume').onclick();assert.equal(q.musicSession.index,2);assert.equal(q.state.introducedVocabIds.length,0);
});
