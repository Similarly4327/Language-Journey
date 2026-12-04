const fs=require('node:fs'), crypto=require('node:crypto');
const content=require('../language-journey-content/content'), bank=require('../data/ja-frequency/top-10000.json'), manifest=require('../assets/audio/ja/manifest');
const norm=s=>String(s||'').normalize('NFKC').trim();
const kana=s=>norm(s).replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96));
const key=(f,r)=>norm(f)+'\0'+kana(r);
const contextOnly=new Set(["は","へ","を","が","に","で","と","の","も","や","か","し","な","ね","よ","ぞ","ぜ","さ","わ","やら","から","まで","ので","のに","けど","けれど","って","つつ","ばかり","だけ","しか","ず","ぬ","ら","たち","さん","ちゃん","くん","ごろ","ころ","っぽい"]);
function inventory(){
 const exact=new Map(), wanted=new Set(), allowed=new Map();
 for(const word of content.vocabCatalog){
  const asset=manifest.assets.find(a=>a.entryId===word.id&&a.voiceRole==='A'&&a.modelId==='eleven_v4'&&a.reviewed&&kana(a.audioTextKana)===kana(word.kana)&&fs.existsSync(a.path));
  if(!asset)continue;
  for(const form of new Set([word.jp,word.kanji].filter(Boolean))){
   const k=key(form,word.kana), items=exact.get(k)||[];
   items.push(asset);exact.set(k,items);
  }
 }
 const jobs=[],reuse={},open=[], report={forms:bank.length,readingCandidates:0,withoutReading:0,ambiguous:0,contextRequired:0,reuse:0,jobs:0,characters:0};
 for(const row of bank){
  report.readingCandidates+=row.readings.length;
  if(!row.readings.length){report.withoutReading++;open.push({...row,reason:'no-reading'});continue}
  if(row.readings.length!==1){report.ambiguous++;open.push({...row,reason:'reading-context-needed'});continue}
  const [reading]=row.readings, text=kana(reading);
  if(contextOnly.has(row.form)||!row.clip||text.endsWith('っ')){report.contextRequired++;open.push({...row,reason:'standalone-context-needed'});continue}
  const k=key(row.form,reading), hits=exact.get(k);
  if(hits?.length===1){reuse[row.id]={id:hits[0].entryId,path:hits[0].path};report.reuse++;continue}
  if(hits?.length>1){report.contextRequired++;open.push({...row,reason:'multiple-course-matches'});continue}
  const clip='v4-'+crypto.createHash('sha256').update(k).digest('hex').slice(0,24);
  if(wanted.has(clip))throw Error('Duplicate v4 ID');
  wanted.add(clip);jobs.push({id:row.id,clip,form:row.form,kana:text});report.characters+=[...text].length;
 }
 report.jobs=jobs.length;
 return {report,jobs,reuse,open};
}
if(require.main===module){const data=inventory();if(process.argv.includes('--write'))fs.writeFileSync('data/ja-frequency/v4-reuse.json',JSON.stringify(data.reuse)+'\n');console.log(JSON.stringify(data.report))}
module.exports={inventory};
