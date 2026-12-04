# Japanse woordenbank, eerste 1.000 vormen

De ranglijst is de eerste 1.000 vormen uit de gefilterde Japanse wordfreq 3.1.1-lijst met lezingen uit SudachiDict Core 20261015. Frequentie meet schrijfvormen in een gemengd corpus. De JSON bevat alle kandidaatlezingen. De frequentiedata vallen onder CC BY-SA 4.0. Bewaar de meegeleverde woordfrequentiebronvermeldingen en de Apache 2.0-licentie voor SudachiDict.

De cursus behoudt haar eigen manifest en IDs. De zoekfunctie aan de startpagina vergelijkt de volledige schrijfwijze en opgegeven lezing. Alleen een eenduidig lexiconitem komt in aanmerking voor automatisch afspelen. Een vorm met verschillende lezingen, een contextafhankelijke vorm of ontbrekende lezing vraagt controle. De index kent 39 gecontroleerde hergebruikverwijzingen naar v4-cursusbestanden.

```powershell
node scripts/frequency-plan.cjs
node --use-system-ca scripts/frequency-render.cjs <lokale-stagingmap> 647 8000
node scripts/frequency-bind.cjs <lokale-stagingmap>
node scripts/version-client-assets.cjs
node --test tests/frequency-bank.test.cjs
```

Het renderproces gebruikt de bestaande goedgekeurde stem A en schrijft vooraf een checkpoint per API-aanroep. Een onzekere poging vereist handmatige controle. Gebruik dezelfde stagingmap om te hervatten. De rendergrens telt alle verstuurde tekens en accepteert uitsluitend gerapporteerde kosten tot het aantal invoertekens per aanvraag. De bindstap kopieert uitsluitend daadwerkelijk aangemaakte en geregistreerde opnamen en schrijft een afzonderlijke index.

## Uitbreiding naar rang 1–10.000

De eerste 1.000 records behouden hun stabiele IDs. De 647 eerder gemaakte v4-bestanden blijven beschikbaar voor controle. De app houdt 32 eerder uitgesproken contextafhankelijke vormen buiten de losse uitspraakkoppeling. Het rapport `data/ja-frequency/open.json` bevat de kandidaatlezingen en reden per open vorm. Kijk bij meerduidigheid naar de betekenis en uitspraakcontext voordat je een opname toevoegt.

Het resterende runplan telt 7.019 nieuwe opnamen en 24.661 invoertekens. De runner reserveert per aanvraag maximaal één credit per invoerteken, stopt bij ontbrekende kostenmetadata of een onverwacht tarief en herhaalt onzekere aanvragen niet automatisch. Op Windows staan de status, checkpoints, audit en browserlog onder `Documents\Codex\Language-Journey-v4-10000`. `Status.ps1` leest de stand zonder aanroepen naar ElevenLabs. Controleer na een onderbreking eerst `status.json`, `attempts.jsonl`, `costs.jsonl` en de MP3-bestanden.
