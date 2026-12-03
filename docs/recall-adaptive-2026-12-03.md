# Adaptieve gemengde Recall — 3 december 2026

De bestaande `getRecallSession` blijft de enige planner. De aanpassing schrijft geen reviews, kennisstappen, credits of voortgang. De woord- en schrift-ID's en hun beide SRS-richtingen blijven behouden. Vrij oefenen en zijn expliciete filters gebruiken de bestaande pool en vallen buiten deze selectie-aanpassing.

## Bewijs en startwaarden

Een geldige reviewstatus komt uit de bestaande SRS-records van het kana-woord: `lastGrade: knew`, een positieve `lastReviewedAt` en de bestaande opeenvolgende succesvolle `repetitions`. De sterkste bewezen richting bepaalt de behaalde stap; richtingen worden niet opgeteld. Een introductie, lesrank of render telt niet mee.

| Bestaande woordstatus | Streefdeel schrift |
| --- | --- |
| Minder dan 3 bewezen opeenvolgende successen | 0%; geen nieuwe schriftkaart activeren |
| 3 successen | 20% |
| 4 successen | 25% |
| Minstens 5 successen en interval minstens 7 dagen | 50% |
| Minstens 6 successen en interval minstens 14 dagen | 60% |
| Een richting heeft als laatste beoordeling `again` | 0% woordbijdrage; kana krijgt voorrang |

Deze mapping is een configureerbare selectieheuristiek (`RECALL_KANJI_SHARES`), geen nieuwe masteryformule. De sessiestreefwaarde is het gemiddelde over de beschikbare kana-woorden. Een toegestane schriftkaart met bewezen bronwoord houdt minimaal 20% streefdeel voor schrift aan, zodat veel nog niet herhaalde woorden een nieuwe schriftkaart niet steeds voorbij de sessielimiet duwen. Een reeds actieve schriftkaart behoudt toegang en dat minimum ook als het bronwoord weer zwak is. Een gedeeld teken blijft één `kanji-card:`-identiteit; de context komt uit een werkelijk aangeleerd en toegestaan bronwoord, met voorkeur voor de sterkste bewezen woordstatus.

## Grenzen en afwijkingen

Bestaande due-kaarten gaan nog steeds vóór nieuwe kaarten. Zwakke/eerder due woorden behouden de bestaande volgorde binnen hun soort. De planner mengt beide soorten vóór de bestaande limieten van 40 totaal en 20 nieuw. Richtingen blijven afzonderlijke kaartpogingen. De vijfdaagse Level 11-selectiebonus blijft intact.

De verhouding is geen quotum: een tekort aan schrift vult met woorden aan, en omgekeerd kunnen alleen beschikbare due schriftkaarten een groter aandeel geven. Toekomstige kaarten komen nooit vervroegd; er worden geen extra vragen toegevoegd om een percentage te halen. Bij kleine sessies ontstaan afrondingen; 5 due-vragen bij 20% levert één schriftvraag op. Al actieve schriftkaarten worden niet opnieuw door de eerste-activatiepoort geblokkeerd en verdwijnen niet uit SRS.

## Gerichte verificatie

`node --test tests/recall-adaptive.test.cjs` controleert de bewijsdrempel, herhaald selecteren zonder writes, deterministische vroege/gevorderde/stabiele/zwakke pools, een sessie van 5, schaarse schriftkaarten en toekomstige due-data. In de voldoende grote deterministische due-pool van 40 vragen zijn de gerealiseerde verhoudingen 32/8, 30/10, 20/20 en 16/24 (woord/schrift). Een zwakke pool met reeds actieve schriftkaarten geeft 32/8. Bij slechts één due schriftkaart geeft de aanvulling 39/1.
