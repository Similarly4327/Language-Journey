/* LJ-JLPT-v4: current mastery and historical milestones from due Recall. */
(function(root){
  'use strict';
  // Multiples of three are exact hundredths. The extra precision preserves old thirds.
  const threshold=300,bufferCap=330,independentUnits=60,assistedUnits=6,penaltyUnits=12;
  const contract=Object.freeze({schemaVersion:4,version:'LJ-JLPT-v4',scoreDenominator:threshold,independentGain:.20,assistedGain:.02,
    anchors:{N5:{vocabulary:1000,kanji:100},N4:{vocabulary:2000,kanji:300},N3:{vocabulary:4000,kanji:650},N2:{vocabulary:7000,kanji:1000},N1:{vocabulary:11000,kanji:2000}},
    weights:{vocabulary:.7,kanji:.3}});
  const safeId=value=>typeof value==='string'&&value.length>0&&value.length<=200&&!['__proto__','prototype','constructor'].includes(value);
  const wordId=value=>safeId(value)&&value.startsWith('vocab-');
  const personalWordId=value=>safeId(value)&&/^passport-[1-9]\d*$/.test(value);
  const character=value=>typeof value==='string'&&[...value].length===1&&/\p{Script=Han}/u.test(value);
  const time=value=>Number.isFinite(value)&&value>0;
  const clone=value=>JSON.parse(JSON.stringify(value));
  const clamp=value=>Math.min(bufferCap,Math.max(0,Math.round(Number(value)||0)));
  const alias=(id,aliases)=>aliases instanceof Map?(aliases.get(id)||id):(aliases?.[id]||id);
  function fraction(row){return clamp(row?.scoreUnits)/threshold}
  function empty(){return{version:4,scale:contract.version,attemptSequence:0,lexemes:{},kanji:{},attempts:{},migration:{from:'no-inferred-milestones',legacyEvidencePreserved:true,introductionCreditExcluded:true}}}
  function supported(store){return store?.version===4&&store.scale===contract.version}
  function mergeRows(first,second){
    if(!first||!second)return first||second;
    const best=fraction(first)>=fraction(second)?first:second;
    const dates=[first.masteredAt,second.masteredAt].filter(time);
    return {...best,everMastered:!!(first.everMastered||second.everMastered),bufferInitialised:!!(first.bufferInitialised||second.bufferInitialised),
      masteredAt:dates.length?Math.min(...dates):null,
      creditedDays:[...new Set([...(first.creditedDays||[]),...(second.creditedDays||[])])],
      creditedCycles:[...new Set([...(first.creditedCycles||[]),...(second.creditedCycles||[])])]};
  }
  function normalize(saved,{legacyPracticeScores,wordAliases=new Map()}={}){
    if(saved?.version>4)return clone(saved);
    const out=empty();
    if(saved&&typeof saved==='object'){
      out.attemptSequence=Math.max(0,Math.floor(Number(saved.attemptSequence)||0));
      for(const [kind,valid] of [['lexemes',id=>wordId(id)||personalWordId(id)],['kanji',character]])for(const [rawId,old] of Object.entries(saved[kind]||{})){
        if(!valid(rawId)||!old||typeof old!=='object')continue;
        const id=kind==='lexemes'?alias(rawId,wordAliases):rawId;
        if(!valid(id))continue;
        const row=clone(old),streak=Math.max(0,Number(row.streak)||0);
        const oldUnits=Math.max(streak,Number(row.creditUnits)||0);
        const amount=saved.version===4?row.scoreUnits:saved.version===3?Number(row.scoreUnits)*5:saved.version===2?oldUnits*60:oldUnits*100;
        const wasMastered=row.everMastered===true||amount>=threshold;
        row.scoreUnits=clamp(saved.version!==4&&wasMastered?bufferCap:amount);
        row.everMastered=wasMastered;
        row.bufferInitialised=row.bufferInitialised===true||wasMastered;
        if(saved.version===3&&Number.isInteger(row.protectedLegacyUnits))row.protectedLegacyUnits*=5;
        row.masteredAt=time(row.masteredAt)?row.masteredAt:null;
        row.creditedDays=Array.isArray(row.creditedDays)?[...new Set(row.creditedDays.filter(day=>typeof day==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(day)))]:[];
        row.creditedCycles=Array.isArray(row.creditedCycles)?[...new Set(row.creditedCycles.filter(safeId))]:[];
        out[kind][id]=mergeRows(out[kind][id],row);
      }
      for(const [id,event] of Object.entries(saved.attempts||{}))if(safeId(id)&&event&&typeof event==='object')out.attempts[id]=clone(event);
      out.migration={...(saved.migration&&typeof saved.migration==='object'?clone(saved.migration):{}),from:saved.version===4?(saved.migration?.from||contract.version):`LJ-JLPT-v${saved.version||'legacy'}`,legacyEvidencePreserved:true,introductionCreditExcluded:true};
    }
    // Only explicit persisted historical peaks are protected; no attempts or timestamps are invented.
    if((!saved||saved.version<3)&&legacyPracticeScores?.version===1)for(const [source,kind,valid] of [['words','lexemes',id=>wordId(id)||personalWordId(id)],['kanji','kanji',character]])for(const [rawId,old] of Object.entries(legacyPracticeScores[source]||{})){
      const id=kind==='lexemes'?alias(rawId,wordAliases):rawId;
      if(!valid(id)||!old||!Number.isInteger(old.peakUnits)||old.peakUnits<0||old.peakUnits>3)continue;
      const row=out[kind][id]||(out[kind][id]={streak:0,masteredAt:null,creditedDays:[],creditedCycles:[]});
      row.scoreUnits=Math.max(row.scoreUnits||0,old.peakUnits===3?bufferCap:old.peakUnits*100);
      row.everMastered=row.everMastered===true||row.scoreUnits>=threshold;
      row.bufferInitialised=row.everMastered;
      row.protectedLegacyUnits=Math.max(row.protectedLegacyUnits||0,old.peakUnits*100);
    }
    return out;
  }
  function allocateAttempt(store){
    if(!supported(store))return null;
    store.attemptSequence++;
    return `review:${store.attemptSequence}:${Date.now().toString(36)}:${Math.random().toString(36).slice(2,12)}`;
  }
  function advance(rows,id,event){
    const row=rows[id]||(rows[id]={streak:0,scoreUnits:0,everMastered:false,bufferInitialised:false,masteredAt:null,lastEventId:null,creditedDays:[],creditedCycles:[]});
    row.creditedDays=row.creditedDays||[];row.creditedCycles=row.creditedCycles||[];
    row.streak=event.correct?Math.min(5,(row.streak||0)+1):0;
    row.lastEventId=event.attemptId;
    if(row.creditedDays.includes(event.localDay)||row.creditedCycles.includes(event.dueCycleId))return 0;
    row.creditedDays.push(event.localDay);row.creditedCycles.push(event.dueCycleId);
    const before=clamp(row.scoreUnits);
    const delta=event.correct?(event.assisted===true?assistedUnits:independentUnits):row.everMastered?-penaltyUnits:0;
    row.scoreUnits=clamp(before+delta);
    const reviewUnits=row.scoreUnits-before;
    if(row.scoreUnits>=threshold&&!row.everMastered){
      row.everMastered=true;row.masteredAt=event.at;
      if(!row.bufferInitialised)row.scoreUnits=bufferCap;
      row.bufferInitialised=true;
    }
    return reviewUnits;
  }
  function record(store,event,content,{personalWordIds=[],wordAliases=new Map()}={}){
    if(!supported(store)||!event||!safeId(event.attemptId)||Object.hasOwn(store.attempts,event.attemptId)||!safeId(event.sourceId)||!time(event.at)||
      event.submitted!==true||event.valid!==true||typeof event.correct!=='boolean'||event.dueReview!==true||!safeId(event.dueCycleId)||!/^\d{4}-\d{2}-\d{2}$/.test(event.localDay||''))return false;
    const known=new Set(event.knownWordIds||[]),personal=new Set(personalWordIds),words=[],targets=[];
    const available=id=>wordId(id)&&known.has(id)&&content.vocabById[id]&&!content.vocabById[id].legacy;
    if(event.kind==='word-review')for(const id of new Set(event.targetWordIds||[]))if(available(id)||(personalWordId(id)&&known.has(id)&&personal.has(id)))words.push(alias(id,wordAliases));
    if(event.kind==='contextual-kanji-review'&&event.recognition===true&&event.readingRevealed===false&&event.audioAssisted===false){
      const introduced=new Set(event.introducedKanjiWordIds||[]),seen=new Set();
      for(const target of event.kanjiTargets||[]){
        const word=content.vocabById[target?.wordId];
        if(!word||!available(word.id)||!introduced.has(word.id)||!word.kanjiIntroducedAt||!character(target.character)||seen.has(target.character)||
          target.form!==word.kanji||target.reading!==word.kana||!word.kanji?.includes(target.character)||typeof target.context!=='string'||!target.context.includes(word.kanji))continue;
        seen.add(target.character);targets.push({character:target.character,wordId:word.id,reading:word.kana,form:word.kanji});
      }
    }
    if(!words.length&&!targets.length)return false;
    store.attempts[event.attemptId]={at:event.at,sourceId:event.sourceId,kind:event.kind,correct:event.correct,route:event.assisted===true?'assisted':'independent',assisted:event.assisted===true,dueReview:true,dueCycleId:event.dueCycleId,localDay:event.localDay,wordIds:[...new Set(words)],kanjiTargets:targets};
    let creditedUnits=0;
    for(const id of new Set(words)){
      const aliases=wordAliases instanceof Map?wordAliases:Object.entries(wordAliases||{});
      for(const [previous,key] of aliases)if(id===key&&previous!==id&&store.lexemes[previous]){
        store.lexemes[id]=mergeRows(store.lexemes[id],store.lexemes[previous]);
        delete store.lexemes[previous];
      }
      creditedUnits+=advance(store.lexemes,id,event)||0;
    }
    for(const target of targets)creditedUnits+=advance(store.kanji,target.character,event)||0;
    store.attempts[event.attemptId].creditedUnits=creditedUnits;
    return true;
  }
  function percentage(words,kanji,anchor){return 100*(.7*Math.min(Math.max(0,words)/anchor.vocabulary,1)+.3*Math.min(Math.max(0,kanji)/anchor.kanji,1))}
  function select(saved,{wordAliases=new Map()}={}){
    const store=supported(saved)?saved:normalize(saved,{wordAliases}),available=supported(store);
    const wordRows=new Map(),kanjiRows=new Map(available?Object.entries(store.kanji):[]);
    if(available)for(const [id,row] of Object.entries(store.lexemes)){
      const key=alias(id,wordAliases),previous=wordRows.get(key);
      if(!previous||fraction(row)>fraction(previous))wordRows.set(key,row);
    }
    const aggregate=rows=>{
      let units=0,partial=0,partialUnits=0;const mastered=[];
      for(const [id,row] of rows){const credit=Math.min(threshold,clamp(row.scoreUnits));units+=credit;
        if(credit===threshold)mastered.push(id);
        else if(credit>0){partial++;partialUnits+=credit}
      }
      return{equivalent:units/threshold,full:mastered.length,partial,partialEquivalent:partialUnits/threshold,mastered};
    };
    const wordProgress=aggregate(wordRows),kanjiProgress=aggregate(kanjiRows),words=wordProgress.equivalent,kanji=kanjiProgress.equivalent;
    return{version:contract.version,available,words,kanji,wordIds:wordProgress.mastered,characters:kanjiProgress.mastered,wordProgress,kanjiProgress,tiers:Object.entries(contract.anchors).map(([level,anchors])=>({level,anchors,words,kanji,masteryPercent:percentage(words,kanji,anchors)})),migration:available?store.migration:null};
  }
  const api={contract,empty,normalize,record,select,percentage,supported,allocateAttempt,fraction};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;else(root.window||root).LanguageJourneyJlptMilestones=api;
})(typeof globalThis!=='undefined'?globalThis:this);
