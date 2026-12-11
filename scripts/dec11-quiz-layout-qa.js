// Run with playwright-cli run-code against scripts/thematic-preview.cjs.
async (page) => {
  const check=(ok,message)=>{if(!ok)throw Error(message)};
  await page.goto('http://127.0.0.1:8768/#/course/japanese/learn/level/14');
  await page.locator('#thematicLessonList').waitFor();
  await page.evaluate(()=>{
    const q=window.didacticQa;q.state.avatarEnabled=true;q.state.level=13;
    q.state.thematicCompleted['l14-5']={A:true,B:true};
  });
  await page.locator('#thematicLessonList .lang-lesson-card').nth(4).click();
  await page.locator('#thematicCheck').waitFor();
  await page.evaluate(()=>{const random=Math.random;try{Math.random=()=>.999999;document.getElementById('thematicCheck').click()}finally{Math.random=random}});
  await page.locator('#quizView:not(.hidden)').waitFor();
  check((await page.locator('#qContext').textContent()).startsWith('ホテル に つきます。'),'authored hotel narrative');
  await page.setViewportSize({width:390,height:844});
  // Compare the same issued question with only this responsive rule removed.
  await page.evaluate(()=>{
    const sheet=[...document.styleSheets].find(s=>!s.href);
    const index=[...sheet.cssRules].findIndex(r=>r.cssText.includes('#qQuestionActions .bookmark-toggle.btn')&&r.cssText.startsWith('@media'));
    if(index<0)throw Error('Responsive question rule not found');
    window.layoutQaRule={sheet,index,text:sheet.cssRules[index].cssText};sheet.deleteRule(index);
  });
  const baseline=await page.locator('#qContext').evaluate(e=>({width:e.getBoundingClientRect().width,height:e.getBoundingClientRect().height}));
  await page.screenshot({path:'output/playwright/dec11-l14-5-before-390.png',fullPage:true,animations:'disabled'});
  await page.evaluate(()=>{const r=window.layoutQaRule;r.sheet.insertRule(r.text,r.index);delete window.layoutQaRule});
  const rows=[];
  for(const [width,height,large] of [[320,800,false],[375,812,false],[390,844,false],[430,932,false],[390,844,true],[844,390,false],[1280,900,false]]){
    await page.setViewportSize({width,height});
    await page.evaluate(large=>document.documentElement.style.fontSize=large?'24px':'',large);
    const row=await page.evaluate(()=>{
      const rect=id=>document.getElementById(id).getBoundingClientRect(),context=rect('qContext'),stem=document.querySelector('.question-stem').getBoundingClientRect(),actions=rect('qQuestionActions');
      return{width:innerWidth,contextWidth:context.width,contextHeight:context.height,stemWidth:stem.width,actionsAbove:actions.bottom<=context.top+1,overflow:document.documentElement.scrollWidth>innerWidth+1,controls:[...document.querySelectorAll('#qQuestionActions button')].map(e=>({label:e.getAttribute('aria-label'),width:e.getBoundingClientRect().width,height:e.getBoundingClientRect().height})),font:getComputedStyle(document.getElementById('qContext')).fontSize};
    });
    check(!row.overflow,`${width}: horizontal overflow`);
    check(row.controls.length===2,`${width}: speaker and bookmark`);
    check(row.controls.every(r=>r.width>=44&&r.height>=44),`${width}: tap targets`);
    if(width<=600){check(Math.abs(row.contextWidth-row.stemWidth)<2,`${width}: full-width passage`);check(row.actionsAbove,`${width}: controls above passage`)}
    rows.push({...row,large});
    if(width===390&&!large)await page.screenshot({path:'output/playwright/dec11-l14-5-after-390.png',fullPage:true,animations:'disabled'});
  }
  await page.setViewportSize({width:390,height:844});
  await page.evaluate(()=>document.documentElement.style.fontSize='');
  const bookmark=page.locator('#qQuestionActions .bookmark-toggle'),prior=await bookmark.getAttribute('aria-pressed');
  await bookmark.click();
  check(await bookmark.getAttribute('aria-pressed')!==prior,'bookmark toggled');
  await page.getByRole('button',{name:'Toon antwoorden',exact:true}).click();
  check(await page.locator('#qChoices button:visible').count()>=2,'answer reveal');
  await page.waitForTimeout(200);
  const wrong=await page.evaluate(()=>{const quiz=window.didacticQa.state.quiz,q=quiz.questions[quiz.index];return [...document.querySelectorAll('#qChoices button')].findIndex(e=>e.textContent.trim()!==String(q.correct))});
  await page.locator('#qChoices button').nth(wrong).click();
  check(await page.locator('#quizAvatarAssist').getAttribute('data-feedback')==='incorrect','incorrect feedback state');
  check((await page.locator('#qFeedback').textContent()).length>0,'visible feedback');
  await page.screenshot({path:'output/playwright/dec11-l14-5-feedback-390.png',fullPage:true,animations:'disabled'});
  await page.evaluate(()=>{const q=window.didacticQa;q.state.screen='module';q.state.thematic.step='lesson';q.renderMain();document.getElementById('thematicCheck').click()});
  await page.getByRole('button',{name:'Toon antwoorden',exact:true}).click();
  await page.waitForTimeout(200);
  const correct=await page.evaluate(()=>{const quiz=window.didacticQa.state.quiz,q=quiz.questions[quiz.index];return [...document.querySelectorAll('#qChoices button')].findIndex(e=>e.textContent.trim()===String(q.correct))});
  check(correct>=0,'correct option exists');
  await page.locator('#qChoices button').nth(correct).click();
  check(await page.locator('#quizAvatarAssist').getAttribute('data-feedback')==='correct','correct feedback state');
  return{baseline,viewports:rows};
}
