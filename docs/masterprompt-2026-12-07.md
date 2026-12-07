# Language Journey — uitvoering masterprompt van 7 december

De [masterprompt](https://docs.google.com/document/d/1fIXTchxotgDulnTdY_PzoIIt1YAlMmFZtULEB-Of_lA/edit) consolideert tien bronopdrachten. De uitgangsversie was `d7fb55f`. De oorspronkelijke documenten blijven naslag in Drive.

| Onderdeel | Bevinding en uitvoering |
| --- | --- |
| Recall en JLPT | Vóór de wijziging gebruikte de uitgegeven Recall-kaart één onthulknop. Beheersingsdetail en JLPT gebruikten elk een eigen score. De twee antwoordroutes gebruiken nu dezelfde antwoordgenerator en één cumulatieve score. Een score bij 1,00 blijft historisch behouden terwijl de gewone herhaling doorloopt. |
| Passport en gegevens | Het bestaande CSV-schema, bevestiging, dubbele-importcontrole, geschiedenis en i+1-export blijven in gebruik. Nieuwe imports beginnen op 0,00. Reviews en bladwijzers zitten in de bestaande JSON-back-up. |
| Cursus | Level 7 opent met compacte leskaarten. De bestaande Level 9-generator en zijn variatietests zijn gecontroleerd. De Level 11-tests oefenen de herkenningsstap, automatische feedback en behoud van oude saves. Level 13 hergebruikt じ en ふん uit Level 8 en behoudt hun IDs en bestaande herhaalplanning. じかん blijft nieuw in les 4. |
| Kennis en leessteun | Kennis toont geïntroduceerde kanji en items die 1,00 hebben bereikt. Woord- en tekenartikelen linken naar elkaar. Zoeken ondersteunt geleerde Japanse schrijfwijzen en Passport-notities. De nieuwe match voor reeds in kanji geschreven woorden werkt naast de bestaande antwoordbescherming. |
| Muziek | De twee zichtbare blokken en de bestaande introductie via deelgroepen zijn gecontroleerd met de muziektests. |
| Bladwijzers | Les-, examen-, thema- en muziekvragen bewaren de uitgereikte tekst en antwoordopties. Naslag toont beschikbare bronuitleg en Dictionary-links. De bestaande profielback-up kan de bladwijzers meenemen. |
| Audio en avatar | De [audio-audit](audio-avatar-audit-2026-12-07.md) bevat de reproduceerbare inventaris en de grenzen van de controle. Audio van Level 9 is in deze release niet gewijzigd. |

## Score en migratie

- Een juiste keuze na **Ik weet het** voegt 0,20 toe. Een juiste keuze na **Toon antwoorden** voegt 0,05 toe. Bij een kaart zonder meerkeuzeopties telt een expliciete zelfbeoordeling via **Ik weet het**. Enkel onthullen, overslaan en een fout leveren 0,00 op.
- Het bewijs gebruikt één woord-ID of één afzonderlijk getoetst teken. Een geboekte bijdrage kan maar één keer per geplande cyclus en per lokale kalenderdag worden toegekend. Antwoorden op herstelvragen tellen niet mee voor historische beheersing.
- Zelfstandig correct gebruikt de bestaande reeks van 1, 3 en 7 lokale kalenderdagen, daarna verdubbeling tot 180 dagen. Geholpen correct gebruikt de vorige termijn, begrensd op 1–7 dagen, zonder de reeks te verhogen. Een fout plant de bestaande hersteltermijn van zes uur. Extra oefeningen wijzigen de geplande datum niet.
- De interne schaal van 60 eenheden houdt oude derden, oude vijfden en nieuwe stappen van 0,05 exact. De migratie behoudt de hoogste bekende eerdere score wanneer eerdere weergaven uiteenliepen. Oude SRS-records met aantoonbare succesvolle herhalingen dienen als terugval voor oudere woordprofielen zonder score. Oude reviewevents blijven bewaard. De oorspronkelijke profieltekst wordt vóór de migratie lokaal apart opgeslagen.
- De bestaande 70/30-verdeling en de vijf cumulatieve niveaudoelen blijven gelden. Een Passport-introductie en een lesmedaille leveren prospectief geen JLPT-krediet.

## Open bewijs

- Het audio-inventarisbestand beschrijft geregistreerde opnamen. Een volledige uitspraak- en avatarcontrole per scherm en over alle dynamische vraagvarianten blijft open.
- De mobiele controles gebruiken WebKit-emulatie en Edge. Controle op een fysiek iPhone-apparaat blijft open.
- De masterprompt blijft actief in Drive tot het resterende bereik aantoonbaar klaar is.
