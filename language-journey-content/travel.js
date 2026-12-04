(function(root){
  'use strict';
  // Each source has two model lines and two comprehension questions (answer first).
  const vocabulary = {
  "せき": [
    "zitplaats",
    "seki"
  ],
  "まど": [
    "raam",
    "mado"
  ],
  "ていしょく": [
    "vast menu",
    "teishoku"
  ],
  "うどん": [
    "dikke tarwenoedels",
    "udon"
  ],
  "ちゅうもん": [
    "bestelling",
    "chūmon"
  ],
  "カレー": [
    "curry",
    "karē"
  ],
  "はいっています": [
    "erin zitten (als ingrediënt)",
    "haitte imasu"
  ],
  "サラダ": [
    "salade",
    "sarada"
  ],
  "おかいけい": [
    "de rekening",
    "okaikei"
  ],
  "とうきょう": [
    "Tokio",
    "Tōkyō"
  ],
  "きたぐち": [
    "noorduitgang",
    "kitaguchi"
  ],
  "みなみぐち": [
    "zuiduitgang",
    "minamiguchi"
  ],
  "しんごう": [
    "verkeerslicht",
    "shingō"
  ],
  "わたります": [
    "oversteken",
    "watarimasu"
  ],
  "こうさてん": [
    "kruising",
    "kōsaten"
  ],
  "せん": [
    "lijn (vervoerslijn)",
    "sen"
  ],
  "あお": [
    "blauw (kleur)",
    "ao"
  ],
  "のりかえます": [
    "overstappen",
    "norikaemasu"
  ],
  "はし": [
    "brug",
    "hashi"
  ],
  "かわ": [
    "rivier",
    "kawa"
  ],
  "こうじ": [
    "werkzaamheden",
    "kōji"
  ],
  "きょうと": [
    "Kyoto",
    "Kyōto"
  ],
  "おてら": [
    "boeddhistische tempel",
    "otera"
  ],
  "じんじゃ": [
    "shintoschrijn",
    "jinja"
  ],
  "もん": [
    "poort",
    "mon"
  ],
  "あきます": [
    "opengaan",
    "akimasu"
  ],
  "やすみ": [
    "vrije dag of sluitingsdag",
    "yasumi"
  ],
  "とります": [
    "nemen (een foto)",
    "torimasu"
  ],
  "にわ": [
    "tuin",
    "niwa"
  ],
  "くつ": [
    "schoenen",
    "kutsu"
  ],
  "ぬぎます": [
    "uittrekken (kleding of schoenen)",
    "nugimasu"
  ],
  "スリッパ": [
    "slippers",
    "surippa"
  ],
  "はきます": [
    "aantrekken (schoenen of broek)",
    "hakimasu"
  ],
  "カラオケ": [
    "karaoke",
    "karaoke"
  ],
  "にじかん": [
    "twee uur lang",
    "nijikan"
  ],
  "うた": [
    "lied",
    "uta"
  ],
  "うたいます": [
    "zingen",
    "utaimasu"
  ],
  "マイク": [
    "microfoon",
    "maiku"
  ],
  "おんりょう": [
    "geluidsvolume",
    "onryō"
  ],
  "きゅうけい": [
    "pauze",
    "kyūkei"
  ],
  "りょうきん": [
    "tarief",
    "ryōkin"
  ],
  "チェックアウト": [
    "uitchecken",
    "chekkuauto"
  ],
  "おみやげ": [
    "souvenir",
    "omiyage"
  ],
  "とうじょうぐち": [
    "gate (vertrekpoort)",
    "tōjōguchi"
  ],
  "とうじょう": [
    "instappen in een vliegtuig",
    "tōjō"
  ],
  "へんこう": [
    "wijziging",
    "henkō"
  ],
  "かえします": [
    "teruggeven",
    "kaeshimasu"
  ],
  "むこう": [
    "overkant",
    "mukō"
  ],
  "まだ": [
    "nog",
    "mada"
  ],
  "カフェ": [
    "café",
    "kafe"
  ],
  "よんばん": [
    "nummer vier",
    "yonban"
  ]
};
  const levels = [
    {
      number: 16, theme: "Restaurant en eten", themeId: "restaurant",
      subtitle: "Van tafel tot rekening", competency: "Ik kan een bestelling plaatsen, ingrediënten navragen en de rekening controleren.",
      bonus: ["レストラン で サラダ と おちゃ を ちゅうもん します。おかいけい は カード で おねがいします。","Ik bestel salade en thee in het restaurant. Ik wil graag met de kaart betalen.","Wat bestel ik bij de salade?","Thee","Water","Curry"],
      lessons: [
        {
          title: "Een tafel vinden", goal: "Lees bij de ingang voor hoeveel mensen er plaats is.", label: "Bord bij de ingang",
          hint: "Met ふたり の せき vraag je naar zitplaatsen voor twee personen.",
          A: {
            targets: [["ともだち"],["せき","ふたり"]],
            lines: [
              ["ともだち と レストラン に いきます。","Ik ga met een vriend naar een restaurant."],
              ["ふたり の せき を おねがいします。","Een tafel voor twee, graag."]
            ],
            questions: [
              ["Met wie ga ik eten?","Een vriend","Mijn moeder","Mijn broer"],
              ["Hoeveel plaatsen vraag ik?","Twee","Eén","Drie"]
            ]
          },
          B: {
            targets: [["まど"],["いりぐち"]],
            lines: [
              ["まど の となり の せき は あいています。","De plaatsen naast het raam zijn vrij."],
              ["いりぐち の ちかく で まちます。","Ik wacht bij de ingang."]
            ],
            questions: [
              ["Welke plaatsen zijn vrij?","De plaatsen naast het raam","Die bij de deur","Die buiten"],
              ["Waar wacht ik?","Bij de ingang","Bij de kassa","Bij het raam"]
            ]
          },
        },
        {
          title: "Een menu lezen", goal: "Vergelijk twee gerechten en kies het gerecht bij je bestelling.", label: "Lunchmenu",
          hint: "ていしょく is een vaste combinatie van gerechten. も voegt iets toe.",
          A: {
            targets: [["ていしょく"],["さかな"]],
            lines: [
              ["きょう の ていしょく は さかな です。","Het vaste menu is vandaag vis."],
              ["やさい も あります。","Er is ook groente."]
            ],
            questions: [
              ["Wat is het hoofdgerecht?","Vis","Kip","Ei"],
              ["Wat is er ook?","Groente","Brood","Fruit"]
            ]
          },
          B: {
            targets: [["うどん"],["おちゃ"]],
            lines: [
              ["うどん は ごひゃくえん です。","De udon kost vijfhonderd yen."],
              ["おちゃ は ひゃくえん です。","De thee kost honderd yen."]
            ],
            questions: [
              ["Wat kost de udon?","500 yen","100 yen","600 yen"],
              ["Je wilt alleen thee. Wat betaal je?","100 yen","500 yen","400 yen"]
            ]
          },
        },
        {
          title: "Een bestelling plaatsen", goal: "Bestel een gerecht en geef het aantal door.", label: "Bestelbriefje",
          hint: "Zet het aantal vóór ください om te zeggen hoeveel je wilt.",
          A: {
            targets: [["ちゅうもん"],["カレー"]],
            lines: [
              ["ちゅうもん を おねがいします。","Ik wil graag bestellen."],
              ["カレー を ふたつ ください。","Twee porties curry, graag."]
            ],
            questions: [
              ["Wat wil de gast doen?","Bestellen","Betalen","Een tafel reserveren"],
              ["Hoeveel porties curry vraagt de gast?","Twee","Eén","Drie"]
            ]
          },
          B: {
            targets: [["みず"],["ひとつ"]],
            lines: [
              ["みず を ふたつ ください。","Twee glazen water, graag."],
              ["うどん を ひとつ おねがいします。","Eén portie udon, graag."]
            ],
            questions: [
              ["Welke drank staat op het briefje?","Water","Thee","Melk"],
              ["Hoeveel porties udon komen erbij?","Eén","Twee","Drie"]
            ]
          },
        },
        {
          title: "Een ingrediënt navragen", goal: "Lees of een gerecht ei bevat en kies op basis van het antwoord.", label: "Informatie bij het menu",
          hint: "はいっています betekent hier dat een gerecht een ingrediënt bevat. はいっていません geeft aan dat het ontbreekt.",
          A: {
            targets: [["はいっています"],["たまご"]],
            lines: [
              ["この カレー に たまご は はいっています か。","Zit er ei in deze curry?"],
              ["はい、たまご が はいっています。","Ja, er zit ei in."]
            ],
            questions: [
              ["Naar welk ingrediënt wordt gevraagd?","Ei","Vis","Kip"],
              ["Wat weet je na het antwoord?","De curry bevat ei","De curry is op","De curry bevat alleen rijst"]
            ]
          },
          B: {
            targets: [["サラダ"],["やさい"]],
            lines: [
              ["この サラダ に は やさい と たまご が はいっています。","Deze salade bevat groente en ei."],
              ["この うどん に は たまご は はいっていません。","In deze udon zit geen ei."]
            ],
            questions: [
              ["Welk gerecht bevat volgens de kaart groente?","De salade","De udon","De curry"],
              ["Welk gerecht heeft volgens de kaart geen ei?","De udon","De salade","De kaart zegt het niet"]
            ]
          },
        },
        {
          title: "Van bestelling tot rekening", goal: "Controleer een bestelling en kies de betaalwijze.", label: "Briefje bij de kassa",
          hint: "Bij de kassa hoor je おかいけい voor de rekening. つかえません betekent dat je iets niet kunt gebruiken.",
          A: {
            targets: [["ていしょく"],["おかいけい","レジ"]],
            lines: [
              ["ていしょく を ひとつ たべました。","Ik heb één vast menu gegeten."],
              ["おかいけい は レジ で おねがいします。","Rekent u bij de kassa af."]
            ],
            questions: [
              ["Wat heb ik gegeten?","Een vast menu","Een salade","Twee porties curry"],
              ["Waar moet ik afrekenen?","Bij de kassa","Aan tafel","Bij het raam"]
            ]
          },
          B: {
            targets: [["げんきん"],["カード"]],
            lines: [
              ["カード は つかえません。","U kunt geen kaart gebruiken."],
              ["げんきん で はちひゃくえん はらいます。","Ik betaal achthonderd yen contant."]
            ],
            questions: [
              ["Welke betaalwijze werkt hier?","Contant","Met een kaart","Op rekening"],
              ["Hoeveel betaal ik?","800 yen","500 yen","100 yen"]
            ]
          },
        },
      ]
    },
    {
      number: 17, theme: "Tokio en de stad", themeId: "city",
      subtitle: "De weg vinden in Tokio", competency: "Ik kan een route afspreken, overstappen en bij een afsluiting een andere uitgang kiezen.",
      bonus: ["きたぐち で ともだち に あいます。はし を わたって、こうえん に いきます。","Ik ontmoet mijn vriend bij de noorduitgang. We steken de brug over en gaan naar het park.","Wat is de eindbestemming?","Het park","De brug","Het station"],
      lessons: [
        {
          title: "Een ontmoetingsplek kiezen", goal: "Zoek de afgesproken uitgang op de stationskaart.", label: "Afspraakbericht",
          hint: "きた is noord en みなみ is zuid. In namen van uitgangen hoor je ぐち.",
          A: {
            targets: [["とうきょう"],["えき"]],
            lines: [
              ["とうきょう の えき に つきました。","Ik ben aangekomen op een station in Tokio."],
              ["ともだち は でぐち で まっています。","Mijn vriend wacht bij de uitgang."]
            ],
            questions: [
              ["In welke stad ben ik?","Tokio","Kyoto","Osaka"],
              ["Waar wacht mijn vriend?","Bij de uitgang","Op het perron","In de trein"]
            ]
          },
          B: {
            targets: [["きたぐち","カフェ"],["みなみぐち"]],
            lines: [
              ["きたぐち に カフェ が あります。","Bij de noorduitgang is een café."],
              ["みなみぐち の レストラン で あいます。","We spreken af in het restaurant bij de zuiduitgang."]
            ],
            questions: [
              ["Welke uitgang kies je voor de afspraak?","De zuiduitgang","De noorduitgang","De oostuitgang"],
              ["Wat vind je bij de andere uitgang?","Een café","Een hotel","Een park"]
            ]
          },
        },
        {
          title: "De straat oversteken", goal: "Volg twee aanwijzingen vanaf de uitgang.", label: "Routebericht",
          hint: "を markeert hier wat je oversteekt of passeert.",
          A: {
            targets: [["きたぐち"],["しんごう","わたります"]],
            lines: [
              ["きたぐち から まっすぐ いきます。","Vanaf de noorduitgang ga ik rechtdoor."],
              ["しんごう の ところ で わたります。","Ik steek bij het verkeerslicht over."]
            ],
            questions: [
              ["Waar begint deze wandeling?","Bij de noorduitgang","Bij de zuiduitgang","Bij het park"],
              ["Waar steek ik over?","Bij het verkeerslicht","Bij het station","In de tunnel"]
            ]
          },
          B: {
            targets: [["こうさてん"],["みぎ"]],
            lines: [
              ["つぎ の こうさてん を みぎ に まがります。","Sla rechtsaf op de volgende kruising."],
              ["レストラン は ひだり に あります。","Het restaurant ligt links."]
            ],
            questions: [
              ["Waar sla je rechtsaf?","Op de volgende kruising","Meteen bij de uitgang","Bij het restaurant"],
              ["Aan welke kant ligt het restaurant?","Links","Rechts","Rechtdoor"]
            ]
          },
        },
        {
          title: "Een lijn kiezen", goal: "Combineer de lijnkleur met het overstapstation.", label: "Reisinstructie",
          hint: "Met に のりかえます geef je aan op welke lijn je overstapt.",
          A: {
            targets: [["せん","あお"],["こうえん"]],
            lines: [
              ["この ちかてつ の せん は あお です。","Blauw is de kleur van de metrolijn."],
              ["この せん で こうえん に いきます。","Met deze lijn ga ik naar het park."]
            ],
            questions: [
              ["Welke kleur heeft de lijn?","Blauw","Rood","Groen"],
              ["Waar wil ik heen?","Naar het park","Naar het hotel","Naar de luchthaven"]
            ]
          },
          B: {
            targets: [["のりかえます"],["つぎ"]],
            lines: [
              ["つぎ の えき で のりかえます。","Stap op het volgende station over."],
              ["あか の せん に のります。","Neem de rode lijn."]
            ],
            questions: [
              ["Waar stap je over?","Op het volgende station","Bij het eindpunt","Voor het instappen"],
              ["Welke lijn neem je daarna?","De rode","De blauwe","De groene"]
            ]
          },
        },
        {
          title: "Een omweg volgen", goal: "Herken een afgesloten ingang en volg een andere route.", label: "Bericht bij de brug",
          hint: "こうじ で betekent hier “wegens werkzaamheden”.",
          A: {
            targets: [["かわ","むこう"],["はし"]],
            lines: [
              ["かわ の むこう に こうえん が あります。","Aan de overkant van de rivier is een park."],
              ["はし を わたります。","Ik steek de brug over."]
            ],
            questions: [
              ["Waar ligt het park?","Aan de overkant van de rivier","Vóór het station","Onder de brug"],
              ["Hoe bereik ik de overkant?","Over de brug","Met de metro","Met de bus"]
            ]
          },
          B: {
            targets: [["こうじ"],["みなみぐち"]],
            lines: [
              ["きたぐち は こうじ で つかえません。","De noorduitgang is wegens werkzaamheden buiten gebruik."],
              ["みなみぐち を つかってください。","Gebruik de zuiduitgang."]
            ],
            questions: [
              ["Waarom kun je de noorduitgang niet gebruiken?","Er zijn werkzaamheden","Het is te laat","Het regent"],
              ["Welke uitgang blijft bruikbaar?","De zuiduitgang","De noorduitgang","Beide uitgangen"]
            ]
          },
        },
        {
          title: "Een stadsroute afspreken", goal: "Combineer een vertrekpunt, een overstap en een afspraak.", label: "Afspraak na de rit",
          hint: "Zoek eerst het vertrekpunt bij から, dan de lijn bij に en de tijd bij じ.",
          A: {
            targets: [["ちかてつ"],["のりかえます"]],
            lines: [
              ["ホテル から ちかてつ で いきます。","Vanaf het hotel ga ik met de metro."],
              ["つぎ の えき で あお の せん に のりかえます。","Op het volgende station stap ik over op de blauwe lijn."]
            ],
            questions: [
              ["Welk vervoer kies ik bij het hotel?","De metro","De bus","De taxi"],
              ["Op welke lijn stap ik over?","De blauwe","De rode","De groene"]
            ]
          },
          B: {
            targets: [["はし"],["やくそく"]],
            lines: [
              ["やくそく は ごご さんじ です。","De afspraak is om drie uur in de middag."],
              ["はし の まえ で ともだち に あいます。","Ik ontmoet mijn vriend voor de brug."]
            ],
            questions: [
              ["Hoe laat spreken we af?","15.00 uur","03.00 uur","13.00 uur"],
              ["Waar treffen we elkaar?","Voor de brug","Naast de kassa","In de metro"]
            ]
          },
        },
      ]
    },
    {
      number: 18, theme: "Kyoto en cultuur", themeId: "culture",
      subtitle: "Een bezoek voorbereiden", competency: "Ik kan openingstijden en huisregels lezen en een tempel- of schrijnbezoek plannen.",
      bonus: ["じんじゃ の となり に にわ が あります。にわ で しゃしん を とります。","Naast de schrijn ligt een tuin. Ik maak een foto in de tuin.","Waar maak ik een foto?","In de tuin","In de schrijn","Bij de poort"],
      lessons: [
        {
          title: "Een bezoek plannen", goal: "Lees waar je een tempel en een schrijn vindt.", label: "Wandelkaart",
          hint: "おてら duidt een boeddhistische tempel aan. じんじゃ is een shintoschrijn.",
          A: {
            targets: [["きょうと","おてら"],["バス"]],
            lines: [
              ["きょうと で おてら に いきます。","In Kyoto ga ik naar een boeddhistische tempel."],
              ["えき から バス に のります。","Vanaf het station neem ik de bus."]
            ],
            questions: [
              ["Wat ga ik bezoeken?","Een boeddhistische tempel","Een station","Een restaurant"],
              ["Hoe reis ik erheen?","Met de bus","Met de trein","Te voet"]
            ]
          },
          B: {
            targets: [["じんじゃ"],["かわ"]],
            lines: [
              ["じんじゃ は かわ の となり に あります。","De shintoschrijn ligt naast de rivier."],
              ["おてら は えき の ちかく です。","De tempel ligt dicht bij het station."]
            ],
            questions: [
              ["Wat ligt aan het water?","De schrijn","De tempel","Het station"],
              ["Waar zoek je de tempel?","Bij het station","Bij de rivier","Bij het hotel"]
            ]
          },
        },
        {
          title: "Openingstijden lezen", goal: "Kies een bezoekmoment binnen de openingstijden.", label: "Bord bij de poort",
          hint: "あきます vertelt wanneer de poort opengaat. から en まで begrenzen de openingstijd.",
          A: {
            targets: [["もん","あきます"],["まだ"]],
            lines: [
              ["おてら の もん は あさ くじ に あきます。","De tempelpoort gaat om negen uur ’s morgens open."],
              ["はちじ は まだ はやい です。","Acht uur is nog te vroeg."]
            ],
            questions: [
              ["Wanneer gaat de poort open?","09.00 uur","08.00 uur","19.00 uur"],
              ["Wat geldt om acht uur?","De poort is nog dicht","De poort gaat dicht","De poort is al open"]
            ]
          },
          B: {
            targets: [["やすみ"],["げつようび"]],
            lines: [
              ["げつようび は やすみ です。","Op maandag is de tempel gesloten."],
              ["かようび は くじ から ごじ まで です。","Op dinsdag kun je van negen tot vijf terecht."]
            ],
            questions: [
              ["Welke dag valt af?","Maandag","Dinsdag","Beide dagen"],
              ["Wanneer kun je op dinsdag gaan?","Om 10.00 uur","Om 08.00 uur","Om 18.00 uur"]
            ]
          },
        },
        {
          title: "Toestemming vragen", goal: "Lees waar je een foto mag maken.", label: "Fotoregels",
          hint: "とります wordt とって in とって も いい です か. Daarmee vraag je toestemming om een foto te maken.",
          A: {
            targets: [["とります"],["しゃしん"]],
            lines: [
              ["ここ で しゃしん を とって も いい です か。","Mag ik hier een foto maken?"],
              ["そと で とって ください。","Maak de foto buiten, alstublieft."]
            ],
            questions: [
              ["Wat vraagt de bezoeker?","Toestemming voor een foto","De weg naar buiten","De tijd"],
              ["Waar mag de bezoeker een foto maken?","Buiten","Naar de hal","Naar de kassa"]
            ]
          },
          B: {
            targets: [["にわ"],["なか"]],
            lines: [
              ["にわ で は しゃしん を とって も いい です。","In de tuin mag je foto's maken."],
              ["なか で は しゃしん を とらないで ください。","Maak binnen geen foto's."]
            ],
            questions: [
              ["Waar mag de camera worden gebruikt?","In de tuin","Binnen","Overal"],
              ["Wat mag je binnen niet doen?","Foto’s maken","Een kaartje kopen","Een vraag stellen"]
            ]
          },
        },
        {
          title: "Schoenen uitdoen", goal: "Volg de aanwijzingen voor je naar binnen gaat.", label: "Bij de ingang",
          hint: "ぬぎます en はきます horen bij tegenovergestelde handelingen. Let op de plaats vóór で.",
          A: {
            targets: [["くつ","ぬぎます"],["ここ"]],
            lines: [
              ["いりぐち で くつ を ぬぎます。","Bij de ingang doe ik mijn schoenen uit."],
              ["くつ は ここ に おきます。","Ik zet mijn schoenen hier neer."]
            ],
            questions: [
              ["Wat doe ik bij de ingang?","Mijn schoenen uitdoen","Een foto maken","Een kaart kopen"],
              ["Wat laat ik hier achter?","Mijn schoenen","Mijn tas","Mijn camera"]
            ]
          },
          B: {
            targets: [["スリッパ","はきます"],["くつ"]],
            lines: [
              ["なか で は スリッパ を はきます。","Binnen draag ik slippers."],
              ["にわ で は くつ を はきます。","In de tuin draag ik schoenen."]
            ],
            questions: [
              ["Wat draag je binnen?","Slippers","Schoenen","Beide"],
              ["Wat trek je aan voor de tuin?","Schoenen","Slippers","Geen van beide"]
            ]
          },
        },
        {
          title: "Een bezoek combineren", goal: "Combineer bezoekdag, toegangstijd en een huisregel.", label: "Bericht aan een reisgenoot",
          hint: "Lees eerst de dag en de plaats. Controleer daarna waar de fotoregel geldt.",
          A: {
            targets: [["やすみ"],["じんじゃ"]],
            lines: [
              ["げつようび は おてら が やすみ です。","Op maandag is de tempel dicht."],
              ["きょう は じんじゃ に いきます。","Vandaag ga ik naar de schrijn."]
            ],
            questions: [
              ["Waarom vervalt de tempel op maandag?","Hij is gesloten","De bus is vol","De poort ligt te ver"],
              ["Welke bestemming kies ik vandaag?","De schrijn","Het hotel","De tempel"]
            ]
          },
          B: {
            targets: [["もん"],["にわ"]],
            lines: [
              ["かようび の あさ くじ に おてら の もん で あいます。","Dinsdagochtend om negen uur spreken we bij de tempelpoort af."],
              ["にわ で しゃしん を とります。","In de tuin maken we foto's."]
            ],
            questions: [
              ["Wanneer is de afspraak bij de poort?","Dinsdag om 09.00 uur","Maandag om 09.00 uur","Dinsdag om 17.00 uur"],
              ["Waar maken we foto's?","In de tuin","Bij het station","Binnen"]
            ]
          },
        },
      ]
    },
    {
      number: 19, theme: "Vrije tijd en karaoke", themeId: "karaoke",
      subtitle: "Een avond samen plannen", competency: "Ik kan een uitnodiging begrijpen, een kamer boeken en een karaokeavond afronden.",
      bonus: ["きょう は ふたり で カラオケ に いきます。ともだち は うたいます。わたし は ききます。","Vandaag gaan we met zijn tweeën naar de karaoke. Mijn vriend zingt. Ik luister.","Wie zingt er?","Mijn vriend","Ikzelf","We zingen samen"],
      lessons: [
        {
          title: "Een uitnodiging begrijpen", goal: "Ontdek welke activiteit wordt voorgesteld en wanneer.", label: "Afspraakbericht",
          hint: "Met いきません か nodig je iemand uit. いきましょう bevestigt het gezamenlijke plan.",
          A: {
            targets: [["カラオケ"],["いっしょに"]],
            lines: [
              ["いっしょに カラオケ に いきません か。","Zullen we samen naar de karaoke gaan?"],
              ["いい です ね。きんようび に いきましょう。","Leuk! Laten we vrijdag gaan."]
            ],
            questions: [
              ["Welke activiteit wordt voorgesteld?","Karaoke","Uit eten gaan","Een tempelbezoek"],
              ["Welke dag kiezen ze?","Vrijdag","Dinsdag","Zondag"]
            ]
          },
          B: {
            targets: [["よる"],["きたぐち"]],
            lines: [
              ["きんようび の よる ろくじ に あいます。","We spreken vrijdag om zes uur ’s avonds af."],
              ["えき の きたぐち で まっています。","Ik wacht bij de noorduitgang van het station."]
            ],
            questions: [
              ["Hoe laat spreken ze af?","18.00 uur","06.00 uur","19.00 uur"],
              ["Welke uitgang moet je hebben?","De noorduitgang","De zuiduitgang","De hoteluitgang"]
            ]
          },
        },
        {
          title: "Een kamer boeken", goal: "Lees de groepsgrootte en de duur van de reservering.", label: "Reserveringsbevestiging",
          hint: "にじ is twee uur op de klok. にじかん is een duur van twee uur.",
          A: {
            targets: [["よやく"],["にじかん"]],
            lines: [
              ["カラオケ の へや を よやく します。","Ik reserveer een karaokekamer."],
              ["にじかん おねがいします。","Voor twee uur, graag."]
            ],
            questions: [
              ["Wat reserveer ik?","Een karaokekamer","Een hotelkamer","Een tafel"],
              ["Hoe lang duurt de reservering?","Twee uur","Een halfuur","Een uur"]
            ]
          },
          B: {
            targets: [["さんにん"],["じかん"]],
            lines: [
              ["よやく は さんにん です。","De reservering is voor drie personen."],
              ["よる しちじ から くじ まで です。","Ze loopt van zeven tot negen uur ’s avonds."]
            ],
            questions: [
              ["Hoeveel mensen komen er?","Drie","Twee","Vier"],
              ["Hoe laat loopt hun tijd af?","21.00 uur","19.00 uur","09.00 uur"]
            ]
          },
        },
        {
          title: "Een lied kiezen", goal: "Kies een lied en bepaal wie aan de beurt is.", label: "Liedjeslijst",
          hint: "じゅんばん betekent beurt of volgorde. さいしょ en つぎ verdelen de beurten.",
          A: {
            targets: [["うた"],["うたいます"]],
            lines: [
              ["きょう の うた を えらびます。","Ik kies het lied voor vandaag."],
              ["ともだち と いっしょに うたいます。","Ik zing samen met een vriend."]
            ],
            questions: [
              ["Welke keuze maak ik?","Een lied kiezen","Een kamer kiezen","Een drank kiezen"],
              ["Wie zingt er met mij?","Een vriend","De medewerker","Niemand"]
            ]
          },
          B: {
            targets: [["じゅんばん"],["マイク"]],
            lines: [
              ["さいしょ は ともだち の じゅんばん です。","Mijn vriend is als eerste aan de beurt."],
              ["つぎ は わたし が マイク を つかいます。","Daarna gebruik ik de microfoon."]
            ],
            questions: [
              ["Wie begint?","Mijn vriend","Ikzelf","De medewerker"],
              ["Wie gebruikt daarna de microfoon?","Ikzelf","Mijn vriend","De medewerker"]
            ]
          },
        },
        {
          title: "Volume en pauze", goal: "Lees een verzoek over het geluid en een afspraak na de pauze.", label: "Briefje in de kamer",
          hint: "ちいさく して ください betekent bij geluid “zet het zachter”.",
          A: {
            targets: [["おんりょう"],["ちいさい"]],
            lines: [
              ["おんりょう が おおきい です。","Het volume staat hoog."],
              ["おんりょう を ちいさく して ください。","Zet het zachter, alstublieft."]
            ],
            questions: [
              ["Waarover gaat het verzoek?","Het volume","De tijd","De kamergrootte"],
              ["Wat moet er veranderen?","Het geluid moet zachter","Het geluid moet harder","De muziek moet sneller"]
            ]
          },
          B: {
            targets: [["きゅうけい"],["みず"]],
            lines: [
              ["ここ で じゅうごふん きゅうけい します。","We nemen hier een kwartier pauze."],
              ["みず を のんで、もういちど うたいます。","We drinken water en zingen dan weer."]
            ],
            questions: [
              ["Hoe lang is de pauze?","Een kwartier","Een halfuur","Een uur"],
              ["Wat gebeurt er na het drinken?","We zingen weer","We betalen","We vertrekken"]
            ]
          },
        },
        {
          title: "Een avond afronden", goal: "Controleer eindtijd, rekening en terugreis.", label: "Plan voor de terugweg",
          hint: "ごうけい geeft het totaal voor de groep. はらって verbindt betalen met de volgende handeling.",
          A: {
            targets: [["カラオケ"],["りょうきん","ごうけい"]],
            lines: [
              ["よる くじ に カラオケ が おわります。","De karaoke is om 21.00 uur afgelopen."],
              ["りょうきん は ごうけい で さんぜんえん です。","De prijs is in totaal drieduizend yen."]
            ],
            questions: [
              ["Wanneer eindigt de karaoke?","Om negen uur","Om zeven uur","Om zes uur"],
              ["Hoeveel betaalt de groep samen?","3000 yen","300 yen","30 yen"]
            ]
          },
          B: {
            targets: [["でんしゃ"],["みなみぐち"]],
            lines: [
              ["げんきん で はらって、えき の みなみぐち に いきます。","We betalen contant en gaan naar de zuiduitgang van het station."],
              ["でんしゃ で ホテル に かえります。","We gaan met de trein terug naar het hotel."]
            ],
            questions: [
              ["Naar welke uitgang gaan we na het betalen?","De zuiduitgang","De noorduitgang","De hoteluitgang"],
              ["Hoe komen we terug bij het hotel?","Met de trein","Met de taxi","Te voet"]
            ]
          },
        },
      ]
    },
    {
      number: 20, theme: "Laatste reisdag", themeId: "departure",
      subtitle: "Van hotel naar gate", competency: "Ik kan een reisdag plannen en mijn route aanpassen aan een gewijzigd vertrekbericht.",
      bonus: ["くうこう に つきました。とうじょう まで にじかん あります。レストラン で うどん を たべます。","Ik ben op de luchthaven. Er zijn nog twee uur tot het instappen. Ik eet udon in het restaurant.","Waarom is er tijd om te eten?","Het instappen begint pas over twee uur","De trein is te laat","De gate is gesloten"],
      lessons: [
        {
          title: "Uitchecken en bagage stallen", goal: "Bepaal wat je inlevert en wanneer je bagage ophaalt.", label: "Bagagebewijs",
          hint: "かえします betekent iets teruggeven. Met うけとります ontvang of haal je iets op.",
          A: {
            targets: [["チェックアウト"],["かえします"]],
            lines: [
              ["あさ フロント で チェックアウト します。","Ik check ’s morgens uit bij de receptie."],
              ["へや の かぎ を かえします。","Ik geef de kamersleutel terug."]
            ],
            questions: [
              ["Waar check ik uit?","Bij de receptie","Bij de uitgang","Bij de kassa"],
              ["Wat geef ik terug?","De kamersleutel","Mijn paspoort","Mijn tas"]
            ]
          },
          B: {
            targets: [["にもつ"],["うけとります"]],
            lines: [
              ["ホテル に にもつ を あずけます。","Ik geef mijn bagage bij het hotel in bewaring."],
              ["ごご にじ に うけとります。","Ik haal ze om twee uur ’s middags op."]
            ],
            questions: [
              ["Waar blijft de bagage voorlopig?","Bij het hotel","Bij het station","Bij de luchthaven"],
              ["Wanneer haal ik ze op?","14.00 uur","02.00 uur","12.00 uur"]
            ]
          },
        },
        {
          title: "Een cadeau kopen", goal: "Kies een souvenir en controleer de verpakking.", label: "Briefje bij de winkelkassa",
          hint: "に wijst hier de ontvanger van het cadeau aan.",
          A: {
            targets: [["おみやげ"],["おちゃ"]],
            lines: [
              ["かぞく に おみやげ を かいます。","Ik koop een souvenir voor mijn familie."],
              ["きょうと の おちゃ を えらびます。","Ik kies thee uit Kyoto."]
            ],
            questions: [
              ["Voor wie is het souvenir?","Mijn familie","De winkelier","Mijn reisgenoot"],
              ["Wat kies ik?","Thee","Snoep","Rijst"]
            ]
          },
          B: {
            targets: [["ふくろ"],["レジ"]],
            lines: [
              ["ふくろ は レジ に あります。","Er zijn tasjes bij de kassa."],
              ["おちゃ を ください。ふくろ も ひとつ おねがいします。","Thee, alstublieft. En één tasje, graag."]
            ],
            questions: [
              ["Waar zijn de tasjes?","Bij de kassa","Bij de ingang","Buiten"],
              ["Hoeveel tasjes vraag ik?","Eén","Twee","Drie"]
            ]
          },
        },
        {
          title: "Op tijd naar de luchthaven", goal: "Leg de bagageafspraak naast de vertrektijd van de trein.", label: "Reisplanning",
          hint: "Bij tijden in hetzelfde dagdeel kun je aan de volgorde zien hoeveel tijd je hebt.",
          A: {
            targets: [["しゅっぱつ"],["じかん"]],
            lines: [
              ["にもつ を ごご にじ に うけとります。","Ik haal de bagage om 14.00 uur op."],
              ["でんしゃ の しゅっぱつ は ごご さんじ です。","De trein vertrekt om 15.00 uur."]
            ],
            questions: [
              ["Wat doe ik eerst?","Mijn bagage ophalen","De trein nemen","Instappen in het vliegtuig"],
              ["Hoeveel tijd zit ertussen?","Een uur","Een halfuur","Twee uur"]
            ]
          },
          B: {
            targets: [["ばんせん"],["くうこう"]],
            lines: [
              ["くうこう いき の でんしゃ は にばんせん です。","De trein naar de luchthaven vertrekt van spoor twee."],
              ["しゅうてん で おります。","Stap uit bij het eindpunt."]
            ],
            questions: [
              ["Welk spoor zoek je?","Spoor twee","Spoor drie","Spoor één"],
              ["Waar stap je uit?","Bij het eindpunt","Bij de eerste halte","Bij de overstap"]
            ]
          },
        },
        {
          title: "De juiste gate vinden", goal: "Volg na de controle de gate en de instaptijd.", label: "Instapbericht",
          hint: "とうじょう is het instappen. とうじょうぐち is de plek waar dat gebeurt.",
          A: {
            targets: [["とうじょうぐち"],["パスポート"]],
            lines: [
              ["パスポート を みせます。","Ik laat mijn paspoort zien."],
              ["つぎ は とうじょうぐち に いきます。","Daarna ga ik naar de gate."]
            ],
            questions: [
              ["Wat laat ik zien?","Mijn paspoort","Mijn kassabon","Mijn kamersleutel"],
              ["Wat is mijn volgende bestemming?","De gate","De bagageband","De hotelreceptie"]
            ]
          },
          B: {
            targets: [["とうじょう"],["とうじょうぐち"]],
            lines: [
              ["とうじょう は ごご ごじ から です。","Het instappen begint om vijf uur ’s middags."],
              ["さんばん の とうじょうぐち で まって ください。","Wacht bij gate drie."]
            ],
            questions: [
              ["Wanneer begint het instappen?","17.00 uur","15.00 uur","05.00 uur"],
              ["Bij welke gate wacht je?","Drie","Vijf","Twee"]
            ]
          },
        },
        {
          title: "De laatste reisdag overzien", goal: "Controleer de volgorde en pas je plan aan bij een wijziging.", label: "Gewijzigd vertrekbericht",
          hint: "Bij een wijziging is から het oude nummer. に wijst het nieuwe nummer aan.",
          A: {
            targets: [["チェックアウト"],["おみやげ"]],
            lines: [
              ["チェックアウト の あと で おみやげ を かいます。","Na het uitchecken koop ik souvenirs."],
              ["つぎ に ホテル で にもつ を うけとります。","Daarna haal ik de bagage op in het hotel."]
            ],
            questions: [
              ["Wat doe je direct na het uitchecken?","Souvenirs kopen","Bagage ophalen","Instappen"],
              ["Wat haal je daarna op in het hotel?","De bagage","De kamersleutel","De souvenirs"]
            ]
          },
          B: {
            targets: [["へんこう","よんばん","とうじょうぐち"],["とうじょう"]],
            lines: [
              ["とうじょうぐち が さんばん から よんばん に へんこう に なりました。","De gate is van drie naar vier gewijzigd."],
              ["とうじょう は ごご ごじ です。","Het instappen is om vijf uur ’s middags."]
            ],
            questions: [
              ["Waar moet je nu wachten?","Bij gate vier","Bij gate drie","Bij gate vijf"],
              ["Hoe laat begint het instappen?","17.00 uur","15.00 uur","04.00 uur"]
            ]
          },
        },
      ]
    },
  ];
  // These authored sources use kana with spaces between particles and lexical words.
  const spoken = text => text.replace(/(^|[\s。、「])は(?=[\s。、？！]|$)/gu,'$1わ')
    .replace(/(^|[\s。、「])を(?=[\s。、？！]|$)/gu,'$1お').replace(/(^|[\s。、「])へ(?=[\s。、？！]|$)/gu,'$1え');

  function plans(manifest, earlierPlans){
    const known = new Map(manifest.vocabulary.map(word=>[word.japanese,word]));
    for(const course of earlierPlans)for(const lesson of course.lessons)for(const part of [lesson.A,lesson.B]){
      for(const [form,meaning,romaji] of part.words)if(!known.has(form))known.set(form,{meaning,romaji});
    }
    const tuple = form => {
      const existing = known.get(form);
      if(!existing&&!vocabulary[form])throw new Error('Missing glossary entry '+form);
      return existing ? [form,existing.meaning,existing.romaji] : [form,...vocabulary[form]];
    };
    return levels.map(level=>({...level,lessons:level.lessons.map(lesson=>{
      const source = (part,key) => ({
        words: [...new Set(part.targets.flat())].map(tuple),
        type: 'notice', label: key==='A'?'Kort verhaal':lesson.label, instructionId:'read-text',
        example: part.lines[0][0], text: part.lines.map(line=>line[0]).join(key==='A'?' ':'\n'),
        translation: part.lines.map(line=>line[1]).join(' '), questions: part.questions
      });
      return {...lesson,A:source(lesson.A,'A'),B:source(lesson.B,'B')};
    })}));
  }

  function apply(manifest){
    const readings = new Map(manifest.readings.map(r=>[r.id,r]));
    const words = new Map(manifest.vocabulary.map(w=>[w.id,w]));
    manifest.didacticSurfaceForms.push({wordId:'vocab-とります',form:'とって',introducedAt:'18-3-A'},
      {wordId:'vocab-とります',form:'とらないで',introducedAt:'18-3-B'});
    // v4 receives these as future_text, outside the spoken input.
    const pronunciationContexts = {
      'せき':'ふたりぶんの席をお願いします。',
      'はし':'川にかかる橋を渡ります。',
      'とります':'庭で写真を撮ります。',
      'とうじょうぐち':'搭乗口の前で待ってください。'
    };
    for(const [form, nextText] of Object.entries(pronunciationContexts)){
      words.get('vocab-'+form).audioNextText=nextText;
    }
    words.get('vocab-はし').dictionaryUsage={note:'In deze les betekent はし brug (橋), zoals bij het oversteken van een rivier.'};
    words.get('vocab-とります').dictionaryUsage={note:'Bij しゃしん betekent とります een foto maken (撮る).'};
    for(const level of levels){
      for(const [index,entry] of level.lessons.entries()){
        const id = 'l'+level.number+'-'+(index+1), lesson = manifest.lessons.find(l=>l.id===id);
        const blocks = [], introduced = new Set();
        lesson.models = [];
        lesson.wordIds = [...new Set(lesson.wordIds)];
        for(const app of lesson.applications){
          const part = entry[app.part], reading = readings.get(app.readingId);
          reading.audioTextKana = spoken(reading.text);
          app.grammarHint = entry.hint;
          app.resourceKind = 'notice';
          app.models = [];
          for(const [i,[sentence,meaning]] of part.lines.entries()){
            const key='ABCD'[blocks.length], linkedWordIds = part.targets[i].map(form=>'vocab-'+form);
            const model = {id:'sentence-'+id+'-'+key,sentence,meaning,audioTextKana:spoken(sentence),linkedWordIds,
              parts:linkedWordIds.filter(w=>sentence.includes(words.get(w).japanese)).map(w=>[words.get(w).japanese,'Bouwsteen',words.get(w).meaning])};
            app.models.push(model);
            lesson.models.push(model);
            const wordIds = linkedWordIds.filter(w=>words.get(w).introducedAt===reading.introducedAt&&!introduced.has(w));
            wordIds.forEach(w=>introduced.add(w));
            blocks.push({key,sourcePart:app.part,index:i,wordIds,grammarIds:[],models:[model]});
          }
          app.newWordIds = blocks.filter(b=>b.sourcePart===app.part).flatMap(b=>b.wordIds);
          for(const [i,q] of app.questions.entries()){
            const exercise=manifest.exercises.find(e=>e.id==='exercise-'+app.id+'-'+(i+1));
            exercise.context=reading.text;
            q.sourceId=exercise.id;
          }
        }
        lesson.didactics={revision:4,canDo:entry.goal,integration:index===4,splitParts:true,
          newWordIds:[...introduced],microblocks:blocks,flow:['A','B','source-A','C','D','source-B','Lestoets']};
      }
      const [text,translation,question,answer,...other] = level.bonus;
      const bonus=manifest.bonus.find(b=>b.id==='bonus-l'+level.number+'-5');
      Object.assign(bonus,{text,translation,question,answer,choices:[answer,...other],audioTextKana:spoken(text)});
    }
  }
  const api={plans,apply};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  else root.LanguageJourneyTravel=api;
})(typeof globalThis!=='undefined'?globalThis:this);
