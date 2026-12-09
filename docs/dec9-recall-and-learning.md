# Language Journey — update van 9 december

| Onderdeel | Bevinding en wijziging |
| --- | --- |
| Recall-advies | De startpagina koos de eerstvolgende **toekomstige** herhaling, ook als eerdere kaarten nog openstonden. De bestaande wachtrij bepaalt nu wat zichtbaar is. Een verstreken tijd met verschuldigde kaarten geeft **Je Recall-sessie staat klaar**. Een overgeslagen kaart behoudt haar planning. |
| Beheersing | **Ik weet het** levert bij een juist antwoord +0,20 op en **Goede gok** +0,02. Op een geldige fout bij een ooit beheerst item gaat 0,04 van de actuele score. De eerste mijlpaal geeft eenmalig 1,10. Per kalenderdag en reviewcyclus telt maximaal één beoordeling per canoniek woord of kanjiteken. |
| SRS en overgang | De bestaande sterke beoordeling gebruikt 1, 3 en 7 dagen, daarna verdubbeling tot 180 dagen. Een geholpen beoordeling gebruikt de bestaande voorzichtige termijn van 1–7 dagen. Een fout plant na zes uur opnieuw. De opslag gebruikt 300 eenheden per punt, zodat eerder verdiende derden en de nieuwe honderdsten exact blijven. Oude volledige scores krijgen eenmaal de reserve. De vorige profieltekst blijft beschikbaar als lokaal herstelpunt. JLPT telt maximaal 1,00 per item. |
| Bladwijzers | Het pictogram staat bij de vraagacties. De ingang onder **Recall → Oefenen** staat boven de leskeuze, ook wanneer de lijst leeg is. De bewaarde scène, keuzes en bestaande back-up blijven beschikbaar. |
| Levelopfrisser | Level 13 ging van 50 contextwoorden en 100 vragen naar 24 nieuw geïntroduceerde woorden en 48 vragen. Voorbeelden van weggefilterde voorkennis zijn でんしゃ, えき, ホテル, じ, ふん en つぎ. Echte nieuwe doelen zoals きっぷ, のりかえ en じかん blijven staan. De echte leveltoets behoudt haar context. |
| Introductie vóór oefening | De onderzochte lessen gebruikten de eigen woordgroep als vraagdoel. In een éénwoordgroep konden afleiders uit een volgende groep komen doordat de oefenpool de hele catalogus als terugval gebruikte. De terugval gebruikt beschikbare bekende of aangeboden woorden. Op een verse kaart zonder veilige afleiders werkt omdraaien als zelfcontrole. |
| Lesflow en medailles | Een afgerond deel A of B keert terug naar de open leskaart. De eerdere directe doorstart naar B is in de onderzochte versie niet gereproduceerd. Na beide delen volgt Koper. De lesactie heeft twee basisvragen per doel en een afzonderlijke vrijwillige foutenronde. Alleen de basisronde kan een promotie opleveren, maximaal één rangstap per les per lokale dag. |
| Lexemen | De drie aantoonbare gekoppelde vormen, hun scope en de resterende lesstof staan in de [lexemenaudit](lexeme-forms-dec9.md). De unieke woordtelling gebruikt de ouder-ID. Bestaande woord- en review-IDs blijven leesbaar. |

## Audio van de gemelde Recall-antwoorden

| Antwoord | Controle en aanpak |
| --- | --- |
| みせ | `vocab-みせ` wijst in de onderzochte versie naar de bestaande opname. De resolver toont de speaker en de clip antwoordde live met HTTP 200. De eerder gemelde afwezigheid was niet reproduceerbaar met deze versie. |
| よみました | De beleefde verleden vorm had geen exact audioregisteritem en geen clip. De centrale resolver kan nu `utterance-yomimashita` voor de volledige vorm selecteren. Eén opname is gegenereerd met ElevenLabs v4, stem A, uit de bestaande productieconfiguratie. Er is geen extra cursuswoord en de opname van よみます wordt niet als terugval gebruikt. |
| てつづき | Bestaande clip onder `vocab-てつづき`; speaker en live HTTP 200 gecontroleerd. |
| ゆっくり | Bestaande clip onder `vocab-ゆっくり`; speaker en live HTTP 200 gecontroleerd. |

`node scripts/recall-audio-audit.cjs` rapporteert de vier vormen afzonderlijk naast de 435 gecontroleerde Japanse Recall-antwoorden. De meting omvat de bekende cursuspool en deze voorbeelden. Persoonlijke toekomstige imports en de brede audit van alle andere apponderdelen vallen buiten deze meting. Er is één generatieverzoek gedaan met vijf Japanse tekens. De test controleert de exacte tekstkoppeling en dat de speler bij een ontbrekend bestand of audioregisteritem geen opname van de basisvorm aanbiedt.
