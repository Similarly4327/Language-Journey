(function(root){
  'use strict';
  // Read-ready proposal only. The canonical manifest remains the source of IDs,
  // recordings and existing story IDs; integration must patch it, not replace it.
  const id = form => `vocab-${form}`;
  const group = text => text.split(' ').map(id);
  const question = (prompt,answer,a,b) => ({prompt,answer,choices:[answer,a,b]});
  const contexts = (form,rows) => rows.map(([text,prompt,answer,a,b]) => ({wordId:id(form),text,...question(prompt,answer,a,b)}));
  const vocabulary = {};
  const lessons = {};
  function part(lessonId,key,groups,rows,text,questions,kanji){
    const wordGroups=groups.map(group);
    wordGroups.flat().forEach(wordId=>{vocabulary[wordId]={wordId,firstTaughtLessonId:lessonId,introducedAt:`11-${lessonId.slice(-1)}-${key}`,sourceLessonId:originalSource[wordId]};});
    return {wordGroups,...(kanji?{kanji}:{}),context:rows.flatMap(([form,examples])=>contexts(form,examples)),lessonTest:{text,questions:questions.map(q=>question(...q))}};
  }
  const originalGroups=[
    'レベル レッスン しつもん こたえ えらびます もんだい れんしゅう ただしい まちがい もういちど',
    'せつめい ぶん ことば いみ みつけます よんでください ページ タイトル もじ しるし',
    'きいてください おと おんせい ゆっくり くりかえします うめてください くうらん かいてください きごう まる',
    'じゅんばん ならべます さいしょ つぎ おわり りょこう じゅんび ひこうき はじめます かくにん'
  ];
  const originalSource=Object.fromEntries(originalGroups.flatMap((forms,i)=>group(forms).map(wordId=>[wordId,`l11-home-${i+1}`])));
  lessons['l11-home-1']={
    A:part('l11-home-1','A',['しつもん こたえ えらびます','もんだい れんしゅう せつめい'],[
      ['しつもん',[
        ['しつもん は「これは なん です か」です。','Wat vraagt deze vraag?','Wat is dit?','Waar is dit?','Wie is dit?'],
        ['しつもん は「ねこ は どこ です か」です。','Wat wil deze vraag weten?','waar de kat is','hoeveel katten er zijn','of dit een kat is'],
        ['しつもん は「みず は いくら です か」です。','Waarover gaat deze vraag?','de prijs van water','de plek van water','de kleur van water']]],
      ['こたえ',[
        ['これは なん です か。こたえ は「ほん」です。','Welk antwoord staat er?','boek','kat','water'],
        ['いぬ は どこ です か。こたえ は「ここ」です。','Waar is de hond volgens het antwoord?','hier','buiten','boven'],
        ['コーヒー は いくら です か。こたえ は「300」です。','Wat is de prijs in het antwoord?','300 yen','100 yen','500 yen']]],
      ['えらびます',[
        ['みず と コーヒー が あります。みず を えらびます。','Wat kiest de persoon?','water','koffie','beide drankjes'],
        ['ほん と ざっし が あります。ざっし を えらびます。','Wat kiest de persoon?','een tijdschrift','een boek','een kaart'],
        ['こたえ は A と B です。B を えらびます。','Welk antwoord wordt gekozen?','B','A','geen van beide']]],
      ['もんだい',[
        ['もんだい は「ねこ は どこ です か」です。ねこ は ベッド の うえ です。','Waar is de kat in deze opgave?','op het bed','onder het bed','naast het bed'],
        ['もんだい は「パン は いくら です か」です。パン は 200 です。','Hoeveel kost het brood in de opgave?','200 yen','100 yen','300 yen'],
        ['もんだい は「これは なん です か」です。これは ゲーム です。','Wat is het antwoord op deze opgave?','een spel','een kaart','een boek']]],
      ['れんしゅう',[
        ['ごぜん に れんしゅう を します。ごご に ほん を よみます。','Wanneer oefent de persoon?','in de voormiddag','in de namiddag','om twaalf uur'],
        ['うち で れんしゅう を します。がっこう に いきます。','Waar oefent de persoon?','thuis','op school','in de trein'],
        ['れんしゅう の こたえ は「さかな」です。','Wat is het antwoord in deze oefening?','vis','kat','hond']]],
      ['せつめい',[
        ['せつめい は ここ です。もんだい は した です。','Waar staat de uitleg?','hier','onderaan','buiten'],
        ['せつめい を よみます。こたえ を えらびます。','Wat leest de persoon?','de uitleg','het antwoord','de prijs'],
        ['これは れんしゅう の せつめい です。れんしゅう は うち で します。','Waarover gaat deze uitleg?','de oefening','de treinreis','het ontbijt']]]
    ],'うち で れんしゅう を します。せつめい を よみます。もんだい は「これは なん です か」です。これは ほん です。こたえ は「ほん」です。ほん を えらびます。',[
      ['Waar oefent de persoon?','thuis','op school','op het station'],
      ['Wat doet de persoon vóór het kiezen?','de uitleg lezen','water drinken','naar school gaan'],
      ['Wat wordt als antwoord gekozen?','ほん','ねこ','みず']
    ]),
    B:part('l11-home-1','B',['ただしい まちがい もういちど'],[
      ['ただしい',[
        ['これは ねこ です。こたえ は「ねこ」です。ただしい です。','Hoe wordt het antwoord beoordeeld?','juist','fout','niet gegeven'],
        ['パン は 200 です。「200」は ただしい こたえ です。','Welk antwoord is juist?','200 yen','100 yen','300 yen'],
        ['ほん は ベッド の うえ です。「うえ」は ただしい です。','Welke plek is juist?','bovenop','eronder','erbuiten']]],
      ['まちがい',[
        ['これは いぬ です。こたえ は「ねこ」です。まちがい です。','Waarom is het antwoord fout?','het is een hond','het is een kat','het is een vis'],
        ['みず は 100 です。「300」は まちがい です。','Welke prijs is een fout?','300 yen','100 yen','de prijs ontbreekt'],
        ['ほん は ここ です。「そこ」は まちがい です。','Welk antwoord is fout?','daar','hier','boek']]],
      ['もういちど',[
        ['まちがい です。もういちど こたえ を えらびます。','Wat gebeurt opnieuw?','een antwoord kiezen','een boek kopen','water drinken'],
        ['せつめい を もういちど よみます。','Wat leest de persoon nog eens?','de uitleg','de prijs','het antwoord'],
        ['もういちど れんしゅう を します。こたえ は ただしい です。','Wat wordt nog een keer gedaan?','de oefening','de treinreis','het ontbijt']]]
    ],'私 は うち で れんしゅう を します。もんだい は「これは なん です か」です。これは ねこ です。こたえ は「いぬ」です。まちがい です。もういちど えらびます。「ねこ」は ただしい です。',[
      ['Wie oefent hier?','ik','de docent','de chauffeur'],
      ['Welk eerste antwoord is fout?','いぬ','ねこ','ほん'],
      ['Wat doet de persoon daarna?','opnieuw kiezen','stoppen met lezen','naar buiten gaan']
    ],{wordId:id('わたし'),firstTaughtLessonId:'l4-3',form:'私',characters:[{character:'私',meaning:'ik / privé',reading:'わたし'}],note:'Het woord わたし ken je al. 私 is hier dezelfde ik-vorm; er komt geen nieuw woord bij.'})
  };
  lessons['l11-home-2']={
    A:part('l11-home-2','A',['ぶん ことば いみ','みつけます もじ ページ'],[
      ['ぶん',[
        ['ぶん は「これは ねこ です」です。','Waarover gaat deze zin?','een kat','een hond','een boek'],
        ['「みず を のみます」は ぶん です。','Wat gebeurt in de zin?','water drinken','water kopen','water zoeken'],
        ['ぶん は「ほん は ここ です」です。','Welke plek noemt de zin?','hier','daar','buiten']]],
      ['ことば',[
        ['ことば は「パン」です。パン を たべます。','Welk woord staat centraal?','brood','water','koffie'],
        ['ことば は「ねこ」です。ねこ は ベッド の うえ です。','Welk dier noemt het woord?','kat','hond','vis'],
        ['ことば は「ほん」です。ほん を よみます。','Wat doet de persoon met wat het woord noemt?','lezen','eten','drinken']]],
      ['いみ',[
        ['「みず」の いみ は water です。みず を のみます。','Welke betekenis hoort bij みず?','water','brood','boek'],
        ['「ねこ」の いみ は kat です。ねこ は ここ です。','Welke betekenis hoort bij ねこ?','kat','hond','vis'],
        ['「ほん」の いみ は boek です。ほん は ベッド の うえ です。','Welke betekenis hoort bij ほん?','boek','tijdschrift','kaart']]],
      ['みつけます',[
        ['ほん は ベッド の うえ です。ほん を みつけます。','Wat vindt de persoon?','het boek','de kat','het water'],
        ['こたえ は ここ です。こたえ を みつけます。','Wat vindt de persoon hier?','het antwoord','de kaart','de game'],
        ['ことば は「ねこ」です。「ねこ」を みつけます。','Welk woord vindt de persoon?','ねこ','いぬ','さかな']]],
      ['もじ',[
        ['もじ は「あ」です。こたえ は「あ」です。','Welk teken is het antwoord?','あ','い','う'],
        ['もじ は ア と イ です。イ を えらびます。','Welk teken wordt gekozen?','イ','ア','ウ'],
        ['もじ は か と き です。か を よみます。','Welk teken wordt gelezen?','か','き','く']]],
      ['ページ',[
        ['ページ 1 に もんだい が あります。ページ 2 に こたえ が あります。','Waar staat het antwoord?','pagina 2','pagina 1','pagina 3'],
        ['ページ 3 を よみます。ぶん は「これは ほん です」です。','Welke pagina leest de persoon?','pagina 3','pagina 1','pagina 2'],
        ['ページ 2 の ことば は「パン」です。','Welk woord staat op pagina 2?','パン','みず','ねこ']]]
    ],'ページ 1 に ぶん が あります。「ねこ は ここ です」です。ことば は「ねこ」です。ページ 2 に いみ が あります。いみ は kat です。もじ「ね」を みつけます。',[
      ['Waar staat de zin?','pagina 1','pagina 2','pagina 3'],
      ['Wat betekent het woord?','kat','hond','vis'],
      ['Welk teken vindt de persoon?','ね','こ','の']
    ]),
    B:part('l11-home-2','B',['しるし くうらん きごう'],[
      ['しるし',[
        ['ページ 1 の しるし は → です。こたえ は みぎ です。','Welke richting geeft de markering aan?','rechts','links','omhoog'],
        ['しるし は ○ です。こたえ は ただしい です。','Welk teken markeert het juiste antwoord?','○','×','→'],
        ['ページ 2 に しるし が あります。ページ 1 に せつめい が あります。','Waar staat de markering?','pagina 2','pagina 1','pagina 3']]],
      ['くうらん',[
        ['ぶん：これは ＿＿ です。くうらん の こたえ は「ねこ」です。','Wat hoort in het open vak?','ねこ','いぬ','ほん'],
        ['くうらん：＿＿。こたえ は「みず」です。','Welk antwoord hoort in het open vak?','みず','パン','コーヒー'],
        ['ページ 2 に くうらん が あります。ページ 1 に せつめい が あります。','Waar staat het open vak?','pagina 2','pagina 1','pagina 3']]],
      ['きごう',[
        ['きごう は ○ です。こたえ は ただしい です。','Welk symbool staat bij het juiste antwoord?','○','×','→'],
        ['きごう は × です。まちがい です。','Wat geeft × hier aan?','een fout','een juist antwoord','een prijs'],
        ['きごう は → です。こたえ は みぎ です。','Welke richting hoort bij het symbool?','rechts','links','omhoog']]]
    ],'ページ 2 を 読みます。せつめい は「ぶん を よんでください」です。ぶん は「これは ＿＿ です」です。くうらん の こたえ は「ほん」です。しるし は ○ です。きごう は ○ です。こたえ は ただしい です。',[
      ['Wat doet de persoon met pagina 2?','lezen','eten','kopen'],
      ['Wat hoort in het open vak?','ほん','ねこ','みず'],
      ['Welk symbool staat bij het antwoord?','○','×','→']
    ],{wordId:id('よみます'),firstTaughtLessonId:'l4-8',form:'読みます',characters:[{character:'読',meaning:'lezen',reading:'よ',source:'https://marugoto.jpf.go.jp/assets/docs/download/elementary1_c/MarugotoElementary1CompetencesKanjiList.pdf'}],note:'よみます is al bekend: lezen. In 読みます herken je 読 als よ; みます blijft kana. Dit is niet een nieuw werkwoord.'})
  };
  lessons['l11-home-3']={
    A:part('l11-home-3','A',['きいてください おと おんせい','ゆっくり くりかえします はじめます'],[
      ['きいてください',[
        ['おんせい を きいてください。ことば は「パン」です。','Waarnaar moet je luisteren?','de audio','de titel','de prijs'],
        ['もういちど きいてください。こたえ は「ねこ」です。','Wat vraagt de opdracht?','nog eens luisteren','nog eens lezen','een antwoord schrijven'],
        ['ゆっくり きいてください。ぶん は「みず を のみます」です。','Welke zin hoor je?','ik drink water','ik eet brood','ik lees een boek']]],
      ['おと',[
        ['おと は「あ」です。もじ は あ です。','Welk geluid hoort bij het teken?','a','i','u'],
        ['おと は「か」です。か を えらびます。','Welk teken hoort bij het geluid?','か','き','く'],
        ['おと は「イ」です。ことば は「いぬ」です。','Met welk geluid begint het woord?','i','a','o']]],
      ['おんせい',[
        ['おんせい の ことば は「みず」です。みず を えらびます。','Welk woord hoor je in de audio?','みず','パン','ほん'],
        ['おんせい の ぶん は「ねこ は ここ です」です。','Waar is de kat volgens de audio?','hier','buiten','boven'],
        ['ページ 2 に おんせい が あります。ページ 1 に せつめい が あります。','Waar vind je de audio?','pagina 2','pagina 1','pagina 3']]],
      ['ゆっくり',[
        ['ゆっくり おんせい を きいてください。','Hoe moet je naar de audio luisteren?','rustig','opnieuw lezen','alles schrijven'],
        ['おと を ゆっくり くりかえします。「あ、い、う」です。','Hoe herhaalt de persoon de klanken?','langzaam','zonder luisteren','door te schrijven'],
        ['ゆっくり ぶん を よみます。もういちど よみます。','Hoe leest de persoon de zin?','rustig','alleen in gedachten kiezen','zonder herhaling']]],
      ['くりかえします',[
        ['おと は「あ」です。「あ」を くりかえします。','Wat wordt herhaald?','de klank a','de klank i','de klank u'],
        ['ことば は「ねこ」です。「ねこ」を くりかえします。','Welk woord wordt herhaald?','ねこ','いぬ','ほん'],
        ['ぶん は「みず を のみます」です。ぶん を くりかえします。','Wat herhaalt de persoon?','de hele zin','alleen de prijs','alleen een teken']]],
      ['はじめます',[
        ['ごぜん に れんしゅう を はじめます。ごご に ほん を よみます。','Wanneer begint de oefening?','in de voormiddag','in de namiddag','om twaalf uur'],
        ['ページ 1 の もんだい を はじめます。','Waarmee begint de persoon?','de opgave op pagina 1','het antwoord op pagina 2','een treinreis'],
        ['うち で れんしゅう を はじめます。おんせい の ことば を くりかえします。','Waar begint de persoon met oefenen?','thuis','op het station','in de winkel']]]
    ],'ごぜん に れんしゅう を はじめます。おんせい を ゆっくり きいてください。おんせい の ことば は「ねこ」です。おと は「ね」です。「ねこ」を もういちど くりかえします。',[
      ['Wanneer begint de oefening?','in de voormiddag','in de namiddag','om twaalf uur'],
      ['Welk woord hoor je?','ねこ','いぬ','さかな'],
      ['Wat wordt herhaald?','het woord ねこ','de prijs','het antwoord ほん']
    ]),
    B:part('l11-home-3','B',['うめてください かいてください まる'],[
      ['うめてください',[
        ['くうらん を うめてください。ことば は「パン」です。','Wat moet in het open vak?','パン','ねこ','みず'],
        ['ぶん：これは ＿＿ です。ことば は「ほん」です。うめてください。','Welke zin maak je af?','これは ほん です。','これは ねこ です。','これは みず です。'],
        ['ページ 3 の くうらん を うめてください。','Waar moet je iets invullen?','pagina 3','pagina 1','pagina 2']]],
      ['かいてください',[
        ['こたえ を かいてください。こたえ は「みず」です。','Welk antwoord wordt gevraagd?','みず','パン','ねこ'],
        ['もじ を かいてください。もじ は あ です。','Welk teken vraagt de opdracht?','あ','い','う'],
        ['ことば を かいてください。ことば は「ほん」です。','Welk woord moet op de antwoordplek?','ほん','ねこ','パン']]],
      ['まる',[
        ['きごう は まる ○ です。こたえ は ただしい です。','Welk symbool is まる?','○','×','→'],
        ['ページ 2 の まる は みぎ です。','Waar staat de cirkel op pagina 2?','rechts','links','boven'],
        ['まる ○ と × が あります。まる を えらびます。','Welk teken wordt gekozen?','○','×','→']]]
    ],'ページ 3 を 見ます。くうらん は「これは ＿＿ です」です。おんせい の ことば は「パン」です。くうらん を うめてください。こたえ を かいてください。きごう は まる ○ です。',[
      ['Welke pagina bekijkt de persoon?','pagina 3','pagina 1','pagina 2'],
      ['Wat hoort in het open vak?','パン','みず','ねこ'],
      ['Welk symbool staat onderaan?','een cirkel','een kruis','een pijl']
    ],{wordId:id('みます'),firstTaughtLessonId:'l4-7',form:'見ます',characters:[{character:'見',meaning:'zien / kijken',reading:'み'}],note:'Het bekende みます verschijnt als 見ます. 見 draagt hier de lezing み; ます blijft kana.'})
  };
  lessons['l11-home-4']={
    A:part('l11-home-4','A',['じゅんばん ならべます さいしょ','つぎ おわり かくにん'],[
      ['じゅんばん',[
        ['じゅんばん：パン → みず → コーヒー。','Wat staat op de tweede plaats?','water','brood','koffie'],
        ['じゅんばん：せつめい → もんだい → こたえ。','Wat komt na de uitleg?','de opgave','het antwoord','de prijs'],
        ['じゅんばん：あ → い → う。','Wat staat als laatste?','う','あ','い']]],
      ['ならべます',[
        ['ことば を ならべます。ねこ → いぬ → さかな です。','Wat zet de persoon in volgorde?','woorden','prijzen','pagina’s'],
        ['もじ を ならべます。あ → い → う です。','Welke volgorde maakt de persoon?','あ → い → う','う → い → あ','い → あ → う'],
        ['ほん を ならべます。ページ 1 → ページ 2 → ページ 3 です。','Wat wordt geordend?','boeken','drankjes','dieren']]],
      ['さいしょ',[
        ['さいしょ に せつめい を よみます。つぎ に こたえ を えらびます。','Wat doet de persoon eerst?','de uitleg lezen','het antwoord kiezen','de prijs bekijken'],
        ['じゅんばん：さいしょ は ねこ です。つぎ は いぬ です。','Welk dier staat eerst?','kat','hond','vis'],
        ['さいしょ の ページ は 1 です。','Welke pagina komt eerst?','pagina 1','pagina 2','pagina 3']]],
      ['つぎ',[
        ['さいしょ は パン です。つぎ は みず です。','Wat komt na brood?','water','koffie','een boek'],
        ['ページ 1 を よみます。つぎ は ページ 2 です。','Welke pagina komt hierna?','pagina 2','pagina 1','pagina 3'],
        ['さいしょ に ぶん を よみます。つぎ に こたえ を えらびます。','Wat gebeurt na het lezen?','een antwoord kiezen','water drinken','slapen']]],
      ['おわり',[
        ['れんしゅう は おわり です。こたえ は ただしい です。','Wat is afgelopen?','de oefening','de treinreis','het ontbijt'],
        ['じゅんばん：さいしょ は あ。つぎ は い。おわり は う。','Welk teken staat aan het einde?','う','あ','い'],
        ['ページ 3 で おわり です。ページ 3 の こたえ は「ほん」です。','Waar eindigt de oefening?','pagina 3','pagina 1','pagina 2']]],
      ['かくにん',[
        ['こたえ を かくにん します。「ねこ」は ただしい です。','Wat wordt gecontroleerd?','het antwoord','het geluid','de prijs'],
        ['ページ を かくにん します。ページ 2 です。','Welke pagina wordt gecontroleerd?','pagina 2','pagina 1','pagina 3'],
        ['じゅんばん を かくにん します。さいしょ は ほん、つぎ は ざっし です。','Wat komt na het boek?','het tijdschrift','de kaart','het water']]]
    ],'れんしゅう の じゅんばん を かくにん します。さいしょ に せつめい を よみます。つぎ に ことば を ならべます。じゅんばん は ほん → ざっし → ちず です。こたえ を かくにん します。これで おわり です。',[
      ['Wat gebeurt als eerste?','de uitleg lezen','de woorden ordenen','de oefening afsluiten'],
      ['Wat komt na ざっし?','ちず','ほん','みず'],
      ['Wat gebeurt na het ordenen?','het antwoord controleren','de audio beginnen','opnieuw naar pagina 1 gaan']
    ]),
    B:part('l11-home-4','B',['りょこう じゅんび ひこうき'],[
      ['りょこう',[
        ['りょこう に いきます。','Wat gaat de persoon doen?','op reis gaan','naar school gaan','thuis lezen'],
        ['りょこう で でんしゃ に のります。','Welk vervoer gebruikt de persoon op reis?','de trein','de bus','de taxi'],
        ['ともだち と りょこう に いきます。','Met wie gaat de persoon op reis?','een vriend','de docent','de chauffeur']]],
      ['じゅんび',[
        ['りょこう の じゅんび を はじめます。ちず は ここ です。','Waarvoor begint de voorbereiding?','een reis','een oefening','het ontbijt'],
        ['じゅんび：ちず と ほん。ほん と ちず を かくにん します。','Wat controleert de persoon naast de kaart?','een boek','water','een spel'],
        ['ごぜん に りょこう の じゅんび を します。ごご に ほん を よみます。','Wanneer bereidt de persoon de reis voor?','in de voormiddag','in de namiddag','om twaalf uur']]],
      ['ひこうき',[
        ['ひこうき で りょこう に いきます。','Hoe reist de persoon?','met het vliegtuig','met de trein','met de bus'],
        ['ことば の じゅんばん は でんしゃ → ひこうき です。','Welk vervoermiddel staat als tweede?','het vliegtuig','de trein','de taxi'],
        ['ひこうき の ほん を よみます。しゃしん は ひこうき です。','Wat staat op de foto in het boek?','een vliegtuig','een trein','een bus']]]
    ],'ともだち と りょこう に 行きます。ごぜん に じゅんび を はじめます。ほん と ちず を かくにん します。ひこうき で いきます。こたえ の じゅんばん は ちず → ほん → ひこうき です。',[
      ['Met wie gaat de persoon op reis?','een vriend','de docent','de chauffeur'],
      ['Wat controleert de persoon naast de kaart?','het boek','de game','het water'],
      ['Hoe reizen de vrienden?','met het vliegtuig','met de trein','met de taxi']
    ],{wordId:id('いきます'),firstTaughtLessonId:'l4-9',form:'行きます',characters:[{character:'行',meaning:'gaan',reading:'い'}],note:'いきます ken je als gaan. In 行きます lees je 行 als い; きます blijft kana. Andere lezingen zijn nu geen leerdoel.'})
  };

  // Each target has three distinct situations and three exercise formats.
  // The token multiset is exact: repeated particles stay separately tappable.
  const formats={
    'しつもん':['vraag','しつもん は これ です。','De vraag is deze.'],
    'こたえ':['antwoord','こたえ は ここ です。','Het antwoord is hier.'],
    'えらびます':['kiezen','こたえ を えらびます。','Ik kies het antwoord.'],
    'もんだい':['opgave','もんだい は ここ です。','De opgave staat hier.'],
    'れんしゅう':['oefening','うち で れんしゅう を します。','Ik doe thuis een oefening.'],
    'せつめい':['uitleg','せつめい を よみます。','Ik lees de uitleg.'],
    'ただしい':['juist','こたえ は ただしい です。','Het antwoord is juist.'],
    'まちがい':['fout','これは まちがい です。','Dit is een fout.'],
    'もういちど':['nog een keer','もういちど こたえ を えらびます。','Ik kies nog een keer het antwoord.'],
    'ぶん':['zin','ぶん を よみます。','Ik lees de zin.'],
    'ことば':['woord','ことば は パン です。','Het woord is brood.'],
    'いみ':['betekenis','ことば の いみ を みつけます。','Ik vind de betekenis van het woord.'],
    'みつけます':['vinden','こたえ を みつけます。','Ik vind het antwoord.'],
    'もじ':['schriftteken','もじ は あ です。','Het schriftteken is a.'],
    'ページ':['pagina','ページ 2 を よみます。','Ik lees pagina 2.'],
    'しるし':['markering','しるし は ここ です。','De markering is hier.'],
    'くうらん':['open vak','くうらん の こたえ は ほん です。','Het antwoord voor het open vak is boek.'],
    'きごう':['symbool','きごう は これ です。','Het symbool is dit.'],
    'きいてください':['luister alsjeblieft','おんせい を きいてください。','Luister naar de audio, alsjeblieft.'],
    'おと':['geluid','おと は あ です。','De klank is a.'],
    'おんせい':['audio','おんせい の ことば は ねこ です。','Het woord in de audio is kat.'],
    'ゆっくり':['langzaam','ゆっくり ぶん を よみます。','Ik lees de zin langzaam.'],
    'くりかえします':['herhalen','ことば を くりかえします。','Ik herhaal het woord.'],
    'はじめます':['beginnen','れんしゅう を はじめます。','Ik begin de oefening.'],
    'うめてください':['vul alsjeblieft in','くうらん を うめてください。','Vul het open vak in, alsjeblieft.'],
    'かいてください':['schrijf alsjeblieft','こたえ を かいてください。','Schrijf het antwoord, alsjeblieft.'],
    'まる':['cirkel','きごう は まる です。','Het symbool is een cirkel.'],
    'じゅんばん':['volgorde','ことば の じゅんばん を かくにん します。','Ik controleer de volgorde van de woorden.'],
    'ならべます':['in volgorde zetten','ことば を ならべます。','Ik zet de woorden in volgorde.'],
    'さいしょ':['eerst','さいしょ に ぶん を よみます。','Eerst lees ik de zin.'],
    'つぎ':['daarna','つぎ に こたえ を えらびます。','Daarna kies ik het antwoord.'],
    'おわり':['einde','これで おわり です。','Hiermee is het klaar.'],
    'かくにん':['controle','こたえ を かくにん します。','Ik controleer het antwoord.'],
    'りょこう':['reis','ともだち と りょこう に いきます。','Ik ga met een vriend op reis.'],
    'じゅんび':['voorbereiding','りょこう の じゅんび を はじめます。','Ik begin met de reisvoorbereiding.'],
    'ひこうき':['vliegtuig','ひこうき で りょこう に いきます。','Ik ga met het vliegtuig op reis.']
  };
  for(const lesson of Object.values(lessons))for(const module of [lesson.A,lesson.B]){
    const targets=module.wordGroups.flat();
    for(const wordId of targets){
      const form=wordId.slice(6),items=module.context.filter(item=>item.wordId===wordId);
      const [meaning,answer,prompt]=formats[form];
      items[0].kind='choice';
      const other=targets.filter(candidate=>candidate!==wordId).slice(0,2).map(candidate=>formats[candidate.slice(6)][1]);
      Object.assign(items[1],{kind:'choice',prompt:'Welke Japanse zin past bij: “'+prompt+'”',answer,choices:[answer,...other],text:'Kies de zin die deze situatie beschrijft.'});
      Object.assign(items[2],{kind:'build',prompt,answer:answer.replace(/。$/,''),choices:answer.replace(/。$/,'').split(' ')});
    }
  }

  // Alternate narratives change the facts, not just the answer order.
  const alternateStories={
    'l11-home-1':{
      A:['がっこう で れんしゅう を します。せつめい を よみます。もんだい は「これは なん です か」です。これは さかな です。こたえ は「さかな」です。さかな を えらびます。',[
        ['Waar oefent de persoon?','op school','thuis','in de trein'],['Wat is dit volgens de tekst?','een vis','een kat','een boek'],['Wat leest de persoon?','de uitleg','de prijs','het antwoord']]],
      B:['私 は れんしゅう を します。これは ほん です。こたえ は「パン」です。まちがい です。もういちど えらびます。「ほん」は ただしい です。',[
        ['Wie oefent hier?','ik','de docent','de chauffeur'],['Welk eerste antwoord is fout?','パン','ほん','ねこ'],['Wat is het juiste antwoord?','ほん','パン','ねこ']]]},
    'l11-home-2':{
      A:['ページ 3 に ぶん が あります。「みず を のみます」です。ことば は「みず」です。ページ 1 に いみ が あります。いみ は water です。もじ「み」を みつけます。',[
        ['Waar staat de zin?','pagina 3','pagina 1','pagina 2'],['Wat betekent het woord?','water','brood','koffie'],['Welk teken vindt de persoon?','み','ず','す']]],
      B:['ページ 1 を 読みます。ぶん は「これは ＿＿ です」です。くうらん の こたえ は「ねこ」です。しるし は → です。きごう は → です。こたえ は みぎ です。',[
        ['Welke pagina leest de persoon?','pagina 1','pagina 2','pagina 3'],['Wat hoort in het open vak?','ねこ','ほん','みず'],['Welke richting geeft de markering aan?','rechts','links','omhoog']]]},
    'l11-home-3':{
      A:['ごご に れんしゅう を はじめます。おんせい を ゆっくり きいてください。ことば は「いぬ」です。おと は「い」です。「いぬ」を もういちど くりかえします。',[
        ['Wanneer begint de oefening?','in de namiddag','in de voormiddag','om twaalf uur'],['Welk woord hoor je?','いぬ','ねこ','さかな'],['Welk geluid noemt de tekst?','i','a','u']]],
      B:['ページ 1 を 見ます。くうらん は「これは ＿＿ です」です。おんせい の ことば は「さかな」です。くうらん を うめてください。こたえ を かいてください。まる ○ は ひだり です。',[
        ['Welke pagina bekijkt de persoon?','pagina 1','pagina 2','pagina 3'],['Wat hoort in het open vak?','さかな','パン','みず'],['Waar staat de cirkel?','links','rechts','boven']]]},
    'l11-home-4':{
      A:['れんしゅう の じゅんばん を かくにん します。さいしょ に ぶん を よみます。つぎ に ことば を ならべます。じゅんばん は ちず → ほん → ざっし です。こたえ を かくにん します。これで おわり です。',[
        ['Wat leest de persoon als eerste?','de zin','de prijs','het antwoord'],['Wat staat als tweede?','ほん','ちず','ざっし'],['Wat controleert de persoon na het ordenen?','het antwoord','het geluid','de foto']]],
      B:['かぞく と りょこう に 行きます。ごご に じゅんび を はじめます。ほん と ちず を かくにん します。ひこうき で いきます。ことば の じゅんばん は ほん → ひこうき → ちず です。',[
        ['Met wie gaat de persoon op reis?','familie','een vriend','de docent'],['Wanneer begint de voorbereiding?','in de namiddag','in de voormiddag','om twaalf uur'],['Wat staat na ひこうき?','ちず','ほん','でんしゃ']]]}
  };
  for(const [lessonId,parts] of Object.entries(alternateStories))for(const [partKey,[text,questions]] of Object.entries(parts)){
    lessons[lessonId][partKey].lessonTest.variants=[{text,questions:questions.map(q=>question(...q))}];
  }
  const provenance={
    constraint:'40 historische doel-ID’s bevatten één bekende leesvorm (よんでください bij よみます). Van 39 eerste woordintroducties passen er 36 in 4 × (6 + 3). Drie surpluswoorden blijven expliciet bewaard; niets is automatisch verworven.',
    deferredVocabulary:[
      {wordId:id('レベル'),sourceLessonId:'l11-home-1',sourceIntroducedAt:'11-1-A',proposal:'Optionele expliciete app-oriëntatie buiten de 36 verplichte woorden. Zichtbaarheid in de interface is geen bewijs van verwerving.'},
      {wordId:id('レッスン'),sourceLessonId:'l11-home-1',sourceIntroducedAt:'11-1-A',proposal:'Optionele expliciete app-oriëntatie; bestaand ID en oude resultaten behouden. Niet stil als geleerd markeren.'},
      {wordId:id('タイトル'),sourceLessonId:'l11-home-2',sourceIntroducedAt:'11-2-B',proposal:'Later apart introduceren in een leeskaart-context; historische woordbron en audio-ID behouden. Geen verplichte nieuwe toets in 11.5.'},
    ],
    knownForms:[{wordId:id('よんでください'),canonicalWordId:id('よみます'),firstTaughtLessonId:'l4-8',sourceLessonId:'l11-home-2',use:'Bekende leeshandeling als beleefde opdracht herkennen; geen nieuw woordslot en geen nieuwe verwerving.'}],
    reassignments:[
      {wordId:id('せつめい'),from:'11-2-A',to:'11-1-A'},
      {wordId:id('くうらん'),from:'11-3-B',to:'11-2-B'},
      {wordId:id('きごう'),from:'11-3-B',to:'11-2-B'},
      {wordId:id('はじめます'),from:'11-4-B',to:'11-3-A'},
      {wordId:id('もんだい'),from:'11-1-B',to:'11-1-A'},
      {wordId:id('れんしゅう'),from:'11-1-B',to:'11-1-A'},
      {wordId:id('もじ'),from:'11-2-B',to:'11-2-A'},
      {wordId:id('ページ'),from:'11-2-B',to:'11-2-A'},
      {wordId:id('かくにん'),from:'11-4-B',to:'11-4-A'}
    ],
    integration:'L11.5 receives no new word IDs. Existing story IDs, recorded audio IDs, vocabulary IDs and historical acquisition must remain intact. Newly written contexts need their own validated audio coverage; do not attach an unrelated old recording.'
  };
  const api={lessons,vocabulary,provenance};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  else root.LanguageJourneyThematicLevel11Modules=api;
})(typeof globalThis!=='undefined'?globalThis:this);
