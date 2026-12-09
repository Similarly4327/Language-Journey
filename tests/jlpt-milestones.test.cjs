const test=require('node:test'),assert=require('node:assert/strict');
const milestones=require('../language-journey-content/jlpt-milestones.js');
const content=require('../language-journey-content/content.js');
const plain=value=>JSON.parse(JSON.stringify(value));
const now=Date.parse('2026-12-07T12:00:00Z'),id='vocab-ねこ';
const review=(attemptId,extra={})=>({attemptId,sourceId:'recall:test',at:now,kind:'word-review',submitted:true,valid:true,correct:true,assisted:false,dueReview:true,dueCycleId:'due:'+attemptId,localDay:'2026-12-07',targetWordIds:[id],knownWordIds:[id],...extra});
function kanjiReview(attemptId,extra={}){return review(attemptId,{kind:'contextual-kanji-review',targetWordIds:['vocab-でんしゃ'],knownWordIds:['vocab-でんしゃ'],introducedKanjiWordIds:['vocab-でんしゃ'],recognition:true,readingRevealed:false,audioAssisted:false,kanjiTargets:[{character:'電',wordId:'vocab-でんしゃ',form:'電車',reading:'でんしゃ',context:'電車 で いきます。'}],...extra})}
test('v4 canonical scale retains all anchors, exact weights and independent domain caps',()=>{
 assert.equal(milestones.contract.version,'LJ-JLPT-v4');assert.equal(milestones.contract.scoreDenominator,300);
 assert.deepEqual(milestones.contract.anchors,{N5:{vocabulary:1000,kanji:100},N4:{vocabulary:2000,kanji:300},N3:{vocabulary:4000,kanji:650},N2:{vocabulary:7000,kanji:1000},N1:{vocabulary:11000,kanji:2000}});
 const s=milestones.empty();for(let n=0;n<1000;n++)s.lexemes['vocab-fixture-'+n]={scoreUnits:300};for(let n=0;n<100;n++)s.kanji[String.fromCodePoint(0x4e00+n)]={scoreUnits:300};
 assert.equal(milestones.select(s).tiers[0].masteryPercent,100);assert.equal(milestones.select(s).tiers[1].masteryPercent,100*(.7*.5+.3/3));
 assert.equal(milestones.percentage(1,1,milestones.contract.anchors.N5),.37);
});
test('kanji recognition is separate evidence and shared characters gain only once per day and cycle',()=>{
 const s=milestones.empty();for(let n=1;n<=5;n++)assert.equal(milestones.record(s,kanjiReview('a'+n,{localDay:'2026-12-'+String(n).padStart(2,'0')}),content),true);
 assert.equal(milestones.select(s).kanji,1);assert.equal(milestones.select(s).words,0);
 const target=kanjiReview('two').kanjiTargets[0];milestones.record(s,kanjiReview('two',{kanjiTargets:[target,target,{...target,character:'車'}]}),content);
 assert.equal(milestones.select(s).kanji,1.2);assert.deepEqual(s.attempts.a1.kanjiTargets,[{character:'電',wordId:'vocab-でんしゃ',reading:'でんしゃ',form:'電車'}]);
 milestones.record(s,kanjiReview('failure',{correct:false}),content);assert.equal(milestones.fraction(s.kanji['電']),1.1);
});
test('exposure and actual reading/audio leakage do not produce contextual recognition credit',()=>{
 for(const extra of [{recognition:false},{readingRevealed:true},{audioAssisted:true},{introducedKanjiWordIds:[]},{dueReview:false},{kanjiTargets:[{character:'私',wordId:'vocab-でんしゃ',form:'電車',reading:'でんしゃ',context:'電車'}]},{kanjiTargets:[{character:'電',wordId:'vocab-でんしゃ',form:'電車',reading:'でんしゃ',context:'でんしゃ'}]}]){
  const s=milestones.empty();assert.equal(milestones.record(s,kanjiReview('a',extra),content),false);assert.equal(milestones.select(s).kanji,0);
 }
 const s=milestones.empty();assert.equal(milestones.record(s,kanjiReview('assisted',{assisted:true}),content),true);assert.equal(milestones.select(s).kanji,.02);
});
test('migration preserves historical review payloads without manufacturing attempt timestamps or introduction events',()=>{
 const legacy={version:1,scale:'LJ-JLPT-v1',lexemes:{[id]:{streak:2,everMastered:false,lastEventId:'old-2'},'vocab-old-full':{streak:0,everMastered:true,masteredAt:now}},kanji:{'電':{streak:1}},attempts:{'old-event':{correct:true}}};
 const before=plain(legacy),s=milestones.normalize(legacy);assert.deepEqual(legacy,before);assert.equal(s.version,4);assert.equal(s.lexemes[id].scoreUnits,200);assert.equal(s.lexemes[id].masteredAt,null);assert.equal(s.lexemes['vocab-old-full'].scoreUnits,330);assert.equal(s.kanji['電'].scoreUnits,100);assert.deepEqual(s.attempts,legacy.attempts);assert.deepEqual(milestones.normalize(s),s);
 assert.equal(milestones.select(milestones.empty(),{introducedWordIds:[id]}).words,0);
 const future={version:10,scale:'future',lexemes:{[id]:{everMastered:true}},untouched:'yes'};assert.deepEqual(milestones.normalize(future),future);assert.equal(milestones.select(future).available,false);assert.equal(milestones.record(future,review('a'),content),false);
});
