const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const {create}=require('../passport-backup.js');

test('bookmark captures the issued variant, toggles without credit, and survives JSON backup',async()=>{
  const html=fs.readFileSync('index.html','utf8');
  const source=html.slice(html.indexOf('function bookmarkSnapshot()'),html.indexOf('function bookmarkTextHtml('));
  const q={id:'departure',version:2,context:'10:15 東京',prompt:'Welke trein?',choices:['A','B'],correct:'B'};
  const elements={qHint:{textContent:'Kies'},qContext:{textContent:q.context},qPrompt:{textContent:q.prompt},qChoices:{querySelectorAll:()=>[{textContent:'B'},{textContent:'A'}]}};
  const state={quiz:{title:'Examen',questions:[q],index:0},bookmarks:[],flashcardProgress:{cards:{}},guidelineEvidence:{}};
  const document={createElement:()=>({setAttribute(key,value){this[key]=value}})};
  const env={state,document,currentQ:()=>q,$:id=>elements[id],scheduleSave:()=>{},thematicCourses:{},thematicReadingById:{}};
  vm.runInNewContext(source+';globalThis.api={bookmarkSnapshot,bookmarkButton,bookmarkKey}',env);
  const item=env.api.bookmarkSnapshot(),button=env.api.bookmarkButton(item);
  const untouched=JSON.stringify([state.flashcardProgress,state.guidelineEvidence]);
  button.onclick();assert.equal(state.bookmarks.length,1);assert.equal(button['aria-pressed'],'true');
  assert.deepEqual(Array.from(item.choices),['B','A']);assert.equal(item.question.context,'10:15 東京');
  assert.equal(env.api.bookmarkKey({...item,choices:['A','B'],question:{...item.question,revealed:true,answerUnlockAt:99}}),item.key);
  q.context='11:30 大阪';assert.equal(item.question.context,'10:15 東京');
  const saved=new Map();const adapter={courseId:'ja',storageKey:'progress',storage:{getItem:key=>saved.get(key)??null,setItem:(key,value)=>saved.set(key,value)},lock:fn=>fn(),isCurrent:()=>true,snapshot:()=>({version:9,state,ranks:{}}),committed:()=>{}};
  const backup=create(adapter),file=await backup.export(),preview=backup.preview(file);await backup.restore(preview,{confirmed:true});
  assert.equal(JSON.parse(saved.get('progress')).state.bookmarks[0].question.context,'10:15 東京');
  button.onclick();assert.equal(state.bookmarks.length,0);button.onclick();assert.equal(state.bookmarks.length,1);
  assert.equal(JSON.stringify([state.flashcardProgress,state.guidelineEvidence]),untouched);
});

test('thematic source bookmarks retain the displayed board and its supplied Dutch context',()=>{
  const html=fs.readFileSync('index.html','utf8');
  const source=html.slice(html.indexOf('function bookmarkKey('),html.indexOf('function bookmarkTextHtml('));
  const state={thematic:{step:'questions'},bookmarks:[]};let control;
  const document={createElement:()=>({children:[],appendChild(child){this.children.push(child)},setAttribute(key,value){this[key]=value}})};
  const env={state,document,scheduleSave:()=>{},courseLevelLabel:n=>`Level ${n}`,thematicLessonTitle:l=>l.title};
  vm.runInNewContext(source+';globalThis.bind=bindThematicBookmark',env);
  const speaker={id:'speaker'},host={querySelector:()=>({querySelector:()=>speaker,prepend:actions=>{assert.equal(actions.className,'question-actions');assert.equal(actions.children[0],speaker);control=actions.children[1]}})},q={id:'board-1',prompt:'Welk perron?',choices:['3','5'],answer:'3'},reading={id:'reading-board',text:'ホテルいき\nばん：3',translation:'Richting hotel. Perron 3.'};
  env.bind(host,q,{level:13,id:'l13-1',title:'Vertrek'},{part:'B',grammarHint:'Lees het nummer.'},reading);
  control.onclick();q.choices[0]='9';reading.text='changed';
  const saved=state.bookmarks[0];assert.equal(saved.context,'ホテルいき\nばん：3');assert.deepEqual(Array.from(saved.choices),['3','5']);assert.equal(saved.translation,'Richting hotel. Perron 3.');assert.equal(saved.grammar,'Lees het nummer.');
});
