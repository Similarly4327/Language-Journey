async page => {
  const key='taal-japanse-leerapp-v1',checkpoint=`${key}:before-recall-mastery-v4`;
  const root=new URL('./',page.url());
  if(!['localhost','127.0.0.1','[::1]'].includes(root.hostname))throw new Error('Gebruik een geïsoleerde lokale testbrowser.');
  const route=hash=>new URL(hash,root).href;
  const read=tab=>tab.evaluate(key=>JSON.parse(localStorage.getItem(key)),key);
  const raw=tab=>tab.evaluate(key=>localStorage.getItem(key),key);
  const ensure=(condition,message)=>{if(!condition)throw new Error(message)};
  const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
  const sameMastery=(a,b)=>['jlptMilestones','jlptPracticeScores','flashcardProgress'].every(field=>same(a.state[field],b.state[field]));
  const toProgress=tab=>tab.locator('#sessionBtn').click();
  const awaitStatus=(tab,text)=>tab.locator('#passportStatus').getByText(text,{exact:false}).waitFor();
  const backup=async tab=>{
    const downloading=tab.waitForEvent('download');await tab.locator('#passportBackupExport').click();
    const stream=await (await downloading).createReadStream(),parts=[];
    for await(const part of stream)parts.push(part);
    return JSON.parse(Buffer.concat(parts).toString());
  };
  const completeLesson=async tab=>{
    await tab.locator('#thematicReveal').click();await tab.waitForTimeout(210);
    const answer=await tab.evaluate(()=>{
      const questions=window.LanguageJourneyContent.thematicCourses[10].lessons[0].applications.find(part=>part.part==='B').questions;
      const {choices,answer}=questions.at(-1),offset=(questions.length-1+2)%choices.length;
      return (choices.indexOf(answer)-offset+choices.length)%choices.length;
    });
    await tab.locator('[data-thematic-choice]').nth(answer).click();
  };
  const runs=[];
  for(const scenario of ['checkpoint','primary','restore','reuse']){
    const context=await page.context().browser().newContext({acceptDownloads:true,viewport:{width:402,height:874}});
    try{
      const tab=await context.newPage(),fixture=new URL('./storage-qa-fixture',root);
      await tab.route(fixture.href,entry=>entry.fulfill({contentType:'text/html',body:'<!doctype html><title>Storage test fixture</title>'}));
      await tab.goto(fixture.href);
      await tab.evaluate(({key,reuse})=>{
        const now=Date.now(),at=new Date(now).toISOString();
        const lessons=['レベル','レッスン','しつもん','こたえ','えらびます','もんだい','れんしゅう','ただしい','まちがい','もういちど'];
        const sessions=Array.from({length:reuse?16:305},(_,i)=>({id:`synthetic-${i}`,title:`Sessie ${i+1}`,startedAt:at,endedAt:at,effectiveSeconds:120,note:'synthetic detail '.repeat(240),snapshotEnd:{at,vocab:1}}));
        const state={courseId:'japanese',currentCourse:'japanese',thematicRevision:1,level8Revision:2,level:10,screen:'module',introducedVocabIds:['vocab-ねこ',...lessons.map(word=>'vocab-'+word)],studyTracker:{sessions,events:[]},thematic:{level:11,lessonIndex:0,part:'B',step:'questions',questionIndex:20,correct:1,flowRevision:3,microblockIndex:1},thematicCompleted:{'l11-home-1':{A:true,B:false}},
          jlptMilestones:{version:2,scale:'LJ-JLPT-v2',lexemes:{'vocab-ねこ':{everMastered:true,creditUnits:5}},attempts:{synthetic:{correct:true}}},jlptPracticeScores:{version:1,words:{'vocab-いぬ':{units:2}}},flashcardProgress:{version:1,cards:{'vocab-ねこ':{dueAt:now,intervalDays:7,repetitions:3,lapses:0,lastReviewedAt:now-604800000,lastGrade:'knew'}}}};
        localStorage.setItem(key,JSON.stringify({version:9,state,ranks:{}}));
        localStorage.setItem(`${key}:before-recall-recovery-20261007`,'synthetic earlier checkpoint');
      },{key,reuse:scenario==='reuse'});
      await tab.addInitScript(({key,checkpoint})=>{
        const write=Storage.prototype.setItem;
        window.writeFailures=[];
        // These scenarios exercise the safe deferral path when both recovery stores fail.
        IDBFactory.prototype.open=()=>{throw new DOMException('Synthetic storage denial','SecurityError')};
        Storage.prototype.setItem=function(name,value){
          if(this===localStorage&&(name.startsWith(checkpoint)||(window.denyPrimary&&name===key)||(window.denyRestore&&name.startsWith(`${key}:passport-before-restore`)))){
            window.writeFailures.push(name===key?'primary':name.startsWith(checkpoint)?'mastery':'restore');
            throw new DOMException('Synthetic quota failure','QuotaExceededError');
          }
          return write.call(this,name,value);
        };
      },{key,checkpoint});
      await tab.goto(route(scenario==='restore'||scenario==='reuse'?'#/course/japanese/progress':'#/course/japanese/learn/module-id/level-11'));
      const old=await read(tab);
      ensure(await tab.evaluate(()=>window.writeFailures.includes('mastery')),'Mastery checkpoint did not hit the synthetic quota');
      if(scenario==='checkpoint'){
        await completeLesson(tab);await tab.locator('#lessonMedalStart').waitFor();await toProgress(tab);
        const csv=await tab.evaluate(()=>window.LanguagePassportCSV.exportCSV({items:[{lemma:'先生',reading:'せんせい',meaning:'leraar'}]}));
        const upload=()=>tab.locator('#passportCsvFile').setInputFiles({name:'fixture.csv',mimeType:'text/csv',buffer:Buffer.from(csv)});
        await upload();await tab.locator('#passportConfirm').click();await awaitStatus(tab,'De geselecteerde kennis is toegevoegd.');
        await tab.reload();
        let current=await read(tab);
        ensure(current.ranks['l11-home-1'].rank==='Copper'&&current.state.thematicCompleted['l11-home-1'].B&&sameMastery(old,current),'Lesson or legacy data did not survive reload');
        ensure(current.state.passportKnowledge.entries.length===1,'CSV import was not persisted');
        const activityCount=current.state.studyTracker.events.length;
        await upload();await tab.locator('#passportConfirm').click();await awaitStatus(tab,'De geselecteerde kennis is toegevoegd.');
        current=await read(tab);
        ensure(current.state.passportKnowledge.entries.length===1&&current.state.studyTracker.events.length===activityCount&&sameMastery(old,current),'Second import was not idempotent');
        runs.push({lesson:'Copper',csvCount:1,legacyMasteryPreserved:true});
      }else if(scenario==='primary'){
        await tab.evaluate(()=>{window.denyPrimary=true});const before=await raw(tab);
        await completeLesson(tab);await tab.getByText('De lesvoortgang kon niet worden opgeslagen.',{exact:false}).waitFor();
        ensure(await raw(tab)===before&&await tab.locator('#lessonMedalStart').count()===0,'Failed primary write reported lesson success');
        await toProgress(tab);const file=await backup(tab);
        ensure(file.capture.status==='unavailable'&&file.progress.state.thematicCompleted['l11-home-1'].B&&sameMastery(old,file.progress),'Emergency export lost in-memory progress');
        runs.push({failedPrimaryIntact:true,emergencyCapture:file.capture.status});
      }else{
        const before=await raw(tab),file=await backup(tab);
        const incoming={...file,progress:{...file.progress,state:{...file.progress.state,userName:'Synthetisch hersteld'}}};
        const upload=()=>tab.locator('#passportJsonFile').setInputFiles({name:'fixture.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(incoming))});
        await tab.evaluate(()=>{window.denyRestore=true});await upload();await tab.locator('#passportConfirm').click();
        await awaitStatus(tab,'Het huidige profiel kon niet veilig als herstelpunt worden bevestigd.');
        ensure(await raw(tab)===before&&await tab.locator('#passportConfirm').isEnabled(),'Unprotected restore changed the profile or could not be retried');
        if(scenario==='restore'){runs.push({blockedWithoutRecovery:true});continue}
        await tab.evaluate(({key,file})=>{
          window.denyRestore=false;
          const currentRaw=localStorage.getItem(key),{savedAt,...current}=JSON.parse(currentRaw);
          const storedProgress=JSON.stringify(current)===JSON.stringify(file.progress)?undefined:currentRaw;
          localStorage.setItem(`${key}:passport-before-restore`,JSON.stringify({...file,storedProgress}));
          window.denyRestore=true;
        },{key,file});
        const reloaded=tab.waitForNavigation({waitUntil:'domcontentloaded'});
        await tab.locator('#passportConfirm').click();await reloaded;
        const saved=await read(tab);
        ensure(saved.state.userName==='Synthetisch hersteld'&&sameMastery(old,saved),'Verified restore failed');
        runs.push({verifiedRecoveryReused:true});
      }
    }catch(error){throw new Error(`${scenario}: ${error.message}`)}finally{await context.close()}
  }
  return runs;
}
