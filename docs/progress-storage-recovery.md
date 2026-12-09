# Browseropslag en noodexport

## Gemelde situatie

De iPhone toont nog 326 woorden, 34 bouwstenen en 305 activiteiten. De status meldt dat browseropslag niet beschikbaar is. De JSON-back-up geeft dezelfde algemene fout als een mislukte schrijfactie. Er is geen meting van dit fysieke toestel. De werkelijke uitzondering en het beschikbare quotum blijven onbekend.

## Aangetroffen schrijfpaden

- `localStorage` bevat het hele profiel, inclusief `ranks`, `itemMastery`, `vocabMastery`, cursusstatus, Passport-kennis, Recall/SRS en de studiehistorie. Instellingen en de avatarrotatie hebben kleinere sleutels. De app bewaart verder bestaande migratiekopieën, tijdelijke tabherstelpunten, een volledige herstelkopie vlak vóór JSON-restore en sinds `7eabb52` een compacte Passport-importdelta.
- Een leeg, genormaliseerd controleprofiel kwam eerder uit op circa 652 KB in UTF-16. Ongeveer 470 KB zat in `vocabMastery`, 148 KB in `itemMastery` en 26 KB in `ranks`. Er zijn geen audiobestanden in deze blokken. Activiteiten, Passport-context, bladwijzers en herstelpunten kunnen de opslag verder laten groeien. De cijfers zijn van een synthetisch profiel.
- Het oude JSON-exportpad vroeg eerst een lock en `isCurrent()` aan. `storageOk=false` of een conflict weigerde daarmee zelfs een download van de nog aanwezige gegevens. De UI deed na de download nog een profielwrite voor de datum. Bij de start kon een fout tijdens het bewaren van een Recall-migratiekopie de schrijfstatus blokkeren hoewel het profiel zelf leesbaar bleef.

## Noodexport en diagnose

**Voortgang → Language Passport → Back-up exporteren (JSON)** bouwt het bestand synchroon op uit de actieve tab. De knop hoeft geen opslaglock te krijgen, schrijft geen datum terug en blijft bruikbaar als een save is geweigerd. Metadata markeert onopgeslagen wijzigingen, een conflicterend tabblad, onbevestigde opslag of een profiel dat slechts gedeeltelijk is geladen. De bestaande expliciete bevestiging bij JSON-restore blijft gelden.

**Opslagdiagnose (JSON)** bevat de foutnaam per aangetroffen lees- of schrijfpad, aantallen geschatte UTF-16-bytes per app-sleutelsoort en de relatieve grootte van de profielvelden. Zij bevat geen profielinhoud, tab-ID's of exceptionberichten. `navigator.storage.estimate()` staat alleen als schatting voor de hele origin gerapporteerd. De waarde is geen limiet voor `localStorage`. [MDN StorageManager.estimate](https://developer.mozilla.org/en-US/docs/Web/API/StorageManager/estimate)
