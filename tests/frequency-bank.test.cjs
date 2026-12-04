const {test}=require('node:test'), assert=require('node:assert/strict');
const bank=require('../audio/frequency-bank');
const rows=require('../data/ja-frequency/top-1000.json');
const {inventory}=require('../scripts/frequency-plan.cjs');
test('ranked 1,000 forms have distinct stable IDs and retain their audio decisions',()=>{
 const {report,reuse,jobs}=inventory(),forms=bank.index(rows);
 assert.equal(forms.size,1000);
 assert.equal(new Set(rows.map(r=>r.id)).size,1000);
 assert.deepEqual(rows.map(r=>r.rank),Array.from({length:1000},(_,i)=>i+1));
 assert.deepEqual([report.reuse,report.jobs,report.characters],[39,647,1903]);
 assert.equal(report.reuse+report.jobs+report.withoutReading+report.ambiguous+report.contextRequired,1000);
 const reused=rows.find(row=>reuse[row.id]);
 assert.equal(bank.match(forms,reuse,reused.form,reused.readings[0]).status,'existing-v4');
 const next=jobs[0];
 assert.equal(bank.match(forms,reuse,next.form,next.kana).status,'pending-v4');
 assert.equal(bank.match(forms,reuse,next.form,next.kana,{[next.id]:{id:next.clip,path:'test'}}).status,'generated-v4');
 assert.equal(bank.match(forms,reuse,'人','ひと').status,'confirm-reading');
 assert.equal(bank.match(forms,reuse,reused.form,'ふめい').status,'confirm-reading');
});
