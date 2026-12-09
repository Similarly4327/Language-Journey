# Passport-import met weinig opslagruimte

De bijlage `LJ_JP_2026-12-09_training_update.csv` is 6.557 bytes en bevat 19 geldige regels. In een profiel met de zes bekende cursuswoorden geeft de echte preview drie nieuwe woorden, twee nieuwe kanji, zes reeds aanwezige woorden en nul ongeldige regels. De zes grammatica- en twee partikelregels blijven informatief volgens het huidige CSV-contract.

## Gereproduceerde oorzaak

De proef gebruikte het originele bestand, een geïsoleerd profiel en WebKit op 402 px. Een testadapter beperkte de beschikbare ruimte tot 16.000 extra bytes na het voorbereiden van het profiel. De meting telt twee bytes per UTF-16-code-eenheid en is bedoeld om schrijfvolumes te vergelijken. De Safari-opslagruimte van het oorspronkelijke profiel is niet gemeten.

| Meting | Eerdere liveversie `c1f3d72` | Aangepaste import |
| --- | ---: | ---: |
| Totale browseropslag in het testprofiel vóór import | 1.305.278 bytes | 1.305.278 bytes |
| Hoofdsnapshot inclusief sleutel vóór import | 652.242 bytes | 652.242 bytes |
| Gevraagde aparte herstelkopie | 652.122 bytes | 592 bytes |
| Geschreven hoofdprofiel na import | geen write bereikt | 660.886 bytes |

De oude `savePassportKnowledge` strandt op `localStorage.setItem` voor `:passport-before-import`, vóór de hoofdwrite. `QuotaExceededError` werd vertaald naar de algemene fouttekst. Het origineel bleef gelijk en **Bevestigen** bleef uitgeschakeld. De aangepaste route laat dezelfde preview zien en bewaart de drie woorden en twee kanji binnen hetzelfde testbudget.

De uitgangsopslag bevatte ook een lokaal herstelpunt van eerder voortgangswerk van ongeveer 652 KB. In een genormaliseerd leeg testprofiel bedroegen `vocabMastery` en `itemMastery` samen circa 618 KB door de vooraf gevulde mastery-registers. De profielvelden bevatten geen audio-opnamen. De import voegt geen tweede volledige kopie meer toe. Er zijn geen bestaande herstelpunten, voortgang of sitegegevens verwijderd. De app gebruikt voor Passport lokale opslag en de bestaande browserlock. De proef vond geen schemafout, verkeerde bestandsencoding, ID-conflict of service worker als oorzaak van het gereproduceerde probleem. Of het oorspronkelijke iPhone-profiel dezelfde uitzondering gaf, blijft onbevestigd.

## Schrijfvolgorde en herstel

`commitPassportImport` stelt de kandidaat en meting samen vóór een mutatie in de actieve appstate. Het controleert de huidige basis onder de browserlock, serialiseert de kandidaat en schrijft de compacte `:passport-import-recovery`-delta. Die delta bewaart de vorige versie van gewijzigde kennisregels, de nieuw toegevoegde tekens en de verwijzing naar de importmeting. De app vervangt vervolgens het profiel in één write, leest het terug en werkt daarna de UI bij. De bestaande volledige JSON-back-up blijft de route voor profielherstel. Er is geen automatische restore.

Quota, geblokkeerde browseropslag, een verouderde preview en een onbevestigde write krijgen een eigen melding. De selectie blijft beschikbaar na een mislukte poging. Annuleren tijdens een wachtende lock voorkomt de commit. Een meting bevat uitsluitend de toegevoegde woorden en ontmoete kanji, zonder extra mastery, leertijd of kanji-Recall-ontgrendeling.

## Aangeleverde Japanse vorm

`はなします` hoort bij één lexeme met woordenboekvorm `話す（はなす）`. In de actieve cursuscatalogus was dat lexeme nog afwezig. Bij de eerste import blijft de exact geleerde vorm het Recall-doel en toont Kennis de relatie met de woordenboekvorm. Wanneer een persoonlijke `話す`-entry al bestaat, wordt de vervoeging aan die entry gekoppeld en blijft de bestaande Recall-ID intact. De koppeling vereist een passende spelling, lezing en betekenis. `そのあと` blijft een eigen uitdrukking. De twee expliciete kanjirijen bewaren ook hun aangeleverde lezing en betekenis.

De daadwerkelijke opslaglimiet, tabverwijdering onder geheugendruk en PWA-opslag op de fysieke iPhone zijn niet gemeten. De browserproef gebruikte geen echt leerprofiel. [Bugopdracht](https://docs.google.com/document/d/1jhCAqqQS4LEKg4z1ihpdcuiXzkoAx016u9bUzIbyNW8/edit)
