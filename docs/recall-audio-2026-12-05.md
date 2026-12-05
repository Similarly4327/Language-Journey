# Recall-antwoordaudio: します

## Oorzaak en herstel

De drie opties なんじ, どれ en きょう verwijzen naar hun bestaande `vocab-*`-ID met lokale A/B-opnamen. Voor de losse vorm します bestond geen cataloguswoord, audioregistratie of manifestopname met die volledige uitspraak. Recall haalt afleiders uit de toegelaten kaarten; een persoonlijke Passport-import kan deze vorm toevoegen. Zonder de oorspronkelijke gebruikersopslag is de herkomst van de gemelde kaart niet definitief vast te stellen. De bestaande resolver verborg de ontbrekende speaker terecht; er was geen bewijs voor een verkeerd pad of dubbele decoy-handler.

De bestaande centrale uitspraaklijst bevat nu `utterance-form-shimasu`, tekst en reading beide exact します, zonder fictieve lesintroductie (`level` en `lessonId` zijn `null`). Dit is audio voor een bestaande taalvorm, geen nieuw curriculumwoord of SRS-item. De uitspraak verschilt van de woordenboekvorm する; daarvan wordt geen opname hergebruikt. De bestaande ElevenLabs-pipeline genereerde uitsluitend deze twee ontbrekende opnamen met de reeds goedgekeurde `eleven_v4`-instellingen:

| Stem | Bestand | Gedecodeerd |
| --- | --- | --- |
| A, normale antwoordweergave | `assets/audio/ja/sentences/8e2d462a693f8721-A-27f222afe66a05ee.mp3` | 35.280 samples, 44.100 Hz, 0,80 s |
| B, alternatieve stem | `assets/audio/ja/sentences/8e2d462a693f8721-B-bb8b1f42b4d9f068.mp3` | 42.336 samples, 44.100 Hz, 0,96 s |

Beide MP3s zijn volledig gedecodeerd met PyAV. Een onafhankelijke lokale Faster Whisper base-transcriptie (`language='ja'`, CPU/int8, beam size 5, geen meegegeven voorbeeldtekst) gaf voor beide exact **します**. ElevenLabs-transcriptie gaf HTTP 401; er zijn geen rechten gewijzigd. De tijdelijke verificatiehulpmiddelen en het model staan buiten de repository. Dit is automatische bestands- en uitspraakcontrole, geen menselijke luisterbeoordeling of bewijs van perfecte intonatie. `individuallyListened` blijft `false`; de bestaande modelgoedkeuring is behouden.

## Reproduceerbare Recall-dekking

`node scripts/recall-audio-audit.cjs` gebruikt de werkelijke Recall-functies in een geïsoleerde VM met een maximale cursusgeschiedenis. De audit schrijft geen gebruikersopslag en genereert geen audio. Een optioneel bestandsargument bewaart de volledige JSON. Elke ontbrekende rij bevat zichtbare tekst, reading, canoniek ID/kaart, lescontext, richting, resolver-key, paden en oorzaak. Persoonlijke willekeurige importwoorden vallen buiten een eindige cursusaudit; de gemelde importvorm is expliciet als fixture opgenomen.

Resultaat na herstel:

- 475 toegelaten cursuskaarten en 950 gegenereerde vragen in beide richtingen.
- Exhaustieve verzameling via `flashcardCandidateAnswers(other, card, direction)`: 433 Japanse tekst/richting-combinaties; geen ongecontroleerde kandidaten.
- Met de gemelde vier opties: 435 contextregels, 434 unieke Japanse teksten, allemaal met bestaande lokale audiobron. Eén ontbrekende uitspraak hersteld met twee bestanden; nul resterende ontbrekende items in deze scope.
- De bestaande orthografietoetsen verbergen bewust audio vóór het antwoord. Hun 85 Japanse juiste antwoorden en 477 kandidaattekst/richting-combinaties zijn apart geteld. Nederlandse betekenissen met een Japanse lezing tussen haakjes vallen onder de bestaande Nederlandse-optiepolicy.

Een ontbrekend manifestitem, een werkelijk ontbrekend bestand en een onbekende registratie blijven afzonderlijk herkenbaar; de test verwijdert de します-opnamen uit een kopie en controleert dat er geen speaker verschijnt. Kanji-opties gebruiken uitsluitend de bestaande, identieke volledige woordlezing. Correct antwoord どれ en afleider します krijgen dezelfde resolver en speakercomponent.

## Controles en publicatie

`node --test tests/recall-audio-audit.test.cjs tests/audio-course.test.cjs tests/audio.test.cjs`: 35 tests geslaagd; de vier nieuwe tests ook afzonderlijk na de laatste auditverfijning. `node scripts/audio-audit.cjs`: geen fouten, waarschuwingen, ontbrekende readings of ontbrekende audio; bestaande niet-gerefereerde bestanden zijn niet verwijderd. Voortgang, antwoordkeys, shuffle, SRS, Dictionary-ID's en gebruikersgegevens zijn niet aangepast.

Op de live app vóór de correctie is de kaart ‘welke’ gereproduceerd met de vier gemelde opties op 360 px breedte. Alleen します miste een speaker. Voor de controle van de publicatie kan dezelfde opgeslagen testkaart worden hervat. Tik op de speaker naast します, wacht tot de MP3 is afgespeeld en controleer daarna dat します als fout antwoord en どれ als correct antwoord verschijnen.
