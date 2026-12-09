const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const content=require('../language-journey-content/content.js');
const lexemes=require('../language-journey-content/lexemes.js');
function setup(){
  const html=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8'),start=html.indexOf('<script>')+8,end=html.indexOf('\nfunction blankDirectionStats',start);
  const state={currentLevel:1,introducedVocabIds:[],vocabFirstSeen:{},langStepProgress:{},advancedStepProgress:{},thematicCompleted:{},thematic:{level:11,lessonIndex:0,step:'list'}};
  const sandbox={state,window:{LanguageJourneyContent:content,LanguageJourneyLexemes:lexemes,LanguageJourneyLevelContract:require('../language-journey-content/level-contract.js'),LanguageJourneyPlatform:{preferences:()=>({courseId:'japanese'}),course:()=>({targetLanguage:'ja'}),content:()=>content},LanguageJourneyI18n:{},LanguageJourneyScenes:{},LanguageJourneyNavigation:{}},document:{getElementById:()=>null},console,setTimeout,clearTimeout,shuffle:items=>[...items],languageJourneyStorageKey:'taal-japanse-leerapp-v1'};
  sandbox.escapeHtml=value=>String(value??'');
  sandbox.courseLevelLabel=level=>'Level '+level;
  sandbox.courseLessonLabel=(level,lesson)=>'Les '+lesson;
  vm.runInNewContext(html.slice(start,end)+'\nglobalThis.api={dictionaryById,dictionarySearch,dictionaryLearnedForms,dictionaryFormsHtml,dictionaryUniqueLexemes,knowledgeWordIsKnown};})();',sandbox);
  return{state,...sandbox.api};
}
test('only explicit identity aliases group; homographs and independent words survive',()=>{
  assert.equal(lexemes.canonicalId('vocab-よんでください'),'vocab-よみます');
  for(const id of ['vocab-した','vocab-きって','vocab-たべます','vocab-おねがいします'])assert.equal(lexemes.canonicalId(id),id);
  assert.equal(lexemes.aliases().size,3);
  for(const [id,parent]of lexemes.aliases())assert.equal(lexemes.canonicalId(lexemes.canonicalId(id)),parent);
});
test('form introduction persists in existing IDs without unlocking untaught forms or changing saves',()=>{
  const a=setup(),word=a.dictionaryById['vocab-よみます'];
  a.state.introducedVocabIds.push(word.id);
  assert.equal(a.dictionaryLearnedForms(word).length,0);
  a.state.introducedVocabIds.push('vocab-よんでください');
  const before=JSON.stringify(a.state);
  assert.equal(a.dictionaryLearnedForms(word).length,1);
  const hits=a.dictionarySearch('よんでください');
  assert.ok(hits.some(item=>item.id===word.id));
  assert.ok(!hits.some(item=>item.id==='vocab-よんでください'));
  assert.match(a.dictionaryFormsHtml(word),/Verzoek/);
  assert.equal(a.dictionaryUniqueLexemes([word,a.dictionaryById['vocab-よんでください']]).length,1);
  assert.equal(JSON.stringify(a.state),before);
});
test('earlier past-tense source unlocks its lexeme without pretending future form is treated',()=>{
  const a=setup();a.state.introducedVocabIds.push('vocab-つきました');
  assert.ok(a.knowledgeWordIsKnown(a.dictionaryById['vocab-つきます']));
  assert.equal(a.dictionaryLearnedForms(a.dictionaryById['vocab-つきます'])[0].sourceWordId,'vocab-つきました');
  assert.equal(a.dictionaryLearnedForms(a.dictionaryById['vocab-たべます']).length,0);
});
