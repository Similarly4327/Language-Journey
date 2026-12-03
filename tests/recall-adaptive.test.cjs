const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const html=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
function fixture({reviews=3,interval=7,active=true,count=40,weak=false}={}){
 const now=100000000,cards={},pool=[];
 for(let i=0;i<count;i++){
  const word={id:`word:${i}`},kanji={id:`kanji:${i}`,sourceWordId:word.id,orthographyCard:true};pool.push(word,kanji);
  if(reviews)cards[`${word.id}::jp-nl`]={repetitions:reviews,intervalDays:interval,lastGrade:weak?'again':'knew',lastReviewedAt:now-1000,dueAt:now};
  if(active)cards[`${kanji.id}::jp-nl`]={repetitions:1,intervalDays:1,lastGrade:'knew',lastReviewedAt:now-1000,dueAt:now};
 }
 const context={state:{flashcardProgress:{cards}},RECALL_DIRECTIONS:['jp-nl','nl-jp'],RECALL_SESSION_LIMIT:40,RECALL_NEW_LIMIT:20,flashcardRecord:(id,d)=>cards[`${id}::${d}`]||null,flashcardHasReviewHistory:id=>!!cards[`${id}::jp-nl`],recallCardById:id=>pool.find(card=>card.id===id),flashcardEligibleCards:()=>pool,recallCards:d=>d==='jp-nl'?pool:[],flashcardDue:(r,t)=>r.dueAt<=t,level11RecallBonusIds:()=>new Set()};
 const helpers=html.slice(html.indexOf('const RECALL_KANJI_SHARES='),html.indexOf('function level11RecallBonusIds('));
 const planner=html.slice(html.indexOf('function getRecallSession('),html.indexOf('function startRecallSession('));
 vm.runInNewContext(helpers+'\n'+planner+'\nglobalThis.app={getRecallSession,recallWordReviewStatus};',context);
 return{...context.app,cards,pool,now};
}
test('new writing requires three proven successful word reviews, never ranks or render counts',()=>{
 for(const reviews of [0,1,2]){const app=fixture({reviews,active:false,count:5}),before=JSON.stringify(app.cards);for(let n=0;n<3;n++)assert.ok(app.getRecallSession(app.now).queue.every(item=>item.cardId.startsWith('word:')));assert.equal(JSON.stringify(app.cards),before)}
 const app=fixture({reviews:3,active:false,count:5});assert.ok(app.getRecallSession(app.now).queue.some(item=>item.cardId.startsWith('kanji:')));
 app.cards['word:0::jp-nl'].lastReviewedAt=0;assert.equal(app.recallWordReviewStatus('word:0').repetitions,0);
});
test('deterministic due mixes realize 80/20, 75/25, 50/50 and stable 40/60 targets',()=>{
 for(const [reviews,interval,kanji] of [[3,3,8],[4,7,10],[5,7,20],[6,14,24]]){
  const app=fixture({reviews,interval}),before=JSON.stringify(app.cards),result=app.getRecallSession(app.now);
  assert.equal(result.queue.length,40);assert.equal(result.queue.filter(item=>item.cardId.startsWith('kanji:')).length,kanji);
  assert.equal(JSON.stringify(app.cards),before);assert.equal(JSON.stringify(result),JSON.stringify(app.getRecallSession(app.now)));
 }
});
test('weak word knowledge regains priority while active due writing survives',()=>{
 const app=fixture({reviews:6,interval:30,weak:true}),result=app.getRecallSession(app.now);
 assert.equal(result.queue.filter(item=>item.cardId.startsWith('kanji:')).length,8);
 assert.ok(result.queue[0].cardId.startsWith('word:'));
 const small=app.getRecallSession(app.now,{limit:5});assert.equal(small.queue.length,5);assert.equal(small.queue.filter(item=>item.cardId.startsWith('kanji:')).length,1);
});
test('scarce writing falls back to words; future cards stay future and bounds hold',()=>{
 const app=fixture({reviews:6,interval:30});for(let i=1;i<40;i++)app.cards[`kanji:${i}::jp-nl`].dueAt=app.now+50000;
 const result=app.getRecallSession(app.now);assert.equal(result.queue.length,40);assert.equal(result.queue.filter(item=>item.cardId.startsWith('kanji:')).length,1);assert.equal(result.nextSuggestedSessionAt,app.now+50000);
 assert.equal(app.getRecallSession(app.now,{limit:0}).queue.length,0);
 for(const item of result.queue)assert.ok(app.cards[`${item.cardId}::${item.direction}`].dueAt<=app.now);
});

test('one proven spelling is not hidden by many unreviewed words in each bounded new batch',()=>{
 const app=fixture({reviews:0,active:false,count:40});
 app.cards['word:39::jp-nl']={repetitions:3,intervalDays:7,lastGrade:'knew',lastReviewedAt:app.now-1000,dueAt:app.now+50000};
 const queue=app.getRecallSession(app.now).queue;
 assert.equal(queue.length,20);assert.ok(queue.some(item=>item.cardId==='kanji:39'));
 assert.ok(!queue.some(item=>item.cardId==='kanji:0'));
});
