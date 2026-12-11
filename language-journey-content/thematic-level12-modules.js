(function(root){
  'use strict';
  // Authoring data only. Keep the existing l12-* reading, exercise and audio IDs.
  // First-introduction changes for the staged merger (never unlearn existing profiles):
  // - ぜんぶ: 12-5-A -> 12-1-B; ちかい: 15-2-B -> 12-4-B.
  // - つきます is the canonical lexeme of legacy つきました, not a second W item in L13.
  // - Spread あんないばん / ひょうじ / ゆうどう into later, explicitly authored contexts.
  // - Keep すすめます and ひこうじょう as historical/searchable entries, not new targets here.
  // - New L12.5 integrates known くうこう rather than introducing its near-synonym ひこうじょう.
  // Original L12.1-B labels (あんないばん / ひょうじ), L12.2-B ゆうどう and L12.5
  // ひこうじょう are legacy sources, not suitable as mandatory new-route assessments.
  // Sources checked for the spelling/meaning layer:
  // https://marugoto.jpf.go.jp/assets/docs/download/elementary1_c/MarugotoElementary1CompetencesKanjiList.pdf (人)
  // https://marugoto.jpf.go.jp/assets/docs/download/pre_intermediate/MarugotoPre-IntermediateKanjiList.pdf (空港)
  // https://www.hirogaru-nihongo.jpf.go.jp/suizokukan/kanji/iriguchi/ (入口)
  // https://imidas.jp/kojiten/detail/W-19-0-441-06.html (出口)
  // https://www.kanjipedia.jp/kanji/0002276300 (港)
  // https://www.kanjipedia.jp/kotoba/0004440500 (待合: waiting and its place)

  const q=(prompt,answer,...wrong)=>({prompt,answer,choices:[answer,...wrong]});
  // Every row is authored: three different, short situations per target, not a
  // bare-word translation quiz renamed "Context". The shared UI shuffles choices.
  function trio(wordId,understand,recognize,build){
    const [text,prompt,answer,...wrong]=understand;
    const [nl,jp,...jpWrong]=recognize;
    const [task,sentence,...extra]=build,tokens=sentence.split(' ');
    return[
      {wordId,text,...q(prompt,answer,...wrong),kind:'understand'},
      {wordId,text:'',...q(nl,jp,...jpWrong),kind:'recognize'},
      {wordId,text:'',prompt:'Maak: '+task,answer:sentence,choices:[...tokens.slice(2),...tokens.slice(0,2),...extra],kind:'build'}
    ];
  }
  const test=(text,...questions)=>({text,questions});
  const lessons={
    'l12-1':{
      A:{
        wordGroups:[['vocab-くうこう','vocab-ターミナル','vocab-とうちゃく'],['vocab-つきます','vocab-いりぐち','vocab-でぐち']],
        context:[
          ...trio('vocab-くうこう',
            ['ここ は くうこう です。','Waar is de spreker?','Op de luchthaven','Op school','Thuis'],
            ['De luchthaven is daar.','くうこう は あそこ です。','がっこう は あそこ です。','くうこう は ここ です。'],
            ['Ik ga naar de luchthaven.','わたし は くうこう に いきます。','がっこう','を']),
          ...trio('vocab-ターミナル',
            ['ターミナル は 2 です。','Welk terminalnummer staat hier?','2','1','3'],
            ['De terminal is rechts.','ターミナル は みぎ です。','ターミナル は ひだり です。','くうこう は みぎ です。'],
            ['Dit is de terminal.','ここ は ターミナル です。','くうこう','に']),
          ...trio('vocab-とうちゃく',
            ['とうちゃく は ごご 2じ です。','Wat gebeurt er om twee uur in de middag?','De aankomst','De les','Het eten'],
            ['De aankomst is om tien uur in de ochtend.','とうちゃく は ごぜん 10じ です。','とうちゃく は ごご 10じ です。','とうちゃく は ごぜん 2じ です。'],
            ['De aankomst is om drie uur.','とうちゃく は 3じ です。','2じ','に']),
          ...trio('vocab-つきます',
            ['わたし は くうこう に つきます。','Wat doet de spreker?','Aankomen op de luchthaven','De luchthaven bekijken','Naar school gaan'],
            ['Mijn familie komt om twee uur aan.','かぞく は 2じ に つきます。','かぞく は 2じ に いきます。','かぞく は 3じ に つきます。'],
            ['Ik kom om drie uur aan.','わたし は 3じ に つきます。','いきます。','を']),
          ...trio('vocab-いりぐち',
            ['いりぐち は ひだり です。','Wat vind je links?','De ingang','De uitgang','De terminal'],
            ['De ingang is hier.','いりぐち は ここ です。','でぐち は ここ です。','いりぐち は あそこ です。'],
            ['De ingang is rechts.','いりぐち は みぎ です。','ひだり','を']),
          ...trio('vocab-でぐち',
            ['でぐち は ターミナル の みぎ です。','Aan welke kant van de terminal is de uitgang?','Rechts van de terminal','Links van de terminal','Boven de terminal'],
            ['Ik ga naar de uitgang.','わたし は でぐち に いきます。','わたし は いりぐち に いきます。','わたし は でぐち を みます。'],
            ['De uitgang is daar.','でぐち は あそこ です。','ここ','に'])
        ],
        lessonTest:test(
          'わたし は くうこう に つきます。ここ は とうちゃく ターミナル です。ターミナル は 2 です。いりぐち は ひだり です。でぐち は みぎ です。わたし は でぐち に いきます。',
          q('In welke terminal komt de spreker aan?','Terminal 2','Terminal 1','Terminal 3'),
          q('Welke kant gaat de spreker op naar de uitgang?','Rechts','Links','Omhoog'),
          q('Wat ligt links?','De ingang','De uitgang','De school'))
      },
      B:{
        wordGroups:[['vocab-country-japan','vocab-あんないじょ','vocab-ぜんぶ']],
        kanji:{wordId:'vocab-ひと',firstTaughtLessonId:'l4-3',form:'人',characters:[{character:'人',meaning:'mens / persoon',reading:'ひと',source:'https://marugoto.jpf.go.jp/assets/docs/download/elementary1_c/MarugotoElementary1CompetencesKanjiList.pdf'}],note:'ひと ken je al: een persoon. 人 is hetzelfde woord in een nieuw schriftbeeld. De twee lijnen kunnen je helpen een staande persoon te herkennen.'},
        context:[
          ...trio('vocab-country-japan',
            ['ここ は にほん の くうこう です。','In welk land is deze luchthaven?','Japan','Dat staat niet in de zin','Bij de school'],
            ['Mijn familie gaat naar Japan.','かぞく は にほん に いきます。','かぞく は がっこう に いきます。','わたし は にほん に いきます。'],
            ['Ik kom in Japan aan.','わたし は にほん に つきます。','いきます。','を']),
          ...trio('vocab-あんないじょ',
            ['あんないじょ の 人 と でぐち を かくにん します。','Met wie controleert de spreker waar de uitgang is?','Met iemand van de informatiebalie','Met een familielid','Met een vriend'],
            ['De informatiebalie is links.','あんないじょ は ひだり です。','あんないじょ は みぎ です。','でぐち は ひだり です。'],
            ['Ik ga naar de informatiebalie.','わたし は あんないじょ に いきます。','でぐち','を']),
          ...trio('vocab-ぜんぶ',
            ['とうちゃく、いりぐち、でぐち。ぜんぶ よみます。','Welke van de drie woorden leest de spreker?','Alle drie','Alleen het eerste','Alleen het laatste'],
            ['Ik bekijk alles.','ぜんぶ みます。','もういちど みます。','ゆっくり よみます。'],
            ['Ik lees alles.','ぜんぶ よみます。','みます。','もういちど'])
        ],
        lessonTest:test(
          'ここ は にほん の くうこう です。あんないじょ は ひだり です。わたし は あんないじょ に いきます。あんないじょ の 人 と でぐち を かくにん します。とうちゃく、いりぐち、でぐち。ぜんぶ よみます。',
          q('Waar gaat de spreker naartoe om de uitgang te controleren?','Naar de informatiebalie links','Naar de terminal rechts','Naar school'),
          q('In welk land speelt dit zich af?','Japan','Dat staat niet in de tekst','Bij de familie thuis'),
          q('Hoeveel van de drie genoemde woorden leest de spreker?','Alle drie','Alleen aankomst','Alleen uitgang'))
      }
    },
    'l12-2':{
      A:{
        wordGroups:[['vocab-にゅうこく','vocab-てつづき','vocab-パスポート'],['vocab-すすみます','vocab-ならびます','vocab-こちら']],
        context:[
          ...trio('vocab-にゅうこく',
            ['にゅうこく は こちら です。','Waarvoor moet je deze kant op?','Voor de binnenkomstcontrole','Voor de uitgang','Voor de les'],
            ['De binnenkomstcontrole is rechts.','にゅうこく は みぎ です。','にゅうこく は ひだり です。','あんないじょ は みぎ です。'],
            ['De binnenkomstcontrole is hier.','にゅうこく は ここ です。','でぐち','に']),
          ...trio('vocab-てつづき',
            ['にゅうこく の てつづき は ここ です。','Wat gebeurt op deze plek?','De procedure voor binnenkomst','De aankomst van het vliegtuig','De les begint'],
            ['Ik controleer de procedure.','てつづき を かくにん します。','パスポート を かくにん します。','てつづき を よみます。'],
            ['De procedure is deze kant op.','てつづき は こちら です。','あそこ','を']),
          ...trio('vocab-パスポート',
            ['パスポート を かくにん します。','Wat controleert de spreker?','Het paspoort','De ingang','Het antwoord'],
            ['Dit is mijn paspoort.','これ は わたし の パスポート です。','これ は ともだち の パスポート です。','ここ は にゅうこく です。'],
            ['Ik bekijk het paspoort.','パスポート を みます。','てつづき','に']),
          ...trio('vocab-すすみます',
            ['ゆっくり すすみます。','Hoe gaat de spreker verder?','Langzaam','Rechtdoor','Opnieuw'],
            ['Ik ga rechtdoor verder.','まっすぐ すすみます。','ゆっくり すすみます。','ここ で ならびます。'],
            ['Ik ga langzaam verder.','ゆっくり すすみます。','もういちど','ならびます。']),
          ...trio('vocab-ならびます',
            ['わたし は ここ で ならびます。','Wat doet de spreker hier?','In de rij staan','Naar de uitgang gaan','Het paspoort lezen'],
            ['Mijn familie staat daar in de rij.','かぞく は あそこ で ならびます。','かぞく は ここ で ならびます。','わたし は あそこ で ならびます。'],
            ['Ik sta hier in de rij.','わたし は ここ で ならびます。','あそこ','を']),
          ...trio('vocab-こちら',
            ['パスポート は こちら です。','Waar wordt het paspoort aangewezen?','Deze kant op','Daar verderop','Buiten'],
            ['De ingang is deze kant op.','いりぐち は こちら です。','でぐち は こちら です。','いりぐち は あそこ です。'],
            ['De terminal is deze kant op.','ターミナル は こちら です。','あそこ','を'])
        ],
        lessonTest:test(
          'こちら は にゅうこく てつづき です。パスポート を かくにん します。わたし は ここ で ならびます。かぞく も ここ で ならびます。ゆっくり すすみます。',
          q('Waarvoor staat de spreker in de rij?','Voor de binnenkomstprocedure','Voor een les','Voor de uitgang'),
          q('Wat wordt gecontroleerd?','Het paspoort','De terminal','De familie'),
          q('Hoe gaat de spreker verder?','Langzaam','Opnieuw','Naar buiten'))
      },
      B:{
        wordGroups:[['vocab-ゆか','vocab-にもつ','vocab-あと']],
        kanji:{wordId:'vocab-くうこう',firstTaughtLessonId:'l12-1',form:'空港',characters:[{character:'空',meaning:'lucht / hemel',reading:'くう',source:'https://marugoto.jpf.go.jp/assets/docs/download/pre_intermediate/MarugotoPre-IntermediateKanjiList.pdf'},{character:'港',meaning:'haven',reading:'こう',source:'https://www.kanjipedia.jp/kanji/0002276300'}],note:'くうこう heb je in de vorige les gebruikt: luchthaven. 空 (lucht) en 港 (haven) vormen samen een haven voor de luchtvaart. Links in 港 staat 氵, de compacte watervorm van 水: een herkenningshaakje voor een haven. Je leert hier alleen de lezingen くう en こう in dit woord.'},
        context:[
          ...trio('vocab-ゆか',
            ['空港 の ゆか を みます。','Waar kijkt de spreker naar?','Naar de vloer van de luchthaven','Naar het paspoort','Naar de ingang'],
            ['De bagage staat op de vloer.','にもつ は ゆか の うえ です。','にもつ は ゆか の した です。','パスポート は ゆか の うえ です。'],
            ['Ik bekijk de vloer.','ゆか を みます。','パスポート','に']),
          ...trio('vocab-にもつ',
            ['わたし の にもつ は あそこ です。','Wat wijst de spreker aan?','De eigen bagage','Het paspoort van een vriend','De ingang'],
            ['De bagage is rechts.','にもつ は みぎ です。','にもつ は ひだり です。','にゅうこく は みぎ です。'],
            ['Dit is mijn bagage.','これ は わたし の にもつ です。','パスポート','を']),
          ...trio('vocab-あと',
            ['てつづき の あと、にもつ を みます。','Wanneer bekijkt de spreker de bagage?','Na de procedure','Voor de procedure','Dat staat niet in de zin'],
            ['Na de aankomst ga ik naar de informatiebalie.','とうちゃく の あと、あんないじょ に いきます。','とうちゃく の あと、でぐち に いきます。','てつづき の あと、あんないじょ に いきます。'],
            ['Na de procedure ga ik naar de uitgang.','てつづき の あと、 でぐち に いきます。','いりぐち','を'])
        ],
        lessonTest:test(
          '空港 の ゆか を みます。にゅうこく は みぎ です。にもつ は ひだり です。わたし は てつづき の あと、ひだり に すすみます。わたし の にもつ を かくにん します。',
          q('Welke kant gaat de spreker op na de procedure?','Links, naar de bagage','Rechts, naar de binnenkomstcontrole','Omhoog, naar de terminal'),
          q('Waar kijkt de spreker aan het begin naar?','Naar de vloer van de luchthaven','Naar de tas','Naar het paspoort'),
          q('Wat controleert de spreker na de procedure?','De eigen bagage','Een lesantwoord','De informatiebalie'))
      }
    },
    'l12-3':{
      A:{
        wordGroups:[['vocab-ベルト','vocab-ばんごう','vocab-ばん'],['vocab-うけとります','vocab-かばん','vocab-おおきい']],
        context:[
          ...trio('vocab-ベルト',
            ['にもつ は ベルト の うえ です。','Waar is de bagage?','Op de bagageband','Onder de bagageband','Bij de informatiebalie'],
            ['De bagageband is rechts.','ベルト は みぎ です。','ベルト は ひだり です。','にもつ は みぎ です。'],
            ['Ik ga naar de bagageband.','わたし は ベルト に いきます。','あんないじょ','を']),
          ...trio('vocab-ばんごう',
            ['ベルト の ばんごう は 5 です。','Welk nummer heeft de band?','5','3','2'],
            ['Ik controleer het nummer.','ばんごう を かくにん します。','ベルト を かくにん します。','ばんごう を よみます。'],
            ['Het nummer is drie.','ばんごう は 3 です。','5','を']),
          ...trio('vocab-ばん',
            ['3ばん の ベルト に いきます。','Naar welke band gaat de spreker?','Band 3','Band 5','Band 2'],
            ['De bagage ligt op band twee.','にもつ は 2ばん の ベルト です。','にもつ は 3ばん の ベルト です。','パスポート は 2ばん の ベルト です。'],
            ['Dit is band vijf.','これ は 5ばん の ベルト です。','3ばん','に']),
          ...trio('vocab-うけとります',
            ['ベルト で にもつ を うけとります。','Wat doet de spreker bij de band?','De bagage in ontvangst nemen','De bagage bekijken','In de rij staan'],
            ['Ik neem mijn tas in ontvangst.','わたし の かばん を うけとります。','ともだち の かばん を うけとります。','わたし の かばん を みます。'],
            ['Ik neem de bagage in ontvangst.','にもつ を うけとります。','みます。','に']),
          ...trio('vocab-かばん',
            ['これ は ともだち の かばん です。','Van wie is deze tas?','Van een vriend','Van de spreker','Van de familie'],
            ['Mijn tas ligt daar.','わたし の かばん は あそこ です。','わたし の パスポート は あそこ です。','ともだち の かばん は あそこ です。'],
            ['Dit is mijn tas.','これ は わたし の かばん です。','ともだち','を']),
          ...trio('vocab-おおきい',
            ['わたし の かばん は おおきい です。','Wat weet je over de tas van de spreker?','Die is groot','Die ligt rechts','Die is van een vriend'],
            ['De bagage is groot.','にもつ は おおきい です。','にもつ は ここ です。','にもつ は あそこ です。'],
            ['Dit is een grote tas.','これ は おおきい かばん です。','パスポート','の'])
        ],
        lessonTest:test(
          'わたし は ベルト に いきます。ベルト の ばんごう は 5 です。5ばん の ベルト で にもつ を うけとります。わたし の かばん は おおきい です。かぞく の かばん も おおきい です。',
          q('Bij welke band haalt de spreker de bagage op?','Band 5','Band 2','Band 3'),
          q('Hoe herken je de tas van de spreker?','Het is een grote tas','Het is een kleine tas','Het is een paspoort'),
          q('Wat doet de spreker bij de band?','Bagage in ontvangst nemen','Een paspoort controleren','In de rij staan voor binnenkomst'))
      },
      B:{
        wordGroups:[['vocab-ちいさい','vocab-くろ','vocab-あか']],
        kanji:{wordId:'vocab-いりぐち',firstTaughtLessonId:'l12-1',form:'入口',characters:[{character:'入',meaning:'naar binnen gaan',reading:'いり',source:'https://www.hirogaru-nihongo.jpf.go.jp/suizokukan/kanji/iriguchi/'},{character:'口',meaning:'mond / opening',reading:'ぐち',source:'https://www.hirogaru-nihongo.jpf.go.jp/suizokukan/kanji/iriguchi/'}],note:'いりぐち ken je sinds de eerste luchthavenles: ingang. 入 wijst op naar binnen gaan; 口 is een opening. Samen is 入口 de opening waardoor je naar binnen gaat. In dit woord lees je 入 als いり en 口 als ぐち.'},
        context:[
          ...trio('vocab-ちいさい',
            ['わたし の かばん は ちいさい です。','Hoe herken je de tas van de spreker?','Het is een kleine tas','Het is een grote tas','Het is de tas van een vriend'],
            ['Dit is een kleine tas.','これ は ちいさい かばん です。','これ は おおきい かばん です。','これ は ちいさい パスポート です。'],
            ['Mijn tas is klein.','わたし の かばん は ちいさい です。','おおきい','を']),
          ...trio('vocab-くろ',
            ['くろ の かばん は 入口 の みぎ です。','Welke tas ligt rechts van de ingang?','De zwarte tas','De rode tas','De kleine tas'],
            ['Ik neem de zwarte tas in ontvangst.','くろ の かばん を うけとります。','あか の かばん を うけとります。','くろ の かばん を みます。'],
            ['Dit is de zwarte tas.','これ は くろ の かばん です。','あか','を']),
          ...trio('vocab-あか',
            ['あか の かばん は ともだち の かばん です。','Welke tas is van de vriend?','De rode tas','De zwarte tas','De grote tas'],
            ['De rode tas ligt daar.','あか の かばん は あそこ です。','くろ の かばん は あそこ です。','あか の かばん は ここ です。'],
            ['Ik bekijk de rode tas.','あか の かばん を みます。','くろ','に'])
        ],
        lessonTest:test(
          'にゅうこく てつづき の あと、入口 に いきます。ベルト は 入口 の みぎ です。わたし の かばん は くろ です。ちいさい かばん です。あか の かばん は ともだち の かばん です。わたし は くろ の かばん を うけとります。',
          q('Welke tas neemt de spreker mee?','De kleine zwarte tas','De rode tas van de vriend','Een grote rode tas'),
          q('Waar staat de bagageband?','Rechts van de ingang','Links van de ingang','Buiten'),
          q('Van wie is de rode tas?','Van de vriend','Van de spreker','Van de familie'))
      }
    },
    'l12-4':{
      A:{
        wordGroups:[['vocab-しゅうりょう','vocab-しゅっぱつ','vocab-ホテル'],['vocab-のりば','vocab-まどぐち','vocab-まちます']],
        context:[
          ...trio('vocab-しゅうりょう',
            ['にゅうこく の てつづき は しゅうりょう です。','Wat weet je over de binnenkomstprocedure?','Die is klaar','Die is om twee uur','Die is links'],
            ['De les is klaar.','レッスン は しゅうりょう です。','てつづき は しゅうりょう です。','レッスン は ここ です。'],
            ['De procedure is klaar.','てつづき は しゅうりょう です。','にゅうこく','を']),
          ...trio('vocab-しゅっぱつ',
            ['バス の しゅっぱつ は ごご 1じ です。','Wat gebeurt om één uur in de middag?','De bus vertrekt','De bus komt aan','De les begint'],
            ['Het vertrek is om twee uur.','しゅっぱつ は 2じ です。','とうちゃく は 2じ です。','しゅっぱつ は 3じ です。'],
            ['Het vertrek is om drie uur.','しゅっぱつ は 3じ です。','とうちゃく','に']),
          ...trio('vocab-ホテル',
            ['わたし は ホテル に いきます。','Waar gaat de spreker naartoe?','Naar het hotel','Naar de luchthaven','Naar school'],
            ['Het hotel is daar.','ホテル は あそこ です。','ホテル は ここ です。','くうこう は あそこ です。'],
            ['Mijn familie gaat naar het hotel.','かぞく は ホテル に いきます。','くうこう','を']),
          ...trio('vocab-のりば',
            ['バス の のりば は そと です。','Waar stap je in de bus?','Buiten','Binnen in de terminal','Bij de bagageband'],
            ['De taxistandplaats is rechts.','タクシー の のりば は みぎ です。','バス の のりば は みぎ です。','タクシー の のりば は ひだり です。'],
            ['De instapplek van de bus is hier.','バス の のりば は ここ です。','タクシー','を']),
          ...trio('vocab-まどぐち',
            ['まどぐち は でぐち の ひだり です。','Wat vind je links van de uitgang?','Het loket','De instapplek','Het hotel'],
            ['Ik ga naar het loket.','わたし は まどぐち に いきます。','わたし は のりば に いきます。','わたし は まどぐち を みます。'],
            ['Het loket is hier.','まどぐち は ここ です。','のりば','に']),
          ...trio('vocab-まちます',
            ['わたし は バス の のりば で まちます。','Wat doet de spreker bij de instapplek?','Wachten','De bagage ophalen','De procedure afronden'],
            ['Mijn vriend wacht hier.','ともだち は ここ で まちます。','かぞく は ここ で まちます。','ともだち は あそこ で まちます。'],
            ['Ik wacht hier.','わたし は ここ で まちます。','あそこ','に'])
        ],
        lessonTest:test(
          'にゅうこく の てつづき は しゅうりょう です。わたし は ホテル に いきます。まどぐち は でぐち の ひだり です。バス の のりば は そと です。バス の しゅっぱつ は ごご 1じ です。わたし は のりば で まちます。',
          q('Waar gaat de spreker uiteindelijk naartoe?','Naar het hotel','Naar school','Naar de binnenkomstcontrole'),
          q('Waar wacht de spreker op de bus?','Buiten bij de instapplek','Bij de bagageband','In de informatiebalie'),
          q('Hoe laat vertrekt de bus?','Om één uur in de middag','Om één uur in de ochtend','Om twee uur in de middag'))
      },
      B:{
        wordGroups:[['vocab-でむかえ','vocab-まちあい','vocab-ちかい']],
        kanji:{wordId:'vocab-でぐち',firstTaughtLessonId:'l12-1',form:'出口',characters:[{character:'出',meaning:'naar buiten gaan',reading:'で',source:'https://imidas.jp/kojiten/detail/W-19-0-441-06.html'},{character:'口',meaning:'mond / opening',reading:'ぐち',source:'https://www.hirogaru-nihongo.jpf.go.jp/suizokukan/kanji/iriguchi/'}],note:'でぐち ken je al: uitgang. 出 gaat over naar buiten gaan. 口 herken je uit 入口: een opening, hier gelezen als ぐち. Samen is 出口 de opening naar buiten. Alleen 出 is in deze les een nieuw teken; 口 blijft hetzelfde leeritem.'},
        context:[
          ...trio('vocab-でむかえ',
            ['でむかえ の 人 は 出口 の そと です。','Waar wacht degene die je komt ophalen?','Buiten de uitgang','Bij de bagageband','In de terminal'],
            ['De persoon die me komt ophalen is mijn vriend.','でむかえ の 人 は ともだち です。','でむかえ の 人 は かぞく です。','ともだち は あんないじょ の 人 です。'],
            ['De persoon die me komt ophalen is buiten.','でむかえ の 人 は そと です。','ここ','を']),
          ...trio('vocab-まちあい',
            ['まちあい は 出口 の みぎ です。','Waar is de wachtplek?','Rechts van de uitgang','Links van de uitgang','Bij de bagageband'],
            ['Ik wacht op de wachtplek.','わたし は まちあい で まちます。','わたし は まどぐち で まちます。','わたし は まちあい に いきます。'],
            ['De wachtplek is daar.','まちあい は あそこ です。','まどぐち','に']),
          ...trio('vocab-ちかい',
            ['バス の のりば は ちかい です。','Wat zegt de zin over de afstand naar de instapplek?','Die is dichtbij','Die is links','Die is op de luchthaven'],
            ['Het hotel is dichtbij.','ホテル は ちかい です。','まどぐち は ちかい です。','ホテル は みぎ です。'],
            ['De uitgang is dichtbij.','出口 は ちかい です。','まちあい','を'])
        ],
        lessonTest:test(
          'でむかえ の 人 は ともだち です。ともだち は 出口 の そと です。まちあい は 出口 の みぎ です。バス の のりば は ちかい です。わたし は まちあい で ともだち と あいます。',
          q('Wie komt de spreker ophalen?','Een vriend','Een familielid','Iemand van de informatiebalie'),
          q('Waar ontmoeten ze elkaar?','Op de wachtplek rechts van de uitgang','Bij de bagageband','In het hotel'),
          q('Wat is dichtbij?','De instapplek van de bus','Het hotel','De binnenkomstcontrole'))
      }
    }
  };

  lessons['l12-1'].A.lessonTest.variants=[test(
    'わたし は くうこう に つきます。とうちゃく は ごご 2じ です。ここ は ターミナル 1 です。いりぐち は みぎ です。でぐち は ひだり です。わたし は でぐち に いきます。',
    q('In welke terminal komt de spreker aan?','Terminal 1','Terminal 2','Terminal 3'),
    q('Welke kant gaat de spreker op naar de uitgang?','Links','Rechts','Omhoog'),
    q('Wanneer is de aankomst?','Om twee uur in de middag','Om twee uur in de ochtend','Om drie uur in de middag'))];
  lessons['l12-1'].B.lessonTest.variants=[test(
    'ここ は にほん の くうこう です。あんないじょ は みぎ です。あんないじょ の 人 と とうちゃく を かくにん します。とうちゃく は 3じ です。とうちゃく、いりぐち、でぐち。ぜんぶ よみます。',
    q('Waar is de informatiebalie?','Rechts','Links','Omhoog'),
    q('Hoe laat is de aankomst die wordt gecontroleerd?','Om drie uur','Om twee uur','Om één uur'),
    q('Hoeveel van de drie genoemde woorden leest de spreker?','Alle drie','Alleen aankomst','Alleen ingang'))];
  lessons['l12-2'].A.lessonTest.variants=[test(
    'にゅうこく の てつづき は みぎ です。こちら に すすみます。パスポート を かくにん します。かぞく は ここ で ならびます。わたし も ここ で ならびます。',
    q('Welke kant moet je op voor de procedure?','Rechts','Links','Naar buiten'),
    q('Wat wordt gecontroleerd?','Het paspoort','De ingang','De bagageband'),
    q('Wie staan hier in de rij?','De spreker en de familie','Alleen de familie','Alleen de spreker'))];
  lessons['l12-2'].B.lessonTest.variants=[test(
    '空港 の ゆか を みます。にもつ は みぎ です。にゅうこく は ひだり です。わたし は てつづき の あと、みぎ に すすみます。かぞく の にもつ を かくにん します。',
    q('Welke kant gaat de spreker op na de procedure?','Rechts, naar de bagage','Links, naar de binnenkomstcontrole','Omhoog, naar de terminal'),
    q('Waar kijkt de spreker aan het begin naar?','Naar de vloer van de luchthaven','Naar de tas','Naar het paspoort'),
    q('Van wie is de bagage die wordt gecontroleerd?','Van de familie','Van een vriend','Van de spreker'))];
  lessons['l12-3'].A.lessonTest.variants=[test(
    'わたし は かぞく と ベルト に いきます。ベルト の ばんごう は 3 です。3ばん の ベルト で かばん を うけとります。かぞく の かばん は おおきい です。わたし の かばん も おおきい です。',
    q('Bij welke band halen ze hun tassen op?','Band 3','Band 2','Band 5'),
    q('Van wie zijn de grote tassen?','Van de spreker en de familie','Alleen van de spreker','Alleen van de familie'),
    q('Wat doen ze bij de band?','Tassen in ontvangst nemen','Paspoorten controleren','In de rij staan voor binnenkomst'))];
  lessons['l12-3'].B.lessonTest.variants=[test(
    'にゅうこく てつづき の あと、入口 に いきます。ベルト は 入口 の ひだり です。わたし の かばん は あか です。ちいさい かばん です。くろ の かばん は ともだち の かばん です。わたし は あか の かばん を うけとります。',
    q('Welke tas neemt de spreker mee?','De kleine rode tas','De zwarte tas van de vriend','Een grote zwarte tas'),
    q('Waar staat de bagageband?','Links van de ingang','Rechts van de ingang','Buiten'),
    q('Van wie is de zwarte tas?','Van de vriend','Van de spreker','Van de familie'))];
  lessons['l12-4'].A.lessonTest.variants=[test(
    'にゅうこく の てつづき は しゅうりょう です。わたし は ホテル に いきます。まどぐち は でぐち の みぎ です。タクシー の のりば は そと です。タクシー の しゅっぱつ は ごぜん 9じ です。わたし は のりば で まちます。',
    q('Waar gaat de spreker uiteindelijk naartoe?','Naar het hotel','Naar school','Naar de binnenkomstcontrole'),
    q('Welk vervoer neemt de spreker?','Een taxi','Een bus','Een trein'),
    q('Hoe laat is het vertrek?','Om negen uur in de ochtend','Om negen uur in de avond','Om één uur in de middag'))];
  lessons['l12-4'].B.lessonTest.variants=[test(
    'でむかえ の 人 は かぞく です。かぞく は 出口 の そと です。まちあい は 出口 の ひだり です。ホテル は ちかい です。わたし は まちあい で かぞく と あいます。',
    q('Wie komt de spreker ophalen?','De familie','Een vriend','Iemand van de informatiebalie'),
    q('Waar ontmoeten ze elkaar?','Op de wachtplek links van de uitgang','Bij de bagageband','In het hotel'),
    q('Wat is dichtbij?','Het hotel','De instapplek van de bus','De binnenkomstcontrole'))];

  // Partial metadata patches for the existing catalog, never replacement records.
  const patches=[];
  for(const [lessonId,lesson] of Object.entries(lessons))for(const part of ['A','B']){
    const introducedAt=`12-${lessonId.split('-').at(-1)}-${part}`;
    for(const id of lesson[part].wordGroups.flat())patches.push({id,introducedAt,availableFrom:introducedAt,lessonId});
    if(part==='B'){
      const k=lesson.B.kanji;
      patches.push({id:k.wordId,kanjiForm:k.form,kanjiIntroducedAt:introducedAt,kanjiComponents:k.characters.map(character=>({...character})),dictionaryUsage:{note:k.note}});
    }
  }
  patches.push({id:'vocab-ちかい',partOfSpeech:'i-adjective',lessonMeaning:'dichtbij / op korte afstand'});
  patches.push({id:'vocab-まちあい',lessonMeaning:'wachtplek / wachtruimte',dictionaryUsage:{note:'待合 is wachten en ook de plek waar je wacht. In deze luchthavenles is het de wachtplek bij de uitgang. Een afgesproken ontmoeting heet niet automatisch まちあい; vergelijk later まちあわせ.'}});
  patches.push({id:'vocab-あと',lessonMeaning:'na / erna',dictionaryUsage:{note:'Na een zelfstandig naamwoord gebruik je の あと: てつづき の あと = na de procedure.'}});
  patches.push({id:'vocab-ベルト',lessonMeaning:{default:'band','l12-3':'bagageband'}});
  const byId=new Map();for(const patch of patches)byId.set(patch.id,{...byId.get(patch.id),...patch});
  const vocabulary=[...byId.values()];
  const api={lessons,vocabulary};
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.LanguageJourneyThematicLevel12Modules=api;
})(typeof globalThis!=='undefined'?globalThis:this);
