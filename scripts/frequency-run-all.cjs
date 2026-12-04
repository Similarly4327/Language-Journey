const fs=require('fs'),path=require('path'),cp=require('child_process'),assert=require('node:assert/strict');
const dir=path.resolve(process.argv[2]), state=path.join(dir,'status.json');
const {inventory}=require('./frequency-plan.cjs');
const baseline=require('../data/ja-frequency/v4-generated.json');
const {jobs,report}=inventory();
const pending=jobs.filter(j=>!baseline[j.id]), sum=xs=>xs.reduce((n,x)=>n+[...x.kana].length,0);
const start=new Date().toISOString(), status=(phase,details={})=>{const tmp=state+'.tmp';fs.writeFileSync(tmp,JSON.stringify({phase,start,pid:process.pid,planned:pending.length,plannedCharacters:sum(pending),limits:{credits:35000,characters:40000},...details},null,2));fs.renameSync(tmp,state)};
const run=(args)=>{const p=cp.spawnSync(process.execPath,args,{stdio:'inherit'});if(p.status!==0)throw Error('Stopped at '+args[0]+', exit '+p.status)};
try {
 status('running');
 run(['--use-system-ca','scripts/frequency-render.cjs',dir,String(pending.length),'40000']);
 run(['scripts/frequency-bind.cjs',dir]);
 run(['scripts/version-client-assets.cjs']);
 run(['--test','tests/frequency-bank.test.cjs','tests/render-smoke.test.cjs']);
 const files=JSON.parse(fs.readFileSync('data/ja-frequency/v4-generated.json'));
 const records=fs.readFileSync(path.join(dir,'costs.jsonl'),'utf8').trim().split('\n').map(JSON.parse);
 const attempts=fs.readFileSync(path.join(dir,'attempts.jsonl'),'utf8').trim().split('\n').map(JSON.parse);
 const credits=records.reduce((a,r)=>a+r.charge,0),characters=attempts.reduce((a,r)=>a+r.characters,0);
 assert(credits<=35000&&characters<=40000&&records.length===attempts.length);
 assert(Object.keys(baseline).every(id=>JSON.stringify(files[id])===JSON.stringify(baseline[id])));
 const covered=jobs.filter(job=>files[job.id]&&fs.statSync(files[job.id].path).size>500).length+report.reuse;
 const result={...report,newRecordings:records.length,credits,characters,covered,stillWithoutPlayback:10000-covered};
 fs.writeFileSync(path.join(dir,'audit.json'),JSON.stringify(result,null,2)+'\n');
 const smoke=cp.spawnSync('powershell.exe',['-NoProfile','-File',path.join(dir,'browser-check.ps1')],{stdio:'inherit'});
 if(smoke.status!==0)status('audio-and-tests-complete-browser-needs-review',{result});
 else status('complete',{result,browserPassed:true});
}catch(error){status('stopped',{reason:error.message});process.exitCode=1}
