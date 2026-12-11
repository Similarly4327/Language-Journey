(function(root){
  'use strict';
  const id=form=>`vocab-${form}`;
  const source='https://marugoto.jpf.go.jp/assets/docs/download/elementary1_c/MarugotoElementary1CompetencesKanjiList.pdf';
  const q=(prompt,answer,a,b)=>({prompt,answer,choices:[answer,a,b]});
  const lessons={},vocabulary={};
  // One row = fact comprehension, sentence recognition, sentence construction.
  // Recognition distractors below are whole sentences, never isolated glosses.
  function part(lessonId,key,groups,rows,story,alternate,kanji){
    const wordGroups=groups.map(forms=>forms.split(' ').map(id));
    const context=[];
    for(const row of rows){
      const [form,text,prompt,answer,a,b,recognition,recognitionNl,build,buildNl,recognitionScene,buildScene]=row;
      const wordId=id(form);
      vocabulary[wordId]={wordId,firstTaughtLessonId:lessonId,introducedAt:`14-${lessonId.slice(-1)}-${key}`,sourceLessonId:lessonId};
      context.push({wordId,kind:'choice',text,...q(prompt,answer,a,b)});
      const others=rows.filter(other=>other!==row).slice(0,2).map(other=>other[6]);
      context.push({wordId,kind:'choice',text:recognitionScene,prompt:`Welke Japanse zin past bij: “${recognitionNl}”`,answer:recognition,choices:[recognition,...others]});
      const full=build.replace(/。$/,'');
      context.push({wordId,kind:'build',text:buildScene,prompt:buildNl,answer:full,choices:full.split(' ')});
    }
    const test=([text,questions])=>({text,questions:questions.map(args=>q(...args))});
    const lessonTest=test(story);lessonTest.variants=[test(story),test(alternate)];
    return {wordGroups,...(kanji?{kanji}:{}),context,lessonTest};
  }
  lessons['l14-1']={
    A:part('l14-1','A',['フロント よやく ロビー','あります とまります ひとばん'],[
      ['フロント','ホテル の フロント は ひだり です。でぐち は みぎ です。','Waar is de receptie?','links','rechts','buiten','フロント は ここ です。','De receptie is hier.','フロント に いきます。','Ik ga naar de receptie.','ホテル に つきました。','ホテル は ここ です。'],
      ['よやく','よやく は ひとり です。ともだち は ふたり です。','Voor hoeveel mensen is de reservering?','één persoon','twee personen','drie personen','よやく が あります。','Ik heb een reservering.','よやく を かくにん します。','Ik controleer de reservering.','ホテル の フロント です。','パスポート は ここ です。'],
      ['ロビー','ロビー は 1かい です。フロント は みぎ です。','Waar is de lobby?','op de eerste verdieping','op de tweede verdieping','buiten','ロビー は ここ です。','De lobby is hier.','ロビー に いきます。','Ik ga naar de lobby.','ホテル に つきました。','ホテル の フロント です。'],
      ['あります','ここ に みず が あります。コーヒー は そこ です。','Wat is er hier?','water','koffie','brood','ここ に みず が あります。','Hier is water.','よやく が あります。','Ik heb een reservering.','ホテル の フロント です。','ひとり で ホテル に いきます。'],
      ['とまります','ホテル に とまります。ともだち は うち に いきます。','Waar overnacht de persoon?','in het hotel','bij de vriend thuis','op het station','ホテル に とまります。','Ik overnacht in het hotel.','ともだち と ホテル に とまります。','Ik overnacht met een vriend in het hotel.','りょこう に いきます。','ホテル に つきました。'],
      ['ひとばん','ホテル に ひとばん とまります。あした でんしゃ に のります。','Hoe lang blijft de persoon in het hotel?','één nacht','twee nachten','een hele week','ひとばん とまります。','Ik blijf één nacht.','ホテル に ひとばん とまります。','Ik overnacht één nacht in het hotel.','あした は でんしゃ です。','フロント で よやく を かくにん します。']
    ],['ホテル に つきました。フロント は ひだり です。よやく が あります。なまえ は A です。ホテル に ひとばん とまります。ロビー に みず が あります。',[
      ['Waar is de receptie?','links','rechts','buiten'],['Welke naam hoort bij de reservering?','A','B','C'],['Hoe lang blijft de gast?','één nacht','twee nachten','een week']
    ]],['ともだち と ホテル に つきました。フロント は みぎ です。よやく は ふたり です。なまえ は B です。ひとばん とまります。ここ に コーヒー が あります。',[
      ['Waar is de receptie?','rechts','links','buiten'],['Voor hoeveel mensen is de reservering?','twee','één','drie'],['Wat staat hier klaar?','koffie','water','brood']
    ]]),
    B:part('l14-1','B',['チェックイン よやくばんごう おねがいします'],[
      ['チェックイン','チェックイン は フロント です。パスポート を みせます。','Waar checkt de gast in?','bij de receptie','bij het station','in de trein','チェックイン を おねがいします。','Ik wil graag inchecken.','フロント で チェックイン を します。','Ik check in bij de receptie.','ホテル に つきました。','よやく が あります。'],
      ['よやくばんごう','よやくばんごう は 215 です。なまえ は A です。','Wat is het reserveringsnummer?','215','305','500','よやくばんごう は 305 です。','Het reserveringsnummer is 305.','よやくばんごう を かくにん します。','Ik controleer het reserveringsnummer.','フロント に いきます。','ホテル の よやく が あります。'],
      ['おねがいします','みず を おねがいします。コーヒー は ともだち の です。','Wat vraagt de gast?','water','koffie','brood','みず を おねがいします。','Water, alstublieft.','かくにん を おねがいします。','Graag controleren.','フロント に みず が あります。','よやくばんごう は ここ です。']
    ],['フロント で チェックイン を します。パスポート を みせます。よやくばんごう は 215 です。なまえ を かくにん します。「水 を おねがいします」。みず は ここ です。',[
      ['Wat toont de gast?','het paspoort','een treinkaartje','een foto'],['Wat is het reserveringsnummer?','215','305','500'],['Wat vraagt de gast?','water','koffie','brood']
    ]],['フロント で パスポート を みせます。よやくばんごう は 305 です。なまえ は B です。ともだち は「水 を おねがいします」。みず は みぎ です。',[
      ['Wat is het reserveringsnummer?','305','215','500'],['Wie vraagt om water?','de vriend','de chauffeur','de docent'],['Waar is het water?','rechts','links','buiten']
    ]],{wordId:id('みず'),firstTaughtLessonId:'l4-1',form:'水',characters:[{character:'水',meaning:'water',reading:'みず',source}],note:'みず is al bekend. 水 is hier precies hetzelfde woord: water, zoals bij de hotelreceptie.'})
  };
  lessons['l14-2']={
    A:part('l14-2','A',['へや かい エレベーター','ドア かぎ カード'],[
      ['へや','へや は 305 です。フロント は 1かい です。','Wat is het kamernummer?','305','215','500','へや は 215 です。','De kamer is 215.','へや に いきます。','Ik ga naar de kamer.','フロント で かくにん します。','よやく が あります。'],
      ['かい','へや は 2かい です。フロント は 1かい です。','Op welke verdieping is de kamer?','de tweede','de eerste','de derde','へや は 3かい です。','De kamer is op de derde verdieping.','2かい に いきます。','Ik ga naar de tweede verdieping.','ホテル に つきました。','へや は 215 です。'],
      ['エレベーター','エレベーター は みぎ です。かいだん は ひだり です。','Waar is de lift?','rechts','links','buiten','エレベーター は ひだり です。','De lift is links.','エレベーター で 3かい に いきます。','Ik ga met de lift naar de derde verdieping.','へや は 3かい です。','フロント は 1かい です。'],
      ['ドア','へや の ドア は みぎ です。エレベーター は ひだり です。','Waar is de kamerdeur?','rechts','links','buiten','ドア は ここ です。','De deur is hier.','ドア の まえ に いきます。','Ik ga voor de deur staan.','へや に いきます。','へや は 305 です。'],
      ['かぎ','かぎ は フロント です。パスポート は かばん の なか です。','Waar is de sleutel?','bij de receptie','in de tas','bij het station','かぎ は ここ です。','De sleutel is hier.','かぎ を みせます。','Ik laat de sleutel zien.','フロント に いきます。','へや の ばんごう を かくにん します。'],
      ['カード','へや の かぎ は カード です。カード は ひとつ です。','Wat voor sleutel heeft de kamer?','een kaart','een treinkaartje','een paspoort','かぎ は カード です。','De sleutel is een kaart.','カード を おねがいします。','De kaart, alstublieft.','ホテル の フロント です。','かぎ は フロント に あります。']
    ],['へや は 305 です。3かい です。エレベーター は みぎ です。かぎ は カード です。へや の ドア は エレベーター の となり です。',[
      ['Wat is het kamernummer?','305','215','500'],['Waar is de lift?','rechts','links','buiten'],['Wat is de kamersleutel?','een kaart','een treinkaartje','een paspoort']
    ]],['へや は 215 です。2かい です。エレベーター は ひだり です。かぎ は カード です。へや の ドア は かいだん の となり です。',[
      ['Op welke verdieping is de kamer?','de tweede','de derde','de eerste'],['Waar is de lift?','links','rechts','buiten'],['Waar is de kamerdeur?','naast de trap','naast de lift','bij het station']
    ]]),
    B:part('l14-2','B',['つかいます ひらきます シャワー'],[
      ['つかいます','カード を つかいます。かぎ は カード です。','Wat gebruikt de gast?','de kaart','het paspoort','de landkaart','カード を つかいます。','Ik gebruik de kaart.','エレベーター を つかいます。','Ik gebruik de lift.','へや の ドア は ここ です。','へや は 3かい です。'],
      ['ひらきます','カード を つかいます。ドア が ひらきます。','Wat gaat open?','de deur','het paspoort','het boek','ドア が ひらきます。','De deur gaat open.','へや の ドア が ひらきます。','De kamerdeur gaat open.','かぎ は カード です。','カード を つかいます。'],
      ['シャワー','へや に シャワー が あります。シャワー は みぎ です。','Waar is de douche?','rechts','links','buiten','シャワー は ひだり です。','De douche is links.','へや に シャワー が あります。','Er is een douche in de kamer.','ホテル の へや です。','ドア が ひらきます。']
    ],['へや は 大きい です。かぎ は カード です。カード を つかいます。ドア が ひらきます。へや に シャワー が あります。シャワー は みぎ です。',[
      ['Hoe is de kamer?','groot','klein','buiten'],['Wat gebeurt na het gebruik van de kaart?','de deur gaat open','de lift vertrekt','de gast leest'],['Waar is de douche?','rechts','links','buiten']
    ]],['へや は 大きい です。エレベーター で 2かい に いきます。カード を つかいます。ドア が ひらきます。シャワー は ひだり です。',[
      ['Welke verdieping bereikt de gast?','de tweede','de derde','de eerste'],['Wat gebruikt de gast bij de deur?','de kaart','het paspoort','het treinkaartje'],['Waar is de douche?','links','rechts','buiten']
    ]],{wordId:id('おおきい'),firstTaughtLessonId:'l12-3',form:'大きい',characters:[{character:'大',meaning:'groot',reading:'おお',source}],note:'おおきい ken je al bij een grote tas. 大きい is hetzelfde woord bij een grote hotelkamer; 大 lees je hier おお.'})
  };
  lessons['l14-3']={
    A:part('l14-3','A',['トイレ かりる タオル','きんえん じはんき あんない'],[
      ['トイレ','トイレ は 1かい です。へや は 3かい です。','Waar is het toilet?','op de eerste verdieping','op de derde verdieping','buiten','トイレ は ひだり です。','Het toilet is links.','トイレ は どこ です か。','Waar is het toilet?','ホテル の あんない です。','フロント に いきます。'],
      ['かりる','フロント で タオル を かります。カード は へや です。','Wat leent de gast?','een handdoek','een kaart','een sleutel','タオル を かります。','Ik leen een handdoek.','フロント で タオル を かります。','Ik leen bij de receptie een handdoek.','シャワー は へや です。','ホテル の フロント です。'],
      ['タオル','タオル は ベッド の うえ です。カード は かばん の なか です。','Waar ligt de handdoek?','op het bed','in de tas','bij het station','タオル は ここ です。','De handdoek is hier.','タオル を おねがいします。','Een handdoek, alstublieft.','へや に いきます。','シャワー が あります。'],
      ['きんえん','へや は きんえん です。きんえん の しるし が あります。','Wat geldt in de kamer?','niet roken','niet lezen','niet eten','ここ は きんえん です。','Hier mag je niet roken.','へや は きんえん です。','In de kamer mag je niet roken.','ホテル の あんない です。','へや は 305 です。'],
      ['じはんき','じはんき は 2かい です。みず が あります。','Waar staat de drankautomaat?','op de tweede verdieping','op de eerste verdieping','buiten','じはんき は みぎ です。','De drankautomaat is rechts.','じはんき で みず を かいます。','Ik koop water bij de drankautomaat.','ホテル に みず が あります。','エレベーター で 2かい に いきます。'],
      ['あんない','ホテル の あんない を よみます。トイレ は ひだり です。','Waar is het toilet volgens de hotelinformatie?','links','rechts','buiten','あんない は ここ です。','De informatie is hier.','ホテル の あんない を よみます。','Ik lees de hotelinformatie.','フロント に いきます。','へや は きんえん です。']
    ],['ホテル の あんない を よみます。トイレ は 1かい です。じはんき は 2かい の みぎ です。へや は きんえん です。フロント で タオル を かります。',[
      ['Waar is het toilet?','op de eerste verdieping','op de tweede verdieping','buiten'],['Waar staat de automaat op de tweede verdieping?','rechts','links','buiten'],['Wat leent de gast?','een handdoek','een kaart','een sleutel']
    ]],['ホテル の あんない を よみます。トイレ は 2かい です。じはんき は 1かい の ひだり です。へや は きんえん です。タオル は ベッド の うえ です。',[
      ['Waar is het toilet?','op de tweede verdieping','op de eerste verdieping','buiten'],['Waar staat de automaat op de eerste verdieping?','links','rechts','buiten'],['Waar ligt de handdoek?','op het bed','in de tas','bij de receptie']
    ]]),
    B:part('l14-3','B',['あさごはん ひつよう さがします'],[
      ['あさごはん','あさごはん は 7じ です。レストラン は 1かい です。','Hoe laat is het ontbijt?','7:00','8:00','9:00','あさごはん は 8じ です。','Het ontbijt is om acht uur.','あさごはん は なんじ です か。','Hoe laat is het ontbijt?','ホテル に とまります。','ホテル の あんない を よみます。'],
      ['ひつよう','タオル が ひつよう です。タオル を さがします。','Wat heeft de gast nodig?','een handdoek','een kaart','een sleutel','みず が ひつよう です。','Ik heb water nodig.','タオル が ひつよう です。','Ik heb een handdoek nodig.','じはんき は みぎ です。','へや に シャワー が あります。'],
      ['さがします','へや で かぎ を さがします。かぎ は ベッド の うえ です。','Wat zoekt de gast?','de sleutel','de handdoek','het paspoort','かぎ を さがします。','Ik zoek de sleutel.','タオル を さがします。','Ik zoek de handdoek.','へや に いきます。','シャワー が あります。']
    ],['ホテル の あんない です。あさごはん は 7じ です。レストラン は 1かい です。タオル が ひつよう です。小さい タオル を さがします。フロント で かります。',[
      ['Hoe laat is het ontbijt?','7:00','8:00','9:00'],['Wat voor handdoek zoekt de gast?','een kleine','een grote','een zwarte'],['Waar leent de gast de handdoek?','bij de receptie','bij het station','in de trein']
    ]],['あさごはん は 8じ です。レストラン は 2かい です。みず が ひつよう です。じはんき を さがします。小さい タオル は へや に あります。',[
      ['Hoe laat is het ontbijt?','8:00','7:00','9:00'],['Wat zoekt de gast?','de drankautomaat','de receptie','de trap'],['Waar is de kleine handdoek?','in de kamer','in de trein','op het station']
    ]],{wordId:id('ちいさい'),firstTaughtLessonId:'l12-3',form:'小さい',characters:[{character:'小',meaning:'klein',reading:'ちい',source}],note:'ちいさい ken je al van een kleine tas. 小さい betekent hier klein bij een handdoek; 小 lees je in dit woord ちい.'})
  };
  lessons['l14-4']={
    A:part('l14-4','A',['あずけます できます あとで','あさ よる あいています'],[
      ['あずけます','フロント で にもつ を あずけます。あとで うけとります。','Wat geeft de gast in bewaring?','de bagage','de sleutel','de handdoek','にもつ を あずけます。','Ik geef mijn bagage in bewaring.','フロント で にもつ を あずけます。','Ik geef bij de receptie mijn bagage in bewaring.','ホテル の フロント です。','でんしゃ は ごご です。'],
      ['できます','ホテル で れんしゅう が できます。ほん は へや です。','Wat kan de gast volgens de tekst doen?','oefenen','een auto besturen','koken','ここ で れんしゅう が できます。','Hier kun je oefenen.','へや で れんしゅう が できます。','In de kamer kun je oefenen.','ホテル に とまります。','よる は へや です。'],
      ['あとで','いま にもつ を あずけます。あとで うけとります。','Wanneer haalt de gast de bagage op?','later','nu','gisteren','あとで にもつ を うけとります。','Ik haal de bagage later op.','あとで フロント に いきます。','Ik ga later naar de receptie.','いま は へや です。','あした は りょこう です。'],
      ['あさ','あさ 7じ に あさごはん を たべます。よる 8じ に へや に いきます。','Wanneer ontbijt de gast?','om zeven uur in de ochtend','om acht uur in de avond','om twaalf uur','あさ 7じ に あさごはん を たべます。','Ik ontbijt om zeven uur in de ochtend.','あさ に フロント に いきます。','Ik ga in de ochtend naar de receptie.','ホテル に とまります。','あさごはん は 1かい です。'],
      ['よる','よる 9じ に ホテル に つきます。あさ は でんしゃ です。','Wanneer komt de gast bij het hotel aan?','om negen uur in de avond','om negen uur in de ochtend','om twaalf uur','よる 8じ に ホテル に つきます。','Ik kom om acht uur in de avond bij het hotel aan.','よる に へや に いきます。','Ik ga in de avond naar de kamer.','フロント は ここ です。','あさ は りょこう の じゅんび です。'],
      ['あいています','フロント は あさ 7じ から よる 10じ まで あいています。','Tot hoe laat is de receptie open?','22:00','7:00','10:00','フロント は あいています。','De receptie is open.','みせ は よる 9じ まで あいています。','De winkel is tot negen uur in de avond open.','いま は ごご 3じ です。','ホテル の ちかく に みせ が あります。']
    ],['フロント は あさ 7じ から よる 10じ まで あいています。あさ に にもつ を あずけます。あとで にもつ を うけとります。ホテル で れんしゅう が できます。',[
      ['Vanaf hoe laat is de receptie open?','7:00','8:00','10:00'],['Wanneer geeft de gast de bagage af?','in de ochtend','in de avond','gisteren'],['Wanneer haalt de gast de bagage op?','later','nu','gisteren']
    ]],['フロント は あさ 8じ から よる 9じ まで あいています。よる 7じ に にもつ を あずけます。あとで うけとります。へや で れんしゅう が できます。',[
      ['Tot hoe laat is de receptie open?','21:00','8:00','19:00'],['Hoe laat geeft de gast de bagage af?','19:00','7:00','21:00'],['Waar kun je oefenen?','in de kamer','in de trein','op het station']
    ]]),
    B:part('l14-4','B',['しめます まくら せっけん'],[
      ['しめます','よる 10じ に ドア を しめます。あさ 7じ から あいています。','Hoe laat wordt de deur gesloten?','22:00','7:00','10:00','ドア を しめます。','Ik sluit de deur.','よる 9じ に ドア を しめます。','Ik sluit om negen uur in de avond de deur.','へや に いきます。','にもつ は へや の なか です。'],
      ['まくら','まくら は ベッド の うえ です。タオル は シャワー の となり です。','Waar ligt het hoofdkussen?','op het bed','naast de douche','bij de receptie','まくら は ここ です。','Het hoofdkussen is hier.','まくら を おねがいします。','Een hoofdkussen, alstublieft.','ホテル の へや です。','ベッド は 大きい です。'],
      ['せっけん','せっけん は シャワー の となり です。まくら は ベッド の うえ です。','Waar ligt de zeep?','naast de douche','op het bed','bij het station','せっけん が ひつよう です。','Ik heb zeep nodig.','せっけん を おねがいします。','Zeep, alstublieft.','シャワー が あります。','ホテル の へや です。']
    ],['にもつ は へや の 中 です。まくら は ベッド の うえ です。せっけん は シャワー の となり です。よる 10じ に ドア を しめます。',[
      ['Waar is de bagage?','in de kamer','buiten het hotel','bij het station'],['Waar ligt de zeep?','naast de douche','op het bed','bij de receptie'],['Hoe laat sluit de persoon de deur?','22:00','10:00','7:00']
    ]],['かばん の 中 に せっけん が あります。まくら が ひつよう です。フロント で「まくら を おねがいします」。よる 9じ に ドア を しめます。',[
      ['Wat zit er in de tas?','zeep','een hoofdkussen','een sleutel'],['Wat vraagt de gast bij de receptie?','een hoofdkussen','zeep','een treinkaartje'],['Hoe laat sluit de persoon de deur?','21:00','9:00','7:00']
    ]],{wordId:id('なか'),firstTaughtLessonId:'l9-3',form:'中',characters:[{character:'中',meaning:'binnen / in',reading:'なか',source}],note:'なか ken je al als binnen of in. 中 is dezelfde plaatsaanduiding, bijvoorbeeld in een tas of in de kamer.'})
  };
  // New words must be merged once into the canonical vocabulary before use.
  // Existing ベッド (5-4), まど (16-1) and スリッパ (18-4) were checked;
  // no duplicate IDs or unrecorded earlier introductions are created here.
  for(const [form,romaji,meaning,url,note] of [
    ['ロビー','robii','lobby','https://www.japandict.com/ロビー','De ontvangstruimte van het hotel; de フロント is de receptiebalie in of bij die ruimte.'],
    ['チェックイン','chekkuin','inchecken','https://www.japandict.com/チェックイン','In dit hotelthema: je aanmelden voor je verblijf. チェックイン を します en チェックイン を おねがいします zijn de twee modelvormen.'],
    ['シャワー','shawaa','douche','https://www.japandict.com/シャワー','De douche in de hotelkamer. De les gebruikt plaats en aanwezigheid; een nieuw werkwoord voor douchen is niet nodig.'],
    ['まくら','makura','hoofdkussen','https://www.japandict.com/枕','Het hoofdkussen op een bed; andere vakbetekenissen van 枕 zijn geen lesdoel.'],
    ['せっけん','sekken','zeep','https://www.japandict.com/石鹸','Zeep om je te wassen; de les gebruikt alleen de kana-vorm, niet de kanji 石鹸.']
  ]){
    const wordId=id(form),v=vocabulary[wordId];
    Object.assign(v,{id:wordId,japanese:form,reading:form,romaji,meaning,meanings:[meaning],lessonMeaning:meaning,partOfSpeech:'noun',themes:['hotel'],coreOrContext:'core',availableFrom:v.introducedAt,lessonId:v.firstTaughtLessonId,kanjiForm:null,kanjiIntroducedAt:null,kanjiComponents:[],audioId:null,source:url,notes:note,dictionaryUsage:{note,examples:(()=>{const example=Object.values(lessons).flatMap(lesson=>[lesson.A,lesson.B]).flatMap(module=>module.context).find(item=>item.wordId===wordId&&item.kind==='build');return [{japanese:example.answer+'。',reading:example.answer+'。',translation:example.prompt}];})()},pronunciation:{readingId:'default',audioTextKana:form,status:'specified'}});
  }
  Object.assign(vocabulary[id('かりる')],{lessonMeaning:'lenen',dictionaryUsage:{note:'かりる is de woordenboekvorm. In de beleefde hotelsituatie zeg je かります: タオル を かります, ik leen een handdoek. Dit zijn vormen van hetzelfde woord.',examples:[{japanese:'タオル を かります。',reading:'タオル を かります。',translation:'Ik leen een handdoek.'}]}});
  const provenance={
    scope:'Alleen de vier reguliere L14-lessen. De bestaande L14.5-bron, verhalen, woord-ID’s en opname-ID’s blijven integraal behouden; L14.5 introduceert geen woorden.',
    knownForms:[
      {wordId:id('みせます'),sourceLessonId:'l14-1',sourceIntroducedAt:'14-1-B',canonicalWordId:id('みせて'),firstTaughtLessonId:'l10-2',note:'Dezelfde bekende handeling als みせて, beleefde vorm voor het paspoort tonen. Officieel ID/surface en historische resultaten behouden; niet opnieuw als nieuw woord tellen.'},
      {wordId:id('なまえ'),sourceLessonId:'l14-1',sourceIntroducedAt:'14-1-A',acquisitionSourceId:'vocab-intro-your-name',firstTaughtLessonId:'intro-meeting',note:'De naamstam is echt geoefend in おなまえ は なん です か (7-3). お is beleefdheid, geen nieuwe woordstam. Noun-ID behouden; de volledige begroetingszin niet als noun-alias opslaan.'}
    ],
    deferredVocabulary:[{wordId:id('あずかります'),sourceLessonId:'l14-4',sourceIntroducedAt:'14-4-A',proposal:'Bewaar dit officiële ID en alle bestaande historie. Later apart introduceren vanuit het personeelsperspectief: bagage in bewaring nemen. Deze ronde leert alleen de gastvorm あずけます als nieuwe verplichte handeling.'}],
    additions:[id('ロビー'),id('チェックイン'),id('シャワー'),id('まくら'),id('せっけん')],
    reassignments:[{wordId:id('ドア'),from:'14-2-B',to:'14-2-A'},{wordId:id('かぎ'),from:'14-2-B',to:'14-2-A'},{wordId:id('カード'),from:'14-2-B',to:'14-2-A'}],
    invariants:'34 historische L14-woordintroducties − 2 al bekende stammen − 1 uitgestelde perspectiefvariant + 5 gecontroleerde hotelwoorden = 36 nieuwe doelen. Geen lege of fictief verworven woordslots.',
    recordings:'Nieuwe voorbeelden en verhaalvarianten vragen eigen gecontroleerde audio. Bestaande opnamen blijven aan hun eigen tekst gekoppeld.'
  };
  const api={lessons,vocabulary,provenance};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  else root.LanguageJourneyThematicLevel14Modules=api;
})(typeof globalThis!=='undefined'?globalThis:this);
