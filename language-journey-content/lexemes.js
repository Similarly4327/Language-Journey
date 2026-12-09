(function(root){
  'use strict';
  // Explicit curriculum identities, never suffix/reading-based guesses. Historical IDs remain valid.
  const forms=[
    {id:'form-yomu-request',parentLexemeId:'vocab-よみます',sourceWordId:'vocab-よんでください',lemma:'よむ',conjugationClass:'godan-mu',label:'Verzoek · te-vorm + ください',grammarFeatureIds:['grammar-l11-home-1'],meaning:'Lees alstublieft; een verzoek om iets te lezen.'},
    {id:'form-kiku-request',parentLexemeId:'vocab-ききます',sourceWordId:'vocab-きいてください',lemma:'きく',conjugationClass:'godan-ku',label:'Verzoek · te-vorm + ください',grammarFeatureIds:['grammar-l11-home-1'],meaning:'Luister alstublieft; een verzoek om te luisteren.'},
    {id:'form-tsuku-past',parentLexemeId:'vocab-つきます',sourceWordId:'vocab-つきました',lemma:'つく',conjugationClass:'godan-ku',label:'Beleefde verleden tijd',grammarFeatureIds:[],meaning:'Aangekomen; de aankomst heeft al plaatsgevonden.'}
  ];
  const examples={
    'form-yomu-request':{japanese:'ぶん を よんでください。',translation:'Lees de zin.',wordIds:['vocab-ぶん']},
    'form-kiku-request':{japanese:'おんせい を きいてください。',translation:'Luister naar de audio.',wordIds:['vocab-おんせい']},
    'form-tsuku-past':{japanese:'にほん に つきました。',translation:'Ik ben in Japan aangekomen.',wordIds:['vocab-country-japan']}
  };
  forms.forEach(form=>{form.examples=[examples[form.id]]});
  function aliases(){return new Map(forms.map(form=>[form.sourceWordId,form.parentLexemeId]))}
  function canonicalId(id){return aliases().get(id)||id}
  function members(id){const parent=canonicalId(id);return[parent,...forms.filter(form=>form.parentLexemeId===parent).map(form=>form.sourceWordId)]}
  function unique(items){return[...new Map(items.map(item=>[canonicalId(item.id),item])).values()]}
  const api={version:1,forms,aliases,canonicalId,members,unique};
  if(typeof module==='object'&&module.exports)module.exports=api;
  if(root)root.LanguageJourneyLexemes=api;
})(typeof window==='object'?window:globalThis);
