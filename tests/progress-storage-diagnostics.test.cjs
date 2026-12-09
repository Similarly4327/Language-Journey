const test=require('node:test');
const assert=require('node:assert/strict');
const {failure,localUsage,memoryUsage,originUsage}=require('../progress-storage-diagnostics.js');

test('diagnostics report storage exceptions without message text or profile keys',async()=>{
  const course='course-progress';
  const data=new Map([[course,'private word'],[`${course}:pending-tab-save:private-tab-id`,'private snapshot'],['unrelated','secret']]);
  const storage={length:data.size,key:index=>[...data.keys()][index],getItem:key=>data.get(key)};
  const report=localUsage(()=>storage,course);
  assert.deepEqual(report.entries.map(row=>row.kind),['profile','pending-tab-save']);
  assert.ok(report.totalEstimatedUtf16Bytes>0);
  assert.doesNotMatch(JSON.stringify(report),/private|unrelated|secret/);
  assert.deepEqual(failure('write',new DOMException('private text','QuotaExceededError')),{operation:'write',name:'QuotaExceededError',reason:'quota'});
  assert.equal(localUsage(()=>{throw new DOMException('private text','SecurityError')},course).error.reason,'blocked');
  assert.deepEqual(await originUsage({estimate:async()=>({usage:10,quota:100,usageDetails:{secret:20}})}),{usageBytes:10,quotaBytes:100});
  assert.doesNotMatch(JSON.stringify(memoryUsage({state:{studyTracker:{title:'private data'}},ranks:{}})),/private data/);
});
