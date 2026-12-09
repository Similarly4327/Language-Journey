const test=require('node:test'),assert=require('node:assert/strict');
const m=require('../language-journey-content/jlpt-milestones.js');
const id='vocab-cat',other='vocab-cat-alias',content={vocabById:{[id]:{id},[other]:{id:other}}};
const event=(n,extra={})=>({attemptId:'a'+n,sourceId:'recall:test',at:1800000000000+n*86400000,kind:'word-review',submitted:true,valid:true,correct:true,assisted:false,dueReview:true,dueCycleId:'due:'+n,localDay:'2026-12-'+String(n).padStart(2,'0'),knownWordIds:[id],targetWordIds:[id],...extra});
const add=(s,n,extra,opts)=>m.record(s,event(n,extra),content,opts);
test('master scores use exact gains and first mastery grants one buffer',()=>{
 const s=m.empty();add(s,1);add(s,2,{assisted:true});assert.equal(m.fraction(s.lexemes[id]),.22);
 add(s,3,{correct:false});assert.equal(m.fraction(s.lexemes[id]),.22);
 for(let n=4;n<7;n++)add(s,n);assert.equal(m.fraction(s.lexemes[id]),.82);assert.equal(m.select(s).wordProgress.full,0);
 add(s,7);assert.equal(m.fraction(s.lexemes[id]),1.1);assert.equal(m.select(s).wordProgress.full,1);assert.equal(s.attempts.a7.creditedUnits,60);
 add(s,8,{correct:false});assert.equal(m.fraction(s.lexemes[id]),1.06);
});
test('all four requested spaced review combinations yield their exact scores',()=>{
 for(const [assisted,independent,expected] of [[0,5,1.1],[50,0,1.1],[20,3,1.1],[10,3,.8]]){
  const store=m.empty();
  for(let n=1;n<=assisted+independent;n++)assert.equal(add(store,n,{assisted:n<=assisted}),true);
  assert.equal(m.fraction(store.lexemes[id]),expected);
  assert.equal(m.select(store).wordProgress.full,expected>=1?1:0);
 }
});
test('review due cycle and local day guards survive reload, directions, duplicate aliases and failures',()=>{
 let s=m.empty();const aliases=new Map([[other,id]]);add(s,1,{}, {wordAliases:aliases});
 add(s,2,{localDay:'2026-12-01'});add(s,3,{dueCycleId:'due:1'});assert.equal(m.fraction(s.lexemes[id]),.2);
 s=m.normalize(JSON.parse(JSON.stringify(s)),{wordAliases:aliases});assert.equal(add(s,1),false);
 add(s,4,{knownWordIds:[other],targetWordIds:[other],dueCycleId:'due:1'}, {wordAliases:aliases});assert.equal(m.fraction(s.lexemes[id]),.2);
 add(s,5,{correct:false});add(s,6,{dueCycleId:'due:5'});assert.equal(m.fraction(s.lexemes[id]),.2);
 assert.equal(Object.keys(s.lexemes).length,1);
});
test('only due submitted known targets earn, and introductions never earn',()=>{
 const s=m.empty();for(const extra of [{dueReview:false},{submitted:false},{valid:false},{knownWordIds:[]},{dueCycleId:null},{localDay:''}])assert.equal(add(s,1,extra),false);
 assert.equal(m.select(s,{introducedWordIds:[id]}).words,0);assert.deepEqual(s.attempts,{});
});
test('v1/v2 history and explicit old thirds peak are protected exactly without fictitious attempts',()=>{
 const old={version:2,scale:'LJ-JLPT-v2',lexemes:{[id]:{streak:1,creditUnits:1}},kanji:{},attempts:{old:{correct:true}}};
 const s=m.normalize(old,{legacyPracticeScores:{version:1,words:{[id]:{units:0,peakUnits:2}},kanji:{}}});
 assert.equal(s.lexemes[id].scoreUnits,200);assert.equal(m.select(s).words,2/3);assert.deepEqual(s.attempts,old.attempts);
 assert.deepEqual(m.normalize(s),s);add(s,1,{assisted:true});assert.equal(s.lexemes[id].scoreUnits,206);
 assert.equal(m.normalize({version:1,lexemes:{[id]:{streak:1}},attempts:{}}).lexemes[id].scoreUnits,100);
 assert.equal(m.normalize(old).lexemes[id].scoreUnits,60);
});
test('alias migration uses maximum and unions guards while selectors stay pure and future stores read only',()=>{
 const s=m.empty();add(s,1);s.lexemes[other]={scoreUnits:200,creditedDays:['2026-12-02'],creditedCycles:['due:2']};
 const before=JSON.stringify(s),aliases=new Map([[other,id]]),merged=m.normalize(s,{wordAliases:aliases});
 assert.equal(merged.lexemes[id].scoreUnits,200);assert.deepEqual(merged.lexemes[id].creditedCycles,['due:1','due:2']);assert.equal(m.select(s,{wordAliases:aliases}).words,2/3);assert.equal(JSON.stringify(s),before);
 const future={version:8,scale:'future',whatever:{x:1}};assert.deepEqual(m.normalize(future),future);assert.equal(add(future,1),false);assert.equal(m.select(future).available,false);
});
test('anchors retain exact independent 70/30 caps',()=>{assert.equal(m.percentage(1000,0,m.contract.anchors.N5),70);assert.equal(m.percentage(0,100,m.contract.anchors.N5),30);assert.equal(m.percentage(1000,100,m.contract.anchors.N5),100)});

