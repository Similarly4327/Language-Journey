// Local staging only. A recorded request is never retried automatically.
const fs=require('node:fs'),path=require('node:path');
const published=require('../data/ja-frequency/v4-generated.json');
const {inventory}=require('./frequency-plan.cjs');
const {requestAudio,hash}=require('./audio-batch.cjs');
const {loadEnvironment}=require('./audio-pipeline.cjs');
const manifest=require('../assets/audio/ja/manifest');
const config=require('../audio/config.json');
async function run(){
 const [dir,maxJobs,maxCharacters]=process.argv.slice(2);
 if(!dir||!/^\d+$/.test(maxJobs)||!/^\d+$/.test(maxCharacters)||+maxJobs<1||+maxCharacters<1)throw Error('Usage: node scripts/frequency-render.cjs OUTPUT MAX_TOTAL_JOBS MAX_TOTAL_INPUT_CHARACTERS');
 const env=loadEnvironment(), approved=manifest.modelTransitionApproval;
 if(!env.ELEVENLABS_API_KEY||!env.VOICE_A_ID||approved?.voiceFingerprints?.A!==hash(env.VOICE_A_ID)||approved.configurationHash!==hash(config)||config.model_id!=='eleven_v4')throw Error('Approved ElevenLabs voice/configuration required');
 fs.mkdirSync(dir,{recursive:true});
 const lockPath=path.join(dir,'running.lock'),lock=fs.openSync(lockPath,'wx');
 try{
  const ledger=path.join(dir,'attempts.jsonl'), attempted=new Map();
  if(fs.existsSync(ledger))for(const line of fs.readFileSync(ledger,'utf8').trim().split('\n').filter(Boolean)){
   const r=JSON.parse(line);if(attempted.has(r.clip))throw Error('Duplicate checkpoint');
   attempted.set(r.clip,r);
  }
  let total=[...attempted.values()].reduce((n,r)=>n+r.characters,0);
  const reserveLimit=Math.min(+maxCharacters,35000);
    const {jobs:allJobs}=inventory();
  const jobs=process.argv.includes('--sample')
   ? [2,3,4,5].map(length=>allJobs.find(job=>[...job.kana].length===length&&!attempted.has(job.clip)))
   : allJobs;
  for(const job of jobs){
   if(!attempted.has(job.clip)&&published[job.id]){if(published[job.id].id!==job.clip||!fs.existsSync(published[job.id].path))throw Error('Existing v4 mismatch '+job.id);continue}
   const file=path.join(dir,job.clip+'.mp3');
   if(attempted.has(job.clip)){if(!fs.existsSync(file))throw Error('Uncertain prior request '+job.clip+' requires reconciliation');continue}
   if(fs.existsSync(file))throw Error('Untracked MP3 '+job.clip);
   const characters=[...job.kana].length;
   if(attempted.size>=+maxJobs||total+characters>reserveLimit)break;
   await new Promise(resolve=>setTimeout(resolve,1000));
   const ref={id:job.clip,kind:'word',displayText:job.form,pronunciation:{readingId:'default',audioTextKana:job.kana}};
   let charge=null;
   const audio=await requestAudio(ref,'A',{env,fetchImpl:async(url,options)=>{
    const body=JSON.parse(options.body);
    if(body.inputs?.length!==1||body.inputs[0].text!==job.kana||body.future_text||body.previous_text)throw Error('Unexpected request payload');
    const record={clip:job.clip,characters};fs.appendFileSync(ledger,JSON.stringify(record)+'\n',{flush:true});attempted.set(job.clip,record);total+=characters;
    const response=await fetch(url,options);
    const raw=response.headers.get('character-cost');charge=raw===null?null:Number(raw);
    if(response.ok&&(charge===null||!Number.isFinite(charge)||charge<0||charge>characters||!response.headers.get('content-type')?.startsWith('audio/')||response.headers.has('warning')||response.headers.has('x-elevenlabs-warning')))throw Error('Missing cost, unexpected cost or provider warning');
    return response;
   }});
   if(audio.length<500||!(audio.subarray(0,3).toString()==='ID3'||(audio[0]===255&&(audio[1]&224)===224)))throw Error('Invalid MP3');
   fs.writeFileSync(file+'.tmp',audio,{flag:'wx'});fs.renameSync(file+'.tmp',file);
   fs.appendFileSync(path.join(dir,'costs.jsonl'),JSON.stringify({clip:job.clip,charge})+'\n');
  }
  console.log(JSON.stringify({attempted:attempted.size,characters:total}));
 } finally {fs.closeSync(lock);fs.unlinkSync(lockPath)}
}
run().catch(error=>{console.error(error.message);process.exitCode=1});
