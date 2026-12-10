# iPhone-opslag bij een oud Recall-profiel

De aangeleverde iPhone-diagnose meldt een leesbaar profiel en uitsluitend `legacy-mastery-checkpoint → QuotaExceededError`. Het profiel en het eerdere herstelpunt nemen naar schatting samen 3.249.800 UTF-16-bytes in. Een extra volledige profielkopie zou dit op circa 5.838.246 bytes brengen. De diagnose bevat geen mislukte vervanging van de hoofdsleutel.

Bij een mislukte of onbevestigde Recall-herstelkopie stelt de app de omzetting uit. Ze toont de oude mastery via een alleen-lezen weergave en bewaart de drie oorspronkelijke mastery-/SRS-velden bij gewone saves, de CSV-import en de noodexport. Geplande Recall pauzeert zodat nieuwe beoordelingen de oude bron niet veranderen. Vrij oefenen, lesafronding en CSV-import blijven beschikbaar. Bij een volgende appstart kan de omzetting doorgaan zodra een exacte herstelkopie is teruggelezen. Bestaande herstelpunten worden niet vervangen.

JSON-herstel vereist een teruggelezen herstelpunt van het actieve profiel. Een bestaande, overeenkomende kopie kan worden hergebruikt zonder een nieuwe volledige opslagwrite. Als het persistente profiel inhoudelijk afwijkt van de stand in het tabblad, bevat het herstelpunt ook de oorspronkelijke persistente bron. Als geen passende kopie bestaat en er geen nieuwe kan worden geverifieerd, stopt het herstel vóór de primaire write. Na een geslaagde write leest de app de hoofdsleutel terug vóór ze succes meldt.

De mobiele WebKit-proef gebruikte uitsluitend synthetische profielen. Deze controleerde alleen een geweigerde mastery-herstelkopie, een apart geweigerde primaire write, een tweede identieke CSV-import en zowel geblokkeerd JSON-herstel als herstel met hergebruik van een geverifieerde kopie. De fysieke iPhone en productiegegevens zijn niet gebruikt.
