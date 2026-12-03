# Locatietekst en kanjiherkenning, 3 december 2026

## Herkomst en gerichte vertaalcontrole

De fout was letterlijk opgenomen in `thematic-didactics.js`, in het model voor おりば. Het was geen romaji-fallback. De Japanse zin, kana-audiotekst en bestaande zin-ID zijn behouden. De Nederlandse tekst luidt nu “De uitstapplaats is voor het hotel.” Het aangrenzende model voor しゅうてん en de routekaart, reisbron en halte-uitwisseling uit dezelfde Level 13-context gebruiken consequent “voor het hotel”. Andere gevonden plaatsmodellen, waaronder うしろ en となり, bevatten al betekenisdragende Nederlandse locatietekst; er is geen algemene vertaling van officiële halte- of plaatsnamen toegevoegd.

## Ontbrekende herkenningsstap

電車 en 駅 hadden een echt introductiepunt `13-1-A`, maar alleen de Level 11-microblokken bevatten een `kanjiRecognition`. De gedeelde woordenkaart toonde de schrijfwijze en ging vervolgens door met alleen de nieuwe kana-woorden. Bekende kana-woorden kregen daardoor geen nieuwe schriftvraag.

De bestaande `kanji-check`-stap ondersteunt nu meerdere canonieke doelen. Level 13 les 1 bevat volledige schrijfwijze → betekenis/kana en kana → schrijfwijze voor beide woorden, plus compacte betekenisbijdragevragen voor 電 en 車. Introductie en feedback tonen 電（でん） = elektriciteit, 車（しゃ） = voertuig/auto; samen 電車（でんしゃ） = trein. 駅（えき） blijft één teken. De oefeningen gebruiken dezelfde reveal, foutfeedback, gerichte herkansing en automatische doorgang. Alleen daadwerkelijk bekende en geïntroduceerde doelen worden aangeboden. De componentherkenning heeft eigen additive opslag, zonder woordcredits.

De audit vond dezelfde ontbrekende koppeling bij 水. Deze past in een vrij slot van een later microblok binnen Level 14 les 1; het bestaande introductiepunt en historische exposure blijven behouden. 人 in Level 12 les 1 past niet binnen de bestaande vier blokken van drie nieuwe doelen. Dit concrete authoringspunt staat in `manifest.kanjiIntroductionReview`; het is niet stilzwijgend als geoefend gemarkeerd en de bestaande introductie/progressie is behouden.

## Generator en broncontrole

Canonieke componentmetadata staan op de bestaande vocabulaire-entry. Recall gebruikt voor een teken diens eigen betekenisbijdrage en contextuele kana-reading; de volledige woordbetekenis wordt nooit als losse tekenbetekenis overgenomen. Alle opties met readings blijven kana, ook afleiders. Nieuwe tekenvragen zonder volledige componentdata worden overgeslagen en staan op `manifest.kanjiComponentReview`. De hele schrijfwijze blijft oefenbaar; bij een enkel teken met ongedocumenteerde componentcontext wordt een `kanji-word:`-kaart gebruikt. Oude SRS-records worden niet verwijderd of aangepast.

Dezelfde volledigheidscontrole geldt voor de bestaande muziekkanjigenerator. Ontbrekende componentmetadata levert daar alleen hele-woordoefeningen op. Actieve schriftvragen hebben geen kana-details of speakers die de gevraagde lezing verraden; uitleg, betekenis en audio blijven beschikbaar bij introductie en feedback. Kana-woordvragen en Japanse les-/modelaudio behouden hun normale speakers.

Bronnen: de expliciete contextuele bijdragen voor 電, 車 en 駅 uit de actieve opdracht van 3 december; de bestaande gesourcete muzieknotities; [Japan Foundation, Marugoto Kanji Word List](https://marugoto.jpf.go.jp/assets/docs/download/elementary1_c/MarugotoElementary1CompetencesKanjiList.pdf), gecontroleerd op 3 december (駅 えき, 電車 でんしゃ, 車 くるま als zelfstandig woord, en de bestaande Level 11-vormen). Alleen de lezing **しゃ binnen 電車** wordt gebruikt voor die componentvraag, niet als losse algemene lezing van 車.

## Verificatie

Gerichte VM-regressies voor leskaart, actieve vragen, feedback, locatietekst, canonieke IDs, bestaande voltooide lessen, ranks, SRS, muziek en adaptieve Recall zijn uitgevoerd. De inhoudsvalidator meldt nul fouten; ongedocumenteerde componenten en het volle Level 12-blok zijn expliciete reviewpunten. Browsercontrole en de uiteindelijke volledige testset worden in de hoofdaudit vastgelegd.
