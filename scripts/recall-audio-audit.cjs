'use strict';
// Read-only audit of the actual Recall card/candidate functions. No browser storage,
// generation, curriculum unlocking or progress writes occur outside this VM.
const fs=require('node:fs'),path=require('node:path');
const content=require('../language-journey-content/content.js');
const manifest=require('../assets/audio/ja/manifest.js');
const playback=require('../audio/playback.js');
const {createProbe}=require('./audio-course-coverage.cjs');
const root=path.resolve(__dirname,'..');
const japanese=text=>/[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}]/u.test(text)&&!/[a-z\u00c0-\u024f]{2,}/iu.test(text);
function audit({recordings=manifest,exists=file=>fs.existsSync(path.join(root,file))}={}){
  const probe=createProbe(recordings),ids=probe.vocabCatalog.filter(w=>!w.legacy).map(w=>w.id);
  // Maximal legitimate course history, isolated in the same VM as production Recall.
  probe.state.introducedVocabIds=[...ids];probe.state.historicalIntroducedVocabIds=[...ids];probe.state.kanjiExposureIds=[...ids];
  const pool=probe.flashcardEligibleCards(),rows=new Map(),generated=new Set(),candidateUnion=new Set(),hiddenUnion=new Set();let questions=0,hiddenOrthography=0;
  function inspect(text,card,direction,context='course'){
    if(!japanese(text))return;
    const key=[text,card.sourceWordId||card.id,direction].join('|');if(rows.has(key))return;
    const preferred=pool.filter(option=>probe.flashcardCandidateAnswers(option,card,direction).includes(text)).map(option=>option.sourceWordId||option.id);
    const audioKey=probe.answerOptionAudioKey(text,preferred),ref=audioKey===null?null:content.resolveAudioEntry(audioKey,text);
    const resolved=audioKey===null?null:playback.resolve(content,recordings,audioKey,text,'A');
    const paths=resolved?.assets.map(a=>a.path)||recordings.assets.filter(a=>a.entryId===ref?.id).map(a=>a.path),missingFiles=paths.filter(file=>!exists(file));
    const speaker=!!probe.answerOptionAudioHtml(text,preferred),available=speaker&&paths.length>0&&!missingFiles.length;
    const sameText=content.audioEntries.filter(ref=>ref.displayText===text);
    const status=available?'available':missingFiles.length?'missing-file':!sameText.length&&!ref?'missing-registration':ref?.pronunciation?.audioTextKana?'missing-recording':'missing-reading';
    rows.set(key,{text,reading:ref?.pronunciation?.audioTextKana||card.kana||null,canonicalId:ref?.id||card.sourceWordId||card.id,cardId:card.id,lessonId:card.lessonId,direction,context,audioKey,paths,status,reason:available?null:missingFiles.length?'resolved asset is absent on disk':audioKey===null?'existing answer-option resolver hides the speaker':'no reviewed current recording',generated:generated.has(text+'|'+direction)});
  }
  for(const direction of ['jp-nl','nl-jp'])for(const card of pool){
    const choices=probe.flashcardAnswerChoices(card,direction,pool);
    if(choices.length){questions++;for(const text of choices)if(japanese(text))generated.add(text+'|'+direction);}
    // Every candidate is a correct answer of another real eligible card. Enumerating
    // all such answers is exhaustive, unlike relying on a few random shuffles.
    const allCandidates=[...probe.flashcardCorrectAnswers(card,direction),...pool.flatMap(other=>probe.flashcardCandidateAnswers(other,card,direction))].filter(japanese);
    if(card.orthographyCard){hiddenOrthography+=probe.flashcardCorrectAnswers(card,direction).filter(japanese).length;for(const text of allCandidates)hiddenUnion.add(text+'|'+direction);continue;}
    for(const text of allCandidates)candidateUnion.add(text+'|'+direction);
    for(const text of probe.flashcardCorrectAnswers(card,direction))inspect(text,card,direction);
    for(const other of pool)for(const text of probe.flashcardCandidateAnswers(other,card,direction))inspect(text,other,direction);
  }
  // Imported forms can join any pool. Exercise the reported decoy without inventing
  // a course vocabulary ID or changing its answer key/selection behavior.
  const fixture={id:'passport:audio-audit-shimasu',kana:'します',meaning:'doen',meanings:['doen'],passport:true,lessonId:'passport'};
  const dore=pool.find(c=>c.id==='vocab-どれ');
  for(const text of ['なんじ','します','どれ','きょう'])inspect(text,text==='します'?fixture:pool.find(c=>c.kana===text)||dore,'nl-jp','reported-options');
  const reportedDecember9Options=['みせ','よみました','てつづき','ゆっくり'].map(text=>{
    const word=probe.vocabCatalog.find(entry=>entry.kana===text);
    const key=probe.answerOptionAudioKey(text,word?[word.id]:[]);
    const reference=key===null?null:content.resolveAudioEntry(key,text);
    const assets=key===null?[]:playback.resolve(content,recordings,key,text,'A')?.assets||[];
    const paths=assets.map(asset=>asset.path);
    const speaker=Boolean(probe.answerOptionAudioHtml(text,word?[word.id]:[]));
    return {text,catalogWordId:word?.id||null,reading:reference?.pronunciation?.audioTextKana||null,audioEntryId:reference?.id||null,voiceRoles:assets.map(asset=>asset.voiceRole),paths,missingFiles:paths.filter(file=>!exists(file)),speaker};
  });
  const items=[...rows.values()];for(const row of items)row.generated=generated.has(row.text+'|'+row.direction);
  const inspected=new Set(items.map(row=>row.text+'|'+row.direction));
  const uninspectedCandidateTexts=[...candidateUnion].filter(key=>!inspected.has(key));
  const missing=items.filter(x=>x.status!=='available');
  return {scope:'maximal eligible course pool; exhaustive possible Japanese choices; imported reported form fixture',cards:pool.length,generatedQuestions:questions,candidateTexts:candidateUnion.size,uninspectedCandidateTexts,intentionallyHiddenOrthographyAnswers:hiddenOrthography,intentionallyHiddenOrthographyCandidateTexts:hiddenUnion.size,items:items.length,available:items.length-missing.length,missingCount:missing.length,uniqueJapaneseTexts:new Set(items.map(x=>x.text)).size,uniqueMissingTexts:[...new Set(missing.map(x=>x.text))],missing,details:items,reportedDecember9Options};
}
if(require.main===module){const report=audit();const file=process.argv[2];if(file){fs.mkdirSync(path.dirname(path.resolve(file)),{recursive:true});fs.writeFileSync(file,JSON.stringify(report,null,2)+'\n');}console.log(JSON.stringify({...report,details:undefined},null,2));if(report.missingCount||report.uninspectedCandidateTexts.length)process.exitCode=1;}
module.exports={audit};
