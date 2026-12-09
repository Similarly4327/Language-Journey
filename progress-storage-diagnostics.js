(function(root){
  'use strict';
  const knownErrors=new Set(['QuotaExceededError','SecurityError','NotAllowedError','AbortError','InvalidStateError','VersionError','DataError','UnknownError','SyntaxError','TypeError','Error']);
  function failure(operation,error){
    const name=knownErrors.has(error?.name)?error.name:'Error';
    const reason=name==='QuotaExceededError'||[22,1014].includes(error?.code)?'quota':name==='SecurityError'||name==='NotAllowedError'?'blocked':error?.code==='progress-conflict'?'conflict':error?.message==='UnverifiedProgressWrite'?'unverified':name==='SyntaxError'?'format':'failed';
    return {operation,name,reason};
  }
  const keyKinds=['before-recall-recovery-20261007','before-recall-mastery-v4','passport-before-import','passport-import-recovery','passport-before-restore','pending-tab-save'];
  function size(bytes,value){return typeof value==='string'?bytes+value.length*2:bytes}
  function localUsage(getStorage,courseKey){
    const entries=[];
    try{
      const storage=getStorage();
      for(let index=0;index<storage.length;index++){
        const key=storage.key(index);
        const kind=key===courseKey?'profile':key==='language-journey-platform-v1'?'preferences':key==='language-journey-avatar-mood'?'avatar':key?.startsWith(courseKey+':')?keyKinds.find(suffix=>key===`${courseKey}:${suffix}`||key.startsWith(`${courseKey}:${suffix}:`))||'other-course-key':null;
        if(kind)entries.push({kind,estimatedUtf16Bytes:size(key.length*2,storage.getItem(key))});
      }
      return {accessible:true,entries,totalEstimatedUtf16Bytes:entries.reduce((bytes,row)=>bytes+row.estimatedUtf16Bytes,0)};
    }catch(error){return {accessible:false,entries,error:failure('enumerate',error)}}
  }
  function memoryUsage(snapshot){
    const blocks={};
    for(const [key,value] of Object.entries(snapshot))if(key!=='state')blocks[key]=size(0,JSON.stringify(value));
    const state={};
    for(const [key,value] of Object.entries(snapshot.state))state[key]=size(0,JSON.stringify(value));
    return {blocks,state,totalEstimatedUtf16Bytes:size(0,JSON.stringify(snapshot))};
  }
  async function originUsage(storageManager){
    try{
      if(!storageManager?.estimate)return null;
      const {usage,quota}=await storageManager.estimate();
      return {usageBytes:Number.isFinite(usage)?usage:null,quotaBytes:Number.isFinite(quota)?quota:null};
    }catch(error){return {error:failure('origin-estimate',error)}}
  }
  const api={failure,localUsage,memoryUsage,originUsage};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.LanguageJourneyStorageDiagnostics=api;
})(typeof window==='undefined'?globalThis:window);
