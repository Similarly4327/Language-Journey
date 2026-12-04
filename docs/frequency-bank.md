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
