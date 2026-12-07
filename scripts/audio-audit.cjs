'use strict';
const fs=require('node:fs'),path=require('node:path');
const content=require('../language-journey-content/content.js'),manifest=require('../assets/audio/ja/manifest.js');
const {currentHash}=require('./audio-batch.cjs');
const {safePath}=require('../audio/playback.js');
const root=path.resolve(__dirname,'..');
function audit(source=content,recordings=manifest,{checkFiles=true}={}){
 const errors=[],warnings=[],seen=new Set(),paths=new Set();
 const entryIds=new Set();for(const ref of source.audioEntries){if(entryIds.has(ref.id))errors.push('duplicate content ID: '+ref.id);entryIds.add(ref.id);if(ref.kind==='dialogue')for(const line of ref.entry.lines){if(!source.audioEntryById[line.sentenceId])errors.push('unknown dialogue line: '+line.sentenceId);if(!['A','B'].includes(line.speakerRole))errors.push('unknown dialogue role: '+line.speakerRole)}}
 for(const lesson of source.manifest.lessons)for(const model of lesson.models||[])if(model.sentenceId&&!source.audioEntryById[model.sentenceId])errors.push('unknown sentence reference: '+model.sentenceId);
 for(const asset of recordings.assets){
  const key=[asset.entryId,asset.readingId,asset.voiceRole].join('@'),ref=source.audioEntryById[asset.entryId];
  if(seen.has(key))errors.push('duplicate asset: '+key);seen.add(key);
  if(!ref?.pronunciation){errors.push('unknown content/reading: '+key);continue}
  if(!ref.pronunciation.audioTextKana){errors.push('missing canonical reading: '+key);continue}
  if(ref.pronunciation.readingId!==asset.readingId)errors.push('unknown reading: '+key);
  if(!safePath(asset.path)){errors.push('unsafe path: '+key);continue}
  if(paths.has(asset.path))errors.push('duplicate path: '+asset.path);paths.add(asset.path);
  if(asset.displayText!==ref.displayText||asset.audioTextKana!==ref.pronunciation.audioTextKana||currentHash(ref,asset)!==asset.generationHash||asset.pipelineVersion!==recordings.pipelineVersion)errors.push('stale asset: '+key);
  if(!['A','B'].includes(asset.voiceRole))errors.push('unknown voice role: '+key);
  if(checkFiles&&!fs.existsSync(path.join(root,asset.path)))errors.push('missing file: '+asset.path);
  if(!asset.reviewed)warnings.push('unreviewed: '+key);
 }
 const contextOnly=source.audioEntries.filter(ref=>ref.pronunciation?.status==='context-only').map(ref=>ref.id);
 const missingReadings=source.audioEntries.filter(ref=>ref.kind!=='dialogue'&&ref.pronunciation?.status!=='context-only'&&!ref.pronunciation?.audioTextKana).map(ref=>ref.id);
 const playback=require('../audio/playback.js'),coverage={};for(const kind of ['word','kana','number','grammar','sentence','dialogue','passage','avatarCelebration']){const refs=source.audioEntries.filter(ref=>ref.kind===kind);coverage[kind]={total:refs.length,withReading:refs.filter(ref=>ref.kind==='dialogue'||ref.pronunciation?.audioTextKana).length,withAudio:refs.filter(ref=>kind==='avatarCelebration'?['A','B'].every(role=>playback.resolve(source,recordings,ref.id,undefined,role)):playback.resolve(source,recordings,ref.id)).length}}
 const orphanFiles=[];if(checkFiles){const walk=dir=>{if(!fs.existsSync(dir))return;for(const item of fs.readdirSync(dir,{withFileTypes:true})){const file=path.join(dir,item.name);if(item.isDirectory())walk(file);else if(file.endsWith('.mp3')){const relative=path.relative(root,file).replace(/\\/g,'/');if(!paths.has(relative))orphanFiles.push(relative)}}};walk(path.join(root,'assets/audio/ja'))}
 const missingAudio=source.audioEntries.filter(ref=>!['dialogue','avatarCelebration'].includes(ref.kind)&&ref.pronunciation?.audioTextKana&&!playback.resolve(source,recordings,ref.id)).map(ref=>ref.id);for(const ref of source.audioEntries.filter(ref=>ref.kind==='avatarCelebration'))for(const role of ['A','B'])if(!playback.resolve(source,recordings,ref.id,undefined,role))missingAudio.push(ref.id+'@'+role);
 return{coverage,contextOnly,missingReadings,missingAudio,orphanFiles,errors,warnings};
}
// Inventory describes registered content, not every possible dynamic or imported utterance.
function inventory(source=content,recordings=manifest,{exists=file=>fs.existsSync(path.join(root,file))}={}){
 const playback=require('../audio/playback.js'),byEntry=new Map();
 for(const asset of recordings.assets){if(!byEntry.has(asset.entryId))byEntry.set(asset.entryId,[]);byEntry.get(asset.entryId).push(asset)}
 const entries=source.audioEntries.map(ref=>{
  const assets=(byEntry.get(ref.id)||[]).map(asset=>{
   const safe=safePath(asset.path),current=!!ref.pronunciation&&asset.displayText===ref.displayText&&asset.readingId===ref.pronunciation.readingId&&asset.audioTextKana===ref.pronunciation.audioTextKana&&asset.pipelineVersion===recordings.pipelineVersion&&currentHash(ref,asset)===asset.generationHash;
   return {voiceRole:asset.voiceRole,path:asset.path,exists:safe?exists(asset.path):false,safe,current,reviewed:asset.reviewed===true,reviewBasis:asset.reviewBasis||null,individuallyListened:asset.individuallyListened===true,modelId:asset.modelId||null};
  });
  const resolutions={};for(const role of ['A','B']){
   const resolved=playback.resolve(source,recordings,ref.id,undefined,role);
   resolutions[role]=resolved?{paths:resolved.assets.map(a=>a.path),filesPresent:resolved.assets.every(a=>safePath(a.path)&&exists(a.path))}:null;
  }
  return {id:ref.id,kind:ref.kind,displayText:ref.displayText,reading:ref.pronunciation?.audioTextKana||null,readingId:ref.pronunciation?.readingId||null,readingStatus:ref.pronunciation?.status||null,level:ref.level??null,lessonId:ref.lessonId||null,sourceLessonIds:ref.entry.sourceLessonIds||[],linkedWordIds:ref.entry.linkedWordIds||[],introducedAt:ref.entry.introducedAt||null,dialogue:ref.kind==='dialogue'?{speakerPolicy:ref.entry.speakerPolicy||null,lines:ref.entry.lines.map(line=>({sentenceId:line.sentenceId,speakerRole:line.speakerRole}))}:null,assets,resolutions};
 });
 return {schemaVersion:1,scope:'registered audio entries and manifest assets; excludes unregistered dynamic and personal content',pipelineVersion:recordings.pipelineVersion,entries};
}
if(require.main===module){const report=audit();console.log(JSON.stringify(report,null,2));if(process.argv.includes('--write')){const dir=path.join(root,'docs/audio-v3');fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,'audit.json'),JSON.stringify(report,null,2)+'\n')}const i=process.argv.indexOf('--inventory');if(i!==-1){const file=process.argv[i+1];if(!file||file.startsWith('--'))throw Error('--inventory requires an output file');fs.writeFileSync(path.resolve(file),JSON.stringify(inventory(),null,2)+'\n')}if(report.errors.length)process.exitCode=1}
module.exports={audit,inventory};
