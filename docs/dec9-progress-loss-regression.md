# Verlies van lesvoortgang en Passport-import

De melding betreft 337 woorden na een les, later 328 woorden en een ontbrekende lesstatus. De opgeslagen les en de oorspronkelijke import waren niet beschikbaar voor deze diagnose. De getallen hieronder komen uit een geïsoleerd synthetisch profiel. Er is geen echte gebruikersdata hersteld.

## Diagnose

- `index.html` bewaart het actieve profiel in de cursusgebonden `localStorage`-sleutel. De app vergelijkt de geladen en actuele snapshot binnen de browserlock voordat zij schrijft. Een geslaagde preview schrijft niets. Deze code gebruikt voor het profiel geen server, IndexedDB of service worker.
- Een afgerond thematisch lesdeel rendert in de eerdere versie het lesmenu terwijl de opslaglock nog kan wachten. Een onmiddellijk gesloten tab kan zijn wachtende write verliezen. Het tijdelijke herstelpunt stond alleen in `sessionStorage` en was in een nieuw tabblad weg. Bij een afwijkende tussentijdse write werd het oude herstelpunt verwijderd. Deze scenario’s verklaren hoe nieuw voortgangswerk verloren kan gaan. Ze bewijzen niet welke write volgorde het gemelde profiel had.
- `passport-csv.js` vereiste een bekende geschreven vorm en betekenis om een cursuswoord te herkennen. De preview onderscheidde ook geen reeds aangeleerd officieel woord van een toekomstig cursuswoord. `正しい` met `correct` en `間違い` met `vergissing` hebben nu expliciete vormen bij de bestaande IDs. De matcher gebruikt lezing én betekenis en laat afwijkende betekenissen apart. Een aantoonbaar equivalente oude persoonlijke import behoudt zijn eigen ID, notities en reviews.
- De CSV-parser herkende `KANJI` als geldig recordtype, maar de planner sloeg deze regels over. Een expliciete rij voor één teken gaat nu in de verzameling ontmoete kanji. Een kanji-spelling van een woord kent op zichzelf geen kanji toe. De import geeft ook geen kanji-mastery of kanji-Recall-kaart vrij.

## Opslag en gecontroleerd herstel

Vóór een kritieke schrijfopdracht bewaart de app een herstelpunt in lokale browseropslag. Een nieuw tabblad kan een eenduidig herstelpunt alleen hervatten als het profiel exact dezelfde basis heeft. Als het actuele profiel intussen is gewijzigd of meerdere kandidaten verschillen, blijft de reguliere opslag leidend en zijn de afzonderlijke herstelpunten beschikbaar voor beoordeling. De gebruiker kan ze downloaden zonder het profiel te vervangen. Zowel een lesdeel als Passport-export wacht op de bestaande opslag vóór succesvolle afronding of export.

Een echte kennisimport schrijft vóór de commit een volledig herstelpunt onder de cursusgebonden suffix `:passport-before-import`, inclusief de meest recente lokale lesstatus. Het bestaande restore-herstelpunt en eerdere migratiesnapshots blijven beschikbaar. De app herstelt het importherstelpunt niet automatisch. Beoordeel een gevonden JSON-bestand of lokale snapshot eerst en bevestig eventueel apart herstel. Een Passport-CSV kan woordkennis helpen terugvinden, maar kan geen lesresultaat of leertijd aantonen.

De volgende update heeft de volledige pre-importkopie vervangen door een compacte importdelta. Eerdere volledige herstelpunten blijven beschikbaar. [Diagnose van de iPhone-import](dec9-passport-iphone-save.md)

## Regressie

1. Begin met 328 bekende woorden. Rond de laatste stap van een echte themales af nadat negen doelen zijn geïntroduceerd. Controleer 337 woorden, Koper en deel B na herladen.
2. Plan een delta met `先生`, `はなします`, `そのあと`, expliciete kanjirijen `先` en `生`, en twee equivalente bestaande woorden. Bevestig 340 unieke woorden en twee extra ontmoete kanji na heropenen. Herimport schrijft niets opnieuw.
3. Vergelijk alle opgeslagen profielvelden. Alleen `passportKnowledge`, één nieuwe tijdlijn-/grafiekmeting en het opslagmoment horen te verschillen. Ranks, mastery-objecten, overige cursusvelden, SRS-reviews, eerdere activiteiten en leertijd worden in de test exact vergeleken.
4. Controleer een onderbroken opslaglock bij het sluiten van een tab, een divergerende nieuwe snapshot, een verouderde importpreview met omgekeerde schrijfvolgorde en een geïnjecteerde opslagfout. Een conflict maakt geen stilzwijgende vervanging en een fout publiceert geen importmeting.
5. Gebruik de daadwerkelijke CSV-knoppen om een foutief bestand af te wijzen, een geldige preview te annuleren en daarna te bevestigen. Controleer het bestand `340W.csv` en de opnieuw geopende tab.

De proef met een geblokkeerde browserlock is uitgevoerd op de eerdere liveversie `dd4b555` en op de aangepaste versie. De eerdere versie bewaarde geen herstelpunt buiten het sluitende tabblad en het nieuwe tabblad toonde deel B als onafgerond. De aangepaste versie bewaarde een lokaal herstelpunt en sloeg deel B na heropenen op zodra de lock vrijkwam. Beide tests sloten het leertabblad vóór de primaire save.

De importproef slaagde in desktop Edge en in mobiele WebKit-emulatie op 402 px. In WebKit bevestigde de test de import offline, herstelde de verbinding en opende de site in een nieuw tabblad. Een fysieke iPhone is niet gebruikt. iOS-specifieke tabverwijdering onder geheugendruk en de geïnstalleerde PWA blijven onbeproefd.

Bronnen [P0-incidentdocument](https://docs.google.com/document/d/1AksQm36RQeY0Xcd4umEoCYutOJYtz-m34TZ7ka7R1cU/edit) en [Passport-werkprompt](https://docs.google.com/document/d/1U1xJLqN51N6-CSOI26easY2VdAZvWy5Rhvhd9b1usTQ/edit).
