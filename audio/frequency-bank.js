(function(root){
 const norm=s=>String(s||'').normalize('NFKC').trim();
 const kana=s=>norm(s).replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96));
 const contextOnly=new Set(["は","へ","を","が","に","で","と","の","も","や","か","し","な","ね","よ","ぞ","ぜ","さ","わ","やら","から","まで","ので","のに","けど","けれど","って","つつ","ばかり","だけ","しか","ず","ぬ","ら","たち","さん","ちゃん","くん","ごろ","ころ","っぽい"]);
 const index=rows=>new Map(rows.map(row=>[norm(row.form),row]));
 function match(forms,reuse,form,reading,generated={}){
  const row=forms.get(norm(form));
  if(!row)return {status:'unknown'};
  if(row.readings.length!==1||!reading||kana(row.readings[0])!==kana(reading))return {status:'confirm-reading',id:row.id};
  if(contextOnly.has(row.form)||!row.clip||kana(reading).endsWith('っ'))return {status:'context-required',id:row.id};
  return {status:reuse[row.id]?'existing-v4':generated[row.id]?'generated-v4':'pending-v4',id:row.id,asset:reuse[row.id]||generated[row.id]||null};
 }
 let data;
 async function lookup(form,reading){
  data??=Promise.all(['top-10000.json','v4-reuse.json','v4-generated.json'].map(async file=>{
   const response=await fetch('./data/ja-frequency/'+file);
   if(!response.ok)throw Error('Woordenbank tijdelijk niet beschikbaar');
   return response.json();
  })).then(([rows,reuse,generated])=>[index(rows),reuse,generated]).catch(error=>{data=null;throw error});
  const [forms,reuse,generated]=await data;return match(forms,reuse,form,reading,generated);
 }
 const api={index,match,lookup};
 if(typeof module==='object')module.exports=api;else root.LanguageJourneyFrequency=api;
})(globalThis);
