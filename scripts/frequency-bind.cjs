const fs=require('node:fs'), path=require('node:path');
const {inventory}=require('./frequency-plan.cjs');
const folder=process.argv[2];
if(!folder)throw Error('Specify the local staging folder');
const costs=new Map(fs.readFileSync(path.join(folder,'costs.jsonl'),'utf8').trim().split('\n').map(line=>{const row=JSON.parse(line);return [row.clip,row.charge]}));
const output=JSON.parse(fs.readFileSync('data/ja-frequency/v4-generated.json','utf8'));
const dir='assets/audio/ja/frequency';
fs.mkdirSync(dir,{recursive:true});
for(const job of inventory().jobs){
 if(!costs.has(job.clip))continue;
 const from=path.join(folder,job.clip+'.mp3'), to=dir+'/'+job.clip+'.mp3';
 const bytes=fs.readFileSync(from);
 if(bytes.length<500)throw Error('Invalid staged asset '+job.clip);
 if(fs.existsSync(to)){if(!fs.readFileSync(to).equals(bytes))throw Error('Destination collision '+to)}
 else fs.copyFileSync(from,to,fs.constants.COPYFILE_EXCL);
 output[job.id]={id:job.clip,path:to};
}
const target='data/ja-frequency/v4-generated.json';
fs.writeFileSync(target+'.tmp',JSON.stringify(output)+'\n');fs.renameSync(target+'.tmp',target);
console.log(JSON.stringify({generated:costs.size,totalLocalFiles:Object.keys(output).length,credits:[...costs.values()].reduce((a,b)=>a+b,0)}));