test('buffer counts down through 1.10, 1.06, 1.02 and .98; a second crossing never regrants it',()=>{
 let s=m.empty();for(let n=1;n<=5;n++)add(s,n);
 const firstMasteredAt=s.lexemes[id].masteredAt;
 assert.equal(m.fraction(s.lexemes[id]),1.1);assert.equal(m.select(s).words,1);
 for(const [n,score,coverage]of [[6,1.06,1],[7,1.02,1],[8,.98,.98]]){
  add(s,n,{correct:false});assert.equal(m.fraction(s.lexemes[id]),score);assert.equal(m.select(s).words,coverage);
 }
 assert.deepEqual(m.select(s).wordIds,[]);assert.equal(s.lexemes[id].everMastered,true);
 s=m.normalize(JSON.parse(JSON.stringify(s)));add(s,9,{assisted:true});
 assert.equal(m.fraction(s.lexemes[id]),1);assert.equal(m.select(s).words,1);assert.equal(s.lexemes[id].masteredAt,firstMasteredAt);
 add(s,10,{assisted:true});assert.equal(m.fraction(s.lexemes[id]),1.02);
});

test('at-cap and incorrect first reviews consume both day and cycle for all aliases',()=>{
 const aliases=new Map([[other,id]]),opts={wordAliases:aliases};let s=m.empty();for(let n=1;n<=5;n++)add(s,n,{},opts);
 add(s,6,{},opts);assert.equal(s.attempts.a6.creditedUnits,0);
 add(s,7,{correct:false,localDay:'2026-12-06',knownWordIds:[other],targetWordIds:[other]},opts);
 assert.equal(m.fraction(s.lexemes[id]),1.1);assert.equal(s.attempts.a7.creditedUnits,0);
 s=m.normalize(JSON.parse(JSON.stringify(s)),opts);
 add(s,8,{correct:false,dueCycleId:'due:6'},opts);assert.equal(m.fraction(s.lexemes[id]),1.1);
 add(s,9,{correct:false},opts);assert.equal(m.fraction(s.lexemes[id]),1.06);
 add(s,10,{localDay:'2026-12-09',knownWordIds:[other],targetWordIds:[other]},opts);assert.equal(m.fraction(s.lexemes[id]),1.06);
 add(s,11,{dueCycleId:'due:9'},opts);assert.equal(m.fraction(s.lexemes[id]),1.06);
});

test('legacy complete rows receive one buffer while exact partial scores and old attempt values survive',()=>{
 const old={version:3,scale:'LJ-JLPT-v3',lexemes:{[id]:{scoreUnits:21},[other]:{scoreUnits:60,everMastered:true}},kanji:{},attempts:{old:{creditedUnits:3,at:123}}};
 const before=JSON.stringify(old),s=m.normalize(old);
 assert.equal(m.fraction(s.lexemes[id]),.35);assert.equal(m.fraction(s.lexemes[other]),1.1);
 assert.equal(s.attempts.old.creditedUnits,3);assert.equal(JSON.stringify(old),before);
 add(s,1,{assisted:true});assert.equal(m.fraction(s.lexemes[id]),.37);assert.equal(s.lexemes[id].scoreUnits,111);
 assert.deepEqual(m.normalize(s),s);
});
