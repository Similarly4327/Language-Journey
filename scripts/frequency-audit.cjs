const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {inventory}=require('./frequency-plan.cjs');
const {jobs,reuse,report}=inventory();
const clips=require('../data/ja-frequency/v4-generated.json');
const dir=process.argv[2];
const read=name=>fs.readFileSync(path.join(dir,name),'utf8').trim().split('\n').map(JSON.parse);
const attempts=read('attempts.jsonl'),costs=read('costs.jsonl');
assert.equal(report.forms,1000);
assert.equal(Object.keys(clips).length,jobs.length);
assert.equal(attempts.length,jobs.length);
assert.equal(costs.length,jobs.length);
const actualCost=new Map(costs.map(row=>[row.clip,row.charge]));
for(const j of jobs){
 const asset=clips[j.id];
 assert.equal(asset?.id,j.clip);
 assert(fs.statSync(asset.path).size>500);
 const charge=actualCost.get(j.clip);
 assert(Number.isFinite(charge)&&charge>=0&&charge<=[...j.kana].length);
}
const used=attempts.reduce((a,b)=>a+b.characters,0),credits=costs.reduce((a,b)=>a+b.charge,0);
assert(used===report.characters&&used<=8000&&credits<=8000);
console.log(JSON.stringify({forms:report.forms,covered:jobs.length+Object.keys(reuse).length,generated:jobs.length,reused:Object.keys(reuse).length,open:report.forms-jobs.length-Object.keys(reuse).length,inputCharacters:used,credits}));
