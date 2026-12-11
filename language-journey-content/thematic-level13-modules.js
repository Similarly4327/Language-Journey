(function(root){
  'use strict';
  // Level 13 authoring data only. Source IDs/audio and integration lesson l13-5 remain unchanged.
  // Train/seat terminology: https://www.jreast.co.jp/e/downloads/pdf/jr-east_guide_e.pdf
  // Legacy てんじ='display' is deliberately not a new target: use でんこうけいじばん.
  const lessons = {
  "l13-1": {
    "A": {
      "wordGroups": [
        [
          "vocab-のりもの",
          "vocab-ホーム",
          "vocab-ふつう"
        ],
        [
          "vocab-じこくひょう",
          "vocab-とっきゅう",
          "vocab-のりかえ"
        ]
      ],
      "context": [
        {
          "wordId": "vocab-のりもの",
          "text": "わたし の のりもの は バス です。",
          "prompt": "Welk vervoermiddel gebruik ik?",
          "answer": "de bus",
          "choices": [
            "de bus",
            "de trein",
            "de taxi"
          ],
          "kind": "understand"
        },
        {
          "wordId": "vocab-のりもの",
          "text": "",
          "prompt": "Mijn vervoermiddel is de trein.",
          "answer": "わたし の のりもの は でんしゃ です。",
          "choices": [
            "わたし の のりもの は でんしゃ です。",
            "わたし の のりもの は バス です。",
            "わたし の のりもの は タクシー です。"
          ],
          "kind": "recognize"
        },
        {
          "wordId": "vocab-のりもの",
          "text": "",
          "prompt": "Mijn vervoermiddel is de bus.",
          "answer": "わたし の のりもの は バス です",
          "choices": [
            "わたし",
            "の",
            "のりもの",
            "は",
            "バス",
            "です",
            "を"
          ],
          "kind": "build"
        },
        {
          "wordId": "vocab-ホーム",
          "text": "ホーム は 3ばん です。",
          "prompt": "Welk perron moet je hebben?",
          "answer": "perron 3",
          "choices": [
            "perron 3",
            "perron 1",
            "perron 2"
          ],
          "kind": "understand"
        },
        {
          "wordId": "vocab-ホーム",
          "text": "",
          "prompt": "Ik wacht op het perron.",
          "answer": "ホーム で まちます。",
          "choices": [
            "ホーム で まちます。",
            "ホテル で まちます。",
            "みせ で まちます。"
          ],
          "kind": "recognize"
        },
        {
          "wordId": "vocab-ホーム",
          "text": "",
          "prompt": "Ik ga naar perron 3.",
          "answer": "3ばん の ホーム に いきます",
          "choices": [
            "3ばん",
            "の",
            "ホーム",
            "に",
            "いきます",
            "で"
          ],
          "kind": "build"
        },
        {
          "wordId": "vocab-ふつう",
          "text": "ふつう は 8じ です。",
          "prompt": "Voor hoe laat staat de stoptrein gepland?",
          "answer": "om 8 uur",
          "choices": [
            "om 8 uur",
            "om 7 uur",
            "om 9 uur"
          ],
          "kind": "understand"
        },
        {
          "wordId": "vocab-ふつう",
          "text": "",
          "prompt": "Ik neem de stoptrein.",
          "answer": "ふつう に のります。",
          "choices": [
            "ふつう に のります。",
            "バス に のります。",
            "とっきゅう に のります。"
          ],
          "kind": "recognize"
        },
        {
          "wordId": "vocab-ふつう",
          "text": "",
          "prompt": "Dit is de stoptrein.",
          "answer": "ふつう は これ です",
          "choices": [
            "ふつう",
            "は",
            "これ",
            "です",
            "を"
          ],
          "kind": "build"
        },
        {
          "wordId": "vocab-じこくひょう",
          "text": "バス の じこくひょう は ここ です。",
          "prompt": "Van welk vervoermiddel is deze dienstregeling?",
          "answer": "van de bus",
          "choices": [
            "van de bus",
            "van de trein",
            "van de metro"
          ],
          "kind": "understand"
        },
        {
          "wordId": "vocab-じこくひょう",
          "text": "",
          "prompt": "Dit is de dienstregeling van de trein.",
          "answer": "でんしゃ の じこくひょう です。",
          "choices": [
            "でんしゃ の じこくひょう です。",
            "バス の じこくひょう です。",
            "でんしゃ の ホーム です。"
          ],
          "kind": "recognize"
        },
        {
          "wordId": "vocab-じこくひょう",
          "text": "",
          "prompt": "De dienstregeling is hier.",
          "answer": "じこくひょう は ここ です",
          "choices": [
            "じこくひょう",
            "は",
            "ここ",
            "です",
            "を"
          ],
          "kind": "build"
        },
        {
          "wordId": "vocab-とっきゅう",
          "text": "とっきゅう は くうこう に いきます。",
          "prompt": "Waarheen gaat de limited express?",
          "answer": "naar de luchthaven",
          "choices": [
            "naar de luchthaven",
            "naar het hotel",
            "naar de winkel"
          ],
          "kind": "understand"
        },
        {
          "wordId": "vocab-とっきゅう",
          "text": "",
          "prompt": "Ik ga met de limited express.",
          "answer": "とっきゅう で いきます。",
          "choices": [
            "とっきゅう で いきます。",
            "ふつう で いきます。",
            "バス で いきます。"
          ],
          "kind": "recognize"
        },
        {
          "wordId": "vocab-とっきゅう",
          "text": "",
          "prompt": "Daarna komt de limited express.",
          "answer": "つぎ は とっきゅう です",
          "choices": [
            "つぎ",
            "は",
            "とっきゅう",
            "です",
            "を"
          ],
          "kind": "build"
        },
        {
          "wordId": "vocab-のりかえ",
          "text": "つぎ の えき で のりかえ です。",
          "prompt": "Waar stap je over?",
          "answer": "op het volgende station",
          "choices": [
            "op het volgende station",
            "bij het hotel",
            "op de luchthaven"
          ],
          "kind": "understand"
        },
        {
          "wordId": "vocab-のりかえ",
          "text": "",
          "prompt": "Ik stap hier over.",
          "answer": "ここ で のりかえ です。",
          "choices": [
            "ここ で のりかえ です。",
            "つぎ の えき で のりかえ です。",
            "くうこう で のりかえ です。"
          ],
          "kind": "recognize"
        },
        {
          "wordId": "vocab-のりかえ",
          "text": "",
          "prompt": "Op het station is de overstap.",
          "answer": "えき で のりかえ です",
          "choices": [
            "えき",
            "で",
            "のりかえ",
            "です",
            "に"
          ],
          "kind": "build"
        }
      ],
      "lessonTest": {
        "text": "わたし の のりもの は でんしゃ です。じこくひょう を みます。くうこう から ふつう に のります。ホーム は 3ばん です。えき で のりかえ です。つぎ は とっきゅう です。わたし は ホテル に いきます。",
        "questions": [
          {
            "prompt": "さいしょ は？",
            "answer": "ふつう",
            "choices": [
              "ふつう",
              "とっきゅう",
              "バス"
            ]
          },
          {
            "prompt": "ホーム は？",
            "answer": "3ばん",
            "choices": [
              "3ばん",
              "1ばん",
              "2ばん"
            ]
          },
          {
            "prompt": "どこ で のりかえ です か。",
            "answer": "えき",
            "choices": [
              "えき",
              "ホテル",
              "みせ"
            ]
          },
          {
            "prompt": "のりかえ の あと は？",
            "answer": "とっきゅう",
            "choices": [
              "とっきゅう",
              "ふつう",
              "バス"
            ]
          }
        ],
        "variants": [
          {
            "text": "わたし の のりもの は でんしゃ です。じこくひょう を みます。くうこう から ふつう に のります。ホーム は 3ばん です。えき で のりかえ です。つぎ は とっきゅう です。わたし は ホテル に いきます。",
            "questions": [
              {
                "prompt": "さいしょ は？",
                "answer": "ふつう",
                "choices": [
                  "ふつう",
                  "とっきゅう",
                  "バス"
                ]
              },
              {
                "prompt": "ホーム は？",
                "answer": "3ばん",
                "choices": [
                  "3ばん",
                  "1ばん",
                  "2ばん"
                ]
              },
              {
                "prompt": "どこ で のりかえ です か。",
                "answer": "えき",
                "choices": [
                  "えき",
                  "ホテル",
                  "みせ"
                ]
              },
              {
                "prompt": "のりかえ の あと は？",
                "answer": "とっきゅう",
                "choices": [
                  "とっきゅう",
                  "ふつう",
                  "バス"
                ]
              }
            ]
          },
          {
            "text": "わたし の のりもの は でんしゃ です。じこくひょう を みます。ホテル から ふつう に のります。ホーム は 2ばん です。えき で のりかえ です。つぎ は とっきゅう です。わたし は くうこう に いきます。",
            "questions": [
              {
                "prompt": "さいしょ は？",
                "answer": "ふつう",
                "choices": [
                  "ふつう",
                  "とっきゅう",
                  "バス"
                ]
              },
              {
                "prompt": "ホーム は？",
                "answer": "2ばん",
                "choices": [
                  "2ばん",
                  "1ばん",
                  "3ばん"
                ]
              },
              {
                "prompt": "どこ で のりかえ です か。",
                "answer": "えき",
                "choices": [
                  "えき",
                  "くうこう",
                  "みせ"
                ]
              },
              {
                "prompt": "のりかえ の あと は？",
                "answer": "とっきゅう",
                "choices": [
                  "とっきゅう",
                  "ふつう",
                  "バス"
                ]
              }
            ]
          }
        ]
      }
    },
    "B": {
      "wordGroups": [
        [
          "vocab-きっぷ",
          "vocab-いきさき",
          "vocab-ばんせん"
        ]
      ],
      "context": [
        {
          "wordId": "vocab-きっぷ",
          "text": "駅 で きっぷ を かいます。",
          "prompt": "Waar koop ik het kaartje?",
          "answer": "op het station",
          "choices": [
            "op het station",
            "in het hotel",
            "in de bus"
          ],
          "kind": "understand"
        },
        {
          "wordId": "vocab-きっぷ",
          "text": "",
          "prompt": "Dit is mijn kaartje.",
          "answer": "これ は わたし の きっぷ です。",
          "choices": [
            "これ は わたし の きっぷ です。",
            "これ は わたし の かばん です。",
            "これ は わたし の パスポート です。"
          ],
          "kind": "recognize"
        },
        {
          "wordId": "vocab-きっぷ",
          "text": "",
          "prompt": "Ik laat het kaartje zien.",
          "answer": "きっぷ を みせます",
          "choices": [
            "きっぷ",
            "を",
            "みせます",
            "は"
          ],
          "kind": "build"
        },
        {
          "wordId": "vocab-いきさき",
          "text": "いきさき は ホテル です。",
          "prompt": "Waarheen reis je?",
          "answer": "naar het hotel",
          "choices": [
            "naar het hotel",
            "naar de luchthaven",
            "naar de winkel"
          ],
          "kind": "understand"
        },
        {
          "wordId": "vocab-いきさき",
          "text": "",
          "prompt": "De bestemming is de luchthaven.",
          "answer": "いきさき は くうこう です。",
          "choices": [
            "いきさき は くうこう です。",
            "いきさき は ホテル です。",
            "いきさき は えき です。"
          ],
          "kind": "recognize"
        },
        {
          "wordId": "vocab-いきさき",
          "text": "",
          "prompt": "De bestemming is de luchthaven.",
          "answer": "いきさき は くうこう です",
          "choices": [
            "いきさき",
            "は",
            "くうこう",
            "です",
            "を"
          ],
          "kind": "build"
        },
        {
          "wordId": "vocab-ばんせん",
          "text": "でんしゃ は 3ばんせん です。",
          "prompt": "Vanaf welk spoor gaat de trein?",
          "answer": "spoor 3",
          "choices": [
            "spoor 3",
            "spoor 2",
            "spoor 1"
          ],
          "kind": "understand"
        },
        {
          "wordId": "vocab-ばんせん",
          "text": "",
          "prompt": "De trein staat bij spoor 2.",
          "answer": "でんしゃ は 2ばんせん です。",
          "choices": [
            "でんしゃ は 2ばんせん です。",
            "でんしゃ は 3ばんせん です。",
            "でんしゃ は 1ばんせん です。"
          ],
          "kind": "recognize"
        },
        {
          "wordId": "vocab-ばんせん",
          "text": "",
          "prompt": "Ik ga naar spoor 1.",
          "answer": "1ばんせん に いきます",
          "choices": [
            "1ばんせん",
            "に",
            "いきます",
            "で"
          ],
          "kind": "build"
        }
      ],
      "lessonTest": {
        "text": "駅 で きっぷ を かいます。いきさき は くうこう です。でんしゃ は 3ばんせん です。ホテル は つぎ の えき の まえ です。",
        "questions": [
          {
            "prompt": "いきさき は？",
            "answer": "くうこう",
            "choices": [
              "くうこう",
              "ホテル",
              "みせ"
            ]
          },
          {
            "prompt": "ばんせん は？",
            "answer": "3",
            "choices": [
              "3",
              "2",
              "5"
            ]
          },
          {
            "prompt": "どこ で きっぷ を かいます か。",
            "answer": "駅",
            "choices": [
              "駅",
              "ホテル",
              "バス"
            ]
          },
          {
            "prompt": "ホテル は？",
            "answer": "つぎ の えき の まえ",
            "choices": [
              "つぎ の えき の まえ",
              "くうこう",
              "ここ"
            ]
          }
        ],
        "variants": [
          {
            "text": "駅 で きっぷ を かいます。いきさき は くうこう です。でんしゃ は 3ばんせん です。ホテル は つぎ の えき の まえ です。",
            "questions": [
              {
                "prompt": "いきさき は？",
                "answer": "くうこう",
                "choices": [
                  "くうこう",
                  "ホテル",
                  "みせ"
                ]
              },
              {
                "prompt": "ばんせん は？",
                "answer": "3",
                "choices": [
                  "3",
                  "2",
                  "5"
                ]
              },
              {
                "prompt": "どこ で きっぷ を かいます か。",
                "answer": "駅",
                "choices": [
                  "駅",
                  "ホテル",
                  "バス"
                ]
              },
              {
                "prompt": "ホテル は？",
                "answer": "つぎ の えき の まえ",
                "choices": [
                  "つぎ の えき の まえ",
                  "くうこう",
                  "ここ"
                ]
              }
            ]
          },
          {
            "text": "駅 で きっぷ を かいます。いきさき は ホテル です。でんしゃ は 2ばんせん です。くうこう は つぎ の えき の まえ です。",
            "questions": [
              {
                "prompt": "いきさき は？",
                "answer": "ホテル",
                "choices": [
                  "ホテル",
                  "くうこう",
                  "みせ"
                ]
              },
              {
                "prompt": "ばんせん は？",
                "answer": "2",
                "choices": [
                  "2",
                  "3",
                  "5"
                ]
              },
              {
                "prompt": "どこ で きっぷ を かいます か。",
                "answer": "駅",
                "choices": [
                  "駅",
                  "くうこう",
                  "バス"
                ]
              },
              {
                "prompt": "くうこう は？",
                "answer": "つぎ の えき の まえ",
                "choices": [
                  "つぎ の えき の まえ",
                  "ホテル",
                  "ここ"
                ]
              }
            ]
          }
        ]
      },
      "kanji": {
        "wordId": "vocab-えき",
        "firstTaughtLessonId": "l4-9",
        "form": "駅",
        "characters": [
          {
            "character": "駅",
            "meaning": "station",
            "reading": "えき"
          }
        ],
        "note": "Je kent えき al uit l4-9. Nu herken je dezelfde betekenis in 駅. De lezingen gelden voor dit woord; andere lezingen worden hier niet getoetst."
      }
    }
  },
  "l13-2": {
    "A": {
      "wordGroups": [
        [
          "vocab-かたみち",
          "vocab-おとな",
          "vocab-えん"
        ],
        [
          "vocab-おうふく",
          "vocab-けんばいき",
          "vocab-していせき"
        ]
      ],
      "context": [
        {
          "wordId": "vocab-かたみち",
          "text": "かたみち は 500えん です。",
          "prompt": "Wat kost een enkele reis?",
          "answer": "500 yen",
          "choices": [
            "500 yen",
            "300 yen",
            "800 yen"
          ],
          "kind": "understand"
        },
        {
          "wordId": "vocab-かたみち",
          "text": "",
          "prompt": "Dit is een kaartje voor een enkele reis.",
          "answer": "かたみち の きっぷ です。",
          "choices": [
            "かたみち の きっぷ です。",
            "おうふく の きっぷ です。",
            "していせき の きっぷ です。"
          ],
          "kind": "recognize"
        },
        {
          "wordId": "vocab-かたみち",
          "text": "",
          "prompt": "Ik kies een enkele reis.",
          "answer": "かたみち を えらびます",
          "choices": [
            "かたみち",
            "を",
            "えらびます",
            "は"
          ],
          "kind": "build"
        },
        {
          "wordId": "vocab-おとな",
          "text": "おとな は 500えん です。",
          "prompt": "Voor wie geldt de prijs van 500 yen?",
          "answer": "voor een volwassene",
          "choices": [
            "voor een volwassene",
            "voor een kind",
            "voor een gezin"
          ],
          "kind": "understand"
        },
        {
          "wordId": "vocab-おとな",
          "text": "",
          "prompt": "Dit is een kaartje voor een volwassene.",
          "answer": "おとな の きっぷ です。",
          "choices": [
            "おとな の きっぷ です。",
            "わたし の きっぷ です。",
            "ともだち の きっぷ です。"
          ],
          "kind": "recognize"
        },
        {
          "wordId": "vocab-おとな",
          "text": "",
          "prompt": "Volwassenen gaan deze kant op.",
          "answer": "おとな は こちら です",
          "choices": [
            "おとな",
            "は",
            "こちら",
            "です",
            "を"
          ],
          "kind": "build"
        },
        {
          "wordId": "vocab-えん",
          "text": "この きっぷ は 300えん です。",
          "prompt": "Wat betaal je voor dit kaartje?",
          "answer": "300 yen",
          "choices": [
            "300 yen",
            "500 yen",
            "800 yen"
          ],
          "kind": "understand"
        },
        {
          "wordId": "vocab-えん",
          "text": "",
          "prompt": "Een enkele reis kost 300 yen.",
          "answer": "かたみち は 300えん です。",
          "choices": [
            "かたみち は 300えん です。",
            "かたみち は 500えん です。",
            "おうふく は 300えん です。"
          ],
          "kind": "recognize"
        },
        {
          "wordId": "vocab-えん",
          "text": "",
          "prompt": "Dit kaartje kost 800 yen.",
          "answer": "この きっぷ は 800えん です",
          "choices": [
            "この",
            "きっぷ",
            "は",
            "800えん",
            "です",
            "を"
          ],
          "kind": "build"
        },
        {
          "wordId": "vocab-おうふく",
          "text": "わたし は おうふく の きっぷ を かいます。",
          "prompt": "Wat voor kaartje koop ik?",
          "answer": "een retour",
          "choices": [
            "een retour",
            "een enkele reis",
            "een kaartje met gereserveerde stoel"
          ],
          "kind": "understand"
        },
        {
          "wordId": "vocab-おうふく",
          "text": "",
          "prompt": "Een retour kost 1000 yen.",
          "answer": "おうふく は 1000えん です。",
          "choices": [
            "おうふく は 1000えん です。",
            "かたみち は 1000えん です。",
            "おうふく は 500えん です。"
          ],
          "kind": "recognize"
        },
        {
          "wordId": "vocab-おうふく",
          "text": "",
          "prompt": "Ik kies een retourreis.",
          "answer": "おうふく を えらびます",
          "choices": [
            "おうふく",
            "を",
            "えらびます",
            "は"
          ],
          "kind": "build"
        },
        {
          "wordId": "vocab-けんばいき",
          "text": "けんばいき は みぎ です。",
          "prompt": "Waar staat de kaartjesautomaat?",
          "answer": "rechts",
          "choices": [
            "rechts",
            "links",
            "buiten"
          ],
          "kind": "understand"
        },
        {
          "wordId": "vocab-けんばいき",
          "text": "",
          "prompt": "Ik koop een kaartje bij de kaartjesautomaat.",
          "answer": "けんばいき で きっぷ を かいます。",
          "choices": [
            "けんばいき で きっぷ を かいます。",
            "きっぷうりば で きっぷ を かいます。",
            "けんばいき で まちます。"
          ],
          "kind": "recognize"
        },
        {
          "wordId": "vocab-けんばいき",
          "text": "",
          "prompt": "De kaartjesautomaat is rechts.",
          "answer": "けんばいき は みぎ です",
          "choices": [
            "けんばいき",
            "は",
            "みぎ",
            "です",
            "を"
          ],
          "kind": "build"
        },
        {
          "wordId": "vocab-していせき",
          "text": "この きっぷ は していせき です。",
          "prompt": "Wat voor zitplaats hoort bij dit kaartje?",
          "answer": "een gereserveerde zitplaats",
          "choices": [
            "een gereserveerde zitplaats",
            "een zitplaats zonder reservering",
            "geen zitplaats"
          ],
          "kind": "understand"
        },
        {
          "wordId": "vocab-していせき",
          "text": "",
          "prompt": "Ik koop een kaartje voor een gereserveerde zitplaats.",
          "answer": "していせき の きっぷ を かいます。",
          "choices": [
            "していせき の きっぷ を かいます。",
            "かたみち の きっぷ を かいます。",
            "おうふく の きっぷ を かいます。"
          ],
          "kind": "recognize"
        },
        {
          "wordId": "vocab-していせき",
          "text": "",
          "prompt": "De gereserveerde zitplaatsen zijn deze kant op.",
          "answer": "していせき は こちら です",
          "choices": [
            "していせき",
            "は",
            "こちら",
            "です",
            "を"
          ],
          "kind": "build"
        }
      ],
      "lessonTest": {
        "text": "けんばいき は みぎ です。おとな の きっぷ を かいます。かたみち は 500えん、おうふく は 1000えん です。わたし は おうふく を えらびます。していせき です。",
        "questions": [
          {
            "prompt": "けんばいき は？",
            "answer": "みぎ",
            "choices": [
              "みぎ",
              "ひだり",
              "そと"
            ]
          },
          {
            "prompt": "かたみち は？",
            "answer": "500えん",
            "choices": [
              "500えん",
              "1000えん",
              "300えん"
            ]
          },
          {
            "prompt": "わたし の きっぷ は？",
            "answer": "おうふく",
            "choices": [
              "おうふく",
              "かたみち",
              "バス"
            ]
          },
          {
            "prompt": "Welk soort zitplaats hoort bij mijn kaartje?",
            "answer": "していせき",
            "choices": [
              "していせき",
              "ホーム",
              "きっぷ"
            ]
          }
        ],
        "variants": [
          {
            "text": "けんばいき は みぎ です。おとな の きっぷ を かいます。かたみち は 500えん、おうふく は 1000えん です。わたし は おうふく を えらびます。していせき です。",
            "questions": [
              {
                "prompt": "けんばいき は？",
                "answer": "みぎ",
                "choices": [
                  "みぎ",
                  "ひだり",
                  "そと"
                ]
              },
              {
                "prompt": "かたみち は？",
                "answer": "500えん",
                "choices": [
                  "500えん",
                  "1000えん",
                  "300えん"
                ]
              },
              {
                "prompt": "わたし の きっぷ は？",
                "answer": "おうふく",
                "choices": [
                  "おうふく",
                  "かたみち",
                  "バス"
                ]
              },
              {
                "prompt": "Welk soort zitplaats hoort bij mijn kaartje?",
                "answer": "していせき",
                "choices": [
                  "していせき",
                  "ホーム",
                  "きっぷ"
                ]
              }
            ]
          },
          {
            "text": "けんばいき は ひだり です。おとな の きっぷ を かいます。かたみち は 600えん、おうふく は 1200えん です。わたし は おうふく を えらびます。していせき です。",
            "questions": [
              {
                "prompt": "けんばいき は？",
                "answer": "ひだり",
                "choices": [
                  "ひだり",
                  "みぎ",
                  "そと"
                ]
              },
              {
                "prompt": "かたみち は？",
                "answer": "600えん",
                "choices": [
                  "600えん",
                  "1200えん",
                  "300えん"
                ]
              },
              {
                "prompt": "わたし の きっぷ は？",
                "answer": "おうふく",
                "choices": [
                  "おうふく",
                  "かたみち",
                  "バス"
                ]
              },
              {
                "prompt": "Welk soort zitplaats hoort bij mijn kaartje?",
                "answer": "していせき",
                "choices": [
                  "していせき",
                  "ホーム",
                  "きっぷ"
                ]
              }
            ]
          }
        ]
      }
    },
    "B": {
      "wordGroups": [
        [
          "vocab-きっぷうりば",
          "vocab-うんてんしゅ",
          "vocab-じゆうせき"
        ]
      ],
      "context": [
        {
          "wordId": "vocab-きっぷうりば",
          "text": "電車 の きっぷうりば は ひだり です。",
          "prompt": "Waar vind je het treinkaartjesloket?",
          "answer": "links",
          "choices": [
            "links",
            "rechts",
            "buiten"
          ],
          "kind": "understand"
        },
        {
          "wordId": "vocab-きっぷうりば",
          "text": "",
          "prompt": "Ik wacht bij het treinkaartjesloket.",
          "answer": "電車 の きっぷうりば で まちます。",
          "choices": [
            "電車 の きっぷうりば で まちます。",
            "電車 の ホーム で まちます。",
            "ホテル で まちます。"
          ],
          "kind": "recognize"
        },
        {
          "wordId": "vocab-きっぷうりば",
          "text": "",
          "prompt": "Hier is het kaartjesloket.",
          "answer": "ここ は きっぷうりば です",
          "choices": [
            "ここ",
            "は",
            "きっぷうりば",
            "です",
            "を"
          ],
          "kind": "build"
        },
        {
          "wordId": "vocab-うんてんしゅ",
          "text": "バス の うんてんしゅ に きっぷ を みせます。",
          "prompt": "Aan wie laat ik het kaartje zien?",
          "answer": "aan de buschauffeur",
          "choices": [
            "aan de buschauffeur",
            "aan een vriend",
            "aan de taxichauffeur"
          ],
          "kind": "understand"
        },
        {
          "wordId": "vocab-うんてんしゅ",
          "text": "",
          "prompt": "Ik laat het kaartje aan de chauffeur zien.",
          "answer": "うんてんしゅ に きっぷ を みせます。",
          "choices": [
            "うんてんしゅ に きっぷ を みせます。",
            "ともだち に きっぷ を みせます。",
            "うんてんしゅ に パスポート を みせます。"
          ],
          "kind": "recognize"
        },
        {
          "wordId": "vocab-うんてんしゅ",
          "text": "",
          "prompt": "Dit is een taxichauffeur.",
          "answer": "タクシー の うんてんしゅ です",
          "choices": [
            "タクシー",
            "の",
            "うんてんしゅ",
            "です",
            "は"
          ],
          "kind": "build"
        },
        {
          "wordId": "vocab-じゆうせき",
          "text": "この 電車 は じゆうせき です。",
          "prompt": "Wat voor zitplaatsen heeft deze trein?",
          "answer": "zitplaatsen zonder reservering",
          "choices": [
            "zitplaatsen zonder reservering",
            "alleen gereserveerde zitplaatsen",
            "geen zitplaatsen"
          ],
          "kind": "understand"
        },
        {
          "wordId": "vocab-じゆうせき",
          "text": "",
          "prompt": "Dit is een zitplaats zonder reservering.",
          "answer": "これ は じゆうせき です。",
          "choices": [
            "これ は じゆうせき です。",
            "これ は していせき です。",
            "これ は きっぷ です。"
          ],
          "kind": "recognize"
        },
        {
          "wordId": "vocab-じゆうせき",
          "text": "",
          "prompt": "Ik koop een kaartje voor een zitplaats zonder reservering.",
          "answer": "じゆうせき の きっぷ を かいます",
          "choices": [
            "じゆうせき",
            "の",
            "きっぷ",
            "を",
            "かいます",
            "は"
          ],
          "kind": "build"
        }
      ],
      "lessonTest": {
        "text": "電車 の きっぷうりば は ひだり です。わたし は じゆうせき の きっぷ を かいます。つぎ は バス です。バス の うんてんしゅ に きっぷ を みせます。",
        "questions": [
          {
            "prompt": "きっぷうりば は？",
            "answer": "ひだり",
            "choices": [
              "ひだり",
              "みぎ",
              "そと"
            ]
          },
          {
            "prompt": "Welk soort zitplaats heb ik gekozen?",
            "answer": "じゆうせき",
            "choices": [
              "じゆうせき",
              "していせき",
              "ホーム"
            ]
          },
          {
            "prompt": "つぎ は？",
            "answer": "バス",
            "choices": [
              "バス",
              "タクシー",
              "ひこうき"
            ]
          },
          {
            "prompt": "だれ に きっぷ を みせます か。",
            "answer": "うんてんしゅ",
            "choices": [
              "うんてんしゅ",
              "ともだち",
              "かぞく"
            ]
          }
        ],
        "variants": [
          {
            "text": "電車 の きっぷうりば は ひだり です。わたし は じゆうせき の きっぷ を かいます。つぎ は バス です。バス の うんてんしゅ に きっぷ を みせます。",
            "questions": [
              {
                "prompt": "きっぷうりば は？",
                "answer": "ひだり",
                "choices": [
                  "ひだり",
                  "みぎ",
                  "そと"
                ]
              },
              {
                "prompt": "Welk soort zitplaats heb ik gekozen?",
                "answer": "じゆうせき",
                "choices": [
                  "じゆうせき",
                  "していせき",
                  "ホーム"
                ]
              },
              {
                "prompt": "つぎ は？",
                "answer": "バス",
                "choices": [
                  "バス",
                  "タクシー",
                  "ひこうき"
                ]
              },
              {
                "prompt": "だれ に きっぷ を みせます か。",
                "answer": "うんてんしゅ",
                "choices": [
                  "うんてんしゅ",
                  "ともだち",
                  "かぞく"
                ]
              }
            ]
          },
          {
            "text": "電車 の きっぷうりば は みぎ です。わたし は じゆうせき の きっぷ を かいます。つぎ は タクシー です。タクシー の うんてんしゅ に きっぷ を みせます。",
            "questions": [
              {
                "prompt": "きっぷうりば は？",
                "answer": "みぎ",
                "choices": [
                  "みぎ",
                  "ひだり",
                  "そと"
                ]
              },
              {
                "prompt": "Welk soort zitplaats heb ik gekozen?",
                "answer": "じゆうせき",
                "choices": [
                  "じゆうせき",
                  "していせき",
                  "ホーム"
                ]
              },
              {
                "prompt": "つぎ は？",
                "answer": "タクシー",
                "choices": [
                  "タクシー",
                  "バス",
                  "ひこうき"
                ]
              },
              {
                "prompt": "だれ に きっぷ を みせます か。",
                "answer": "うんてんしゅ",
                "choices": [
                  "うんてんしゅ",
                  "ともだち",
                  "かぞく"
                ]
              }
            ]
          }
        ]
      },
      "kanji": {
        "wordId": "vocab-でんしゃ",
        "firstTaughtLessonId": "l10-4",
        "form": "電車",
        "characters": [
          {
            "character": "電",
            "meaning": "elektriciteit",
            "reading": "でん"
          },
          {
            "character": "車",
            "meaning": "voertuig",
            "reading": "しゃ"
          }
        ],
        "note": "Je kent でんしゃ al uit l10-4. Nu herken je dezelfde betekenis in 電車. De lezingen gelden voor dit woord; andere lezingen worden hier niet getoetst."
      }
    }
  },
  "l13-3": {
    "A": {
      "wordGroups": [
        [
          "vocab-まがります",
          "vocab-かいだん",
          "vocab-ちか"
        ],
        [
          "vocab-ちじょう",
          "vocab-ちかてつ",
          "vocab-つうろ"
        ]
      ],
      "context": [
        {
          "wordId": "vocab-まがります",
          "text": "ここ で みぎ に まがります。",
          "prompt": "Welke kant moet je hier op?",
          "answer": "rechts afslaan",
          "choices": [
            "rechts afslaan",
            "links afslaan",
            "rechtdoor gaan"
          ],
          "kind": "understand"
        },
        {
          "wordId": "vocab-まがります",
          "text": "",
          "prompt": "Ik sla links af.",
          "answer": "ひだり に まがります。",
          "choices": [
            "ひだり に まがります。",
            "みぎ に まがります。",
            "ここ で まちます。"
          ],
          "kind": "recognize"
        },
        {
          "wordId": "vocab-まがります",
          "text": "",
          "prompt": "Ik sla hier af.",
          "answer": "ここ で まがります",
          "choices": [
            "ここ",
            "で",
            "まがります",
            "に"
          ],
          "kind": "build"
        },
        {
          "wordId": "vocab-かいだん",
          "text": "かいだん は ひだり です。",
          "prompt": "Waar is de trap?",
          "answer": "links",
          "choices": [
            "links",
            "rechts",
            "buiten"
          ],
          "kind": "understand"
        },
        {
          "wordId": "vocab-かいだん",
          "text": "",
          "prompt": "De trap is rechts.",
          "answer": "かいだん は みぎ です。",
          "choices": [
            "かいだん は みぎ です。",
            "かいだん は ひだり です。",
            "つうろ は みぎ です。"
          ],
          "kind": "recognize"
        },
        {
          "wordId": "vocab-かいだん",
          "text": "",
          "prompt": "Ik wacht voor de trap.",
          "answer": "かいだん の まえ で まちます",
          "choices": [
            "かいだん",
            "の",
            "まえ",
            "で",
            "まちます",
            "に"
          ],
          "kind": "build"
        },
        {
          "wordId": "vocab-ちか",
          "text": "ちか に きっぷうりば が あります。",
          "prompt": "Waar is het kaartjesloket?",
          "answer": "ondergronds",
          "choices": [
            "ondergronds",
            "bovengronds",
            "voor het hotel"
          ],
          "kind": "understand"
        },
        {
          "wordId": "vocab-ちか",
          "text": "",
          "prompt": "Het perron is ondergronds.",
          "answer": "ホーム は ちか です。",
          "choices": [
            "ホーム は ちか です。",
            "ホーム は ちじょう です。",
            "バス のりば は ちか です。"
          ],
          "kind": "recognize"
        },
        {
          "wordId": "vocab-ちか",
          "text": "",
          "prompt": "Ondergronds is een kaartjesloket.",
          "answer": "ちか に きっぷうりば が あります",
          "choices": [
            "ちか",
            "に",
            "きっぷうりば",
            "が",
            "あります",
            "で"
          ],
          "kind": "build"
        },
        {
          "wordId": "vocab-ちじょう",
          "text": "バス のりば は ちじょう です。",
          "prompt": "Waar is de bushalte?",
          "answer": "bovengronds",
          "choices": [
            "bovengronds",
            "ondergronds",
            "op het perron"
          ],
          "kind": "understand"
        },
        {
          "wordId": "vocab-ちじょう",
          "text": "",
          "prompt": "Ik ga naar het bovengrondse deel.",
          "answer": "ちじょう に いきます。",
          "choices": [
            "ちじょう に いきます。",
            "ちか に いきます。",
            "ホテル に いきます。"
          ],
          "kind": "recognize"
        },
        {
          "wordId": "vocab-ちじょう",
          "text": "",
          "prompt": "Bovengronds is een taxistandplaats.",
          "answer": "ちじょう に タクシー のりば が あります",
          "choices": [
            "ちじょう",
            "に",
            "タクシー",
            "のりば",
            "が",
            "あります",
            "で"
          ],
          "kind": "build"
        },
        {
          "wordId": "vocab-ちかてつ",
          "text": "わたし は ちかてつ で いきます。",
          "prompt": "Hoe reis ik verder?",
          "answer": "met de metro",
          "choices": [
            "met de metro",
            "met de bus",
            "met de taxi"
          ],
          "kind": "understand"
        },
        {
          "wordId": "vocab-ちかてつ",
          "text": "",
          "prompt": "Ik neem de metro.",
          "answer": "ちかてつ に のります。",
          "choices": [
            "ちかてつ に のります。",
            "バス に のります。",
            "タクシー に のります。"
          ],
          "kind": "recognize"
        },
        {
          "wordId": "vocab-ちかてつ",
          "text": "",
          "prompt": "Het metrostation is hier.",
          "answer": "ちかてつ の えき は ここ です",
          "choices": [
            "ちかてつ",
            "の",
            "えき",
            "は",
            "ここ",
            "です",
            "を"
          ],
          "kind": "build"
        },
        {
          "wordId": "vocab-つうろ",
          "text": "つうろ は みぎ です。",
          "prompt": "Waar is de doorgang?",
          "answer": "rechts",
          "choices": [
            "rechts",
            "links",
            "buiten"
          ],
          "kind": "understand"
        },
        {
          "wordId": "vocab-つうろ",
          "text": "",
          "prompt": "De doorgang is deze kant op.",
          "answer": "つうろ は こちら です。",
          "choices": [
            "つうろ は こちら です。",
            "かいだん は こちら です。",
            "つうろ は みぎ です。"
          ],
          "kind": "recognize"
        },
        {
          "wordId": "vocab-つうろ",
          "text": "",
          "prompt": "Ik wacht voor de doorgang.",
          "answer": "つうろ の まえ で まちます",
          "choices": [
            "つうろ",
            "の",
            "まえ",
            "で",
            "まちます",
            "に"
          ],
          "kind": "build"
        }
      ],
      "lessonTest": {
        "text": "つうろ は こちら です。みぎ に まがります。かいだん は ひだり です。ちかてつ の ホーム は ちか です。バス のりば は ちじょう です。",
        "questions": [
          {
            "prompt": "どちら に まがります か。",
            "answer": "みぎ",
            "choices": [
              "みぎ",
              "ひだり",
              "うしろ"
            ]
          },
          {
            "prompt": "かいだん は？",
            "answer": "ひだり",
            "choices": [
              "ひだり",
              "みぎ",
              "ホテル"
            ]
          },
          {
            "prompt": "ちかてつ の ホーム は？",
            "answer": "ちか",
            "choices": [
              "ちか",
              "ちじょう",
              "ホテル"
            ]
          },
          {
            "prompt": "ちじょう に あります。",
            "answer": "バス のりば",
            "choices": [
              "バス のりば",
              "ちかてつ の ホーム",
              "きっぷうりば"
            ]
          }
        ],
        "variants": [
          {
            "text": "つうろ は こちら です。みぎ に まがります。かいだん は ひだり です。ちかてつ の ホーム は ちか です。バス のりば は ちじょう です。",
            "questions": [
              {
                "prompt": "どちら に まがります か。",
                "answer": "みぎ",
                "choices": [
                  "みぎ",
                  "ひだり",
                  "うしろ"
                ]
              },
              {
                "prompt": "かいだん は？",
                "answer": "ひだり",
                "choices": [
                  "ひだり",
                  "みぎ",
                  "ホテル"
                ]
              },
              {
                "prompt": "ちかてつ の ホーム は？",
                "answer": "ちか",
                "choices": [
                  "ちか",
                  "ちじょう",
                  "ホテル"
                ]
              },
              {
                "prompt": "ちじょう に あります。",
                "answer": "バス のりば",
                "choices": [
                  "バス のりば",
                  "ちかてつ の ホーム",
                  "きっぷうりば"
                ]
              }
            ]
          },
          {
            "text": "つうろ は こちら です。ひだり に まがります。かいだん は みぎ です。ちかてつ の ホーム は ちか です。バス のりば は ちじょう です。",
            "questions": [
              {
                "prompt": "どちら に まがります か。",
                "answer": "ひだり",
                "choices": [
                  "ひだり",
                  "みぎ",
                  "うしろ"
                ]
              },
              {
                "prompt": "かいだん は？",
                "answer": "みぎ",
                "choices": [
                  "みぎ",
                  "ひだり",
                  "ホテル"
                ]
              },
              {
                "prompt": "ちかてつ の ホーム は？",
                "answer": "ちか",
                "choices": [
                  "ちか",
                  "ちじょう",
                  "ホテル"
                ]
              },
              {
                "prompt": "ちじょう に あります。",
                "answer": "バス のりば",
                "choices": [
                  "バス のりば",
                  "ちかてつ の ホーム",
                  "きっぷうりば"
                ]
              }
            ]
          }
        ]
      }
    },
    "B": {
      "wordGroups": [
        [
          "vocab-おりば",
          "vocab-しゅうてん",
          "vocab-ホテルまえ"
        ]
      ],
      "context": [
        {
          "wordId": "vocab-おりば",
          "text": "バス の おりば は ホテル の 前 です。",
          "prompt": "Waar stap je uit de bus?",
          "answer": "voor het hotel",
          "choices": [
            "voor het hotel",
            "voor het station",
            "op de luchthaven"
          ],
          "kind": "understand"
        },
        {
          "wordId": "vocab-おりば",
          "text": "",
          "prompt": "De uitstapplek is links.",
          "answer": "おりば は ひだり です。",
          "choices": [
            "おりば は ひだり です。",
            "おりば は みぎ です。",
            "のりば は ひだり です。"
          ],
          "kind": "recognize"
        },
        {
          "wordId": "vocab-おりば",
          "text": "",
          "prompt": "De uitstapplek voor de taxi is hier.",
          "answer": "タクシー の おりば は ここ です",
          "choices": [
            "タクシー",
            "の",
            "おりば",
            "は",
            "ここ",
            "です",
            "を"
          ],
          "kind": "build"
        },
        {
          "wordId": "vocab-しゅうてん",
          "text": "バス の しゅうてん は くうこう です。",
          "prompt": "Wat is de eindhalte van de bus?",
          "answer": "de luchthaven",
          "choices": [
            "de luchthaven",
            "het hotel",
            "het station"
          ],
          "kind": "understand"
        },
        {
          "wordId": "vocab-しゅうてん",
          "text": "",
          "prompt": "De volgende halte is de eindhalte.",
          "answer": "つぎ は しゅうてん です。",
          "choices": [
            "つぎ は しゅうてん です。",
            "ここ は しゅうてん です。",
            "つぎ は ホテルまえ です。"
          ],
          "kind": "recognize"
        },
        {
          "wordId": "vocab-しゅうてん",
          "text": "",
          "prompt": "Ik stap uit bij de eindhalte.",
          "answer": "しゅうてん で おります",
          "choices": [
            "しゅうてん",
            "で",
            "おります",
            "に"
          ],
          "kind": "build"
        },
        {
          "wordId": "vocab-ホテルまえ",
          "text": "つぎ は ホテルまえ です。",
          "prompt": "Welke halte komt hierna?",
          "answer": "voor het hotel",
          "choices": [
            "voor het hotel",
            "de luchthaven",
            "het station"
          ],
          "kind": "understand"
        },
        {
          "wordId": "vocab-ホテルまえ",
          "text": "",
          "prompt": "Ik stap uit bij de halte voor het hotel.",
          "answer": "ホテルまえ で おります。",
          "choices": [
            "ホテルまえ で おります。",
            "ホテルまえ で のります。",
            "ホテルまえ で まちます。"
          ],
          "kind": "recognize"
        },
        {
          "wordId": "vocab-ホテルまえ",
          "text": "",
          "prompt": "Dit is de bushalte voor het hotel.",
          "answer": "ホテルまえ の バス のりば です",
          "choices": [
            "ホテルまえ",
            "の",
            "バス",
            "のりば",
            "です",
            "は"
          ],
          "kind": "build"
        }
      ],
      "lessonTest": {
        "text": "ホテル の 前 に バス の おりば が あります。つぎ は ホテルまえ です。ここ で おります。しゅうてん は くうこう です。",
        "questions": [
          {
            "prompt": "つぎ は？",
            "answer": "ホテルまえ",
            "choices": [
              "ホテルまえ",
              "くうこう",
              "えき"
            ]
          },
          {
            "prompt": "しゅうてん は？",
            "answer": "くうこう",
            "choices": [
              "くうこう",
              "ホテルまえ",
              "みせ"
            ]
          },
          {
            "prompt": "おりば は？",
            "answer": "ホテル の 前",
            "choices": [
              "ホテル の 前",
              "えき の なか",
              "ちか"
            ]
          },
          {
            "prompt": "ここ で なに を します か。",
            "answer": "おります",
            "choices": [
              "おります",
              "のります",
              "かいます"
            ]
          }
        ],
        "variants": [
          {
            "text": "ホテル の 前 に バス の おりば が あります。つぎ は ホテルまえ です。ここ で おります。しゅうてん は くうこう です。",
            "questions": [
              {
                "prompt": "つぎ は？",
                "answer": "ホテルまえ",
                "choices": [
                  "ホテルまえ",
                  "くうこう",
                  "えき"
                ]
              },
              {
                "prompt": "しゅうてん は？",
                "answer": "くうこう",
                "choices": [
                  "くうこう",
                  "ホテルまえ",
                  "みせ"
                ]
              },
              {
                "prompt": "おりば は？",
                "answer": "ホテル の 前",
                "choices": [
                  "ホテル の 前",
                  "えき の なか",
                  "ちか"
                ]
              },
              {
                "prompt": "ここ で なに を します か。",
                "answer": "おります",
                "choices": [
                  "おります",
                  "のります",
                  "かいます"
                ]
              }
            ]
          },
          {
            "text": "ホテル の 前 に バス の おりば が あります。つぎ は ホテルまえ です。ここ で おります。しゅうてん は えき です。",
            "questions": [
              {
                "prompt": "つぎ は？",
                "answer": "ホテルまえ",
                "choices": [
                  "ホテルまえ",
                  "えき",
                  "くうこう"
                ]
              },
              {
                "prompt": "しゅうてん は？",
                "answer": "えき",
                "choices": [
                  "えき",
                  "ホテルまえ",
                  "みせ"
                ]
              },
              {
                "prompt": "おりば は？",
                "answer": "ホテル の 前",
                "choices": [
                  "ホテル の 前",
                  "くうこう の なか",
                  "ちか"
                ]
              },
              {
                "prompt": "ここ で なに を します か。",
                "answer": "おります",
                "choices": [
                  "おります",
                  "のります",
                  "かいます"
                ]
              }
            ]
          }
        ]
      },
      "kanji": {
        "wordId": "vocab-まえ",
        "firstTaughtLessonId": "l9-3",
        "form": "前",
        "characters": [
          {
            "character": "前",
            "meaning": "voor",
            "reading": "まえ",
            "source": "https://www.kanjipedia.jp/kanji/0004135400/"
          }
        ],
        "note": "Je kent まえ al uit l9-3. Nu herken je dezelfde betekenis in 前. De lezingen gelden voor dit woord; andere lezingen worden hier niet getoetst."
      }
    }
  },
  "l13-4": {
    "A": {
      "wordGroups": [
        [
          "vocab-でます",
          "vocab-はやい",
          "vocab-おそい"
        ],
        [
          "vocab-じかん",
          "vocab-きゅうこう",
          "vocab-うんきゅう"
        ]
      ],
      "context": [
        {
          "wordId": "vocab-でます",
          "text": "でんしゃ は 10じ に でます。",
          "prompt": "Hoe laat vertrekt de trein?",
          "answer": "om 10 uur",
          "choices": [
            "om 10 uur",
            "om 9 uur",
            "om 8 uur"
          ],
          "kind": "understand"
        },
        {
          "wordId": "vocab-でます",
          "text": "",
          "prompt": "De bus vertrekt om negen uur.",
          "answer": "バス は 9じ に でます。",
          "choices": [
            "バス は 9じ に でます。",
            "バス は 10じ に でます。",
            "でんしゃ は 9じ に でます。"
          ],
          "kind": "recognize"
        },
        {
          "wordId": "vocab-でます",
          "text": "",
          "prompt": "De taxi vertrekt in de middag.",
          "answer": "タクシー は ごご に でます",
          "choices": [
            "タクシー",
            "は",
            "ごご",
            "に",
            "でます",
            "で"
          ],
          "kind": "build"
        },
        {
          "wordId": "vocab-はやい",
          "text": "はやい しゅっぱつ は 7じ です。",
          "prompt": "Hoe laat is het vroege vertrek?",
          "answer": "om 7 uur",
          "choices": [
            "om 7 uur",
            "om 9 uur",
            "om 10 uur"
          ],
          "kind": "understand"
        },
        {
          "wordId": "vocab-はやい",
          "text": "",
          "prompt": "Het vertrek van deze bus is vroeg.",
          "answer": "この バス の しゅっぱつ は はやい です。",
          "choices": [
            "この バス の しゅっぱつ は はやい です。",
            "この バス の しゅっぱつ は おそい です。",
            "この でんしゃ の しゅっぱつ は はやい です。"
          ],
          "kind": "recognize"
        },
        {
          "wordId": "vocab-はやい",
          "text": "",
          "prompt": "Deze trein vertrekt vroeg.",
          "answer": "この でんしゃ の しゅっぱつ は はやい です",
          "choices": [
            "この",
            "でんしゃ",
            "の",
            "しゅっぱつ",
            "は",
            "はやい",
            "です",
            "を"
          ],
          "kind": "build"
        },
        {
          "wordId": "vocab-おそい",
          "text": "おそい しゅっぱつ は 10じ です。",
          "prompt": "Hoe laat is het late vertrek?",
          "answer": "om 10 uur",
          "choices": [
            "om 10 uur",
            "om 7 uur",
            "om 8 uur"
          ],
          "kind": "understand"
        },
        {
          "wordId": "vocab-おそい",
          "text": "",
          "prompt": "Het vertrek van deze trein is laat.",
          "answer": "この でんしゃ の しゅっぱつ は おそい です。",
          "choices": [
            "この でんしゃ の しゅっぱつ は おそい です。",
            "この でんしゃ の しゅっぱつ は はやい です。",
            "この バス の しゅっぱつ は おそい です。"
          ],
          "kind": "recognize"
        },
        {
          "wordId": "vocab-おそい",
          "text": "",
          "prompt": "Deze trein vertrekt laat.",
          "answer": "この でんしゃ の しゅっぱつ は おそい です",
          "choices": [
            "この",
            "でんしゃ",
            "の",
            "しゅっぱつ",
            "は",
            "おそい",
            "です",
            "を"
          ],
          "kind": "build"
        },
        {
          "wordId": "vocab-じかん",
          "text": "バス の じかん は 9じ です。",
          "prompt": "Voor hoe laat staat de bus gepland?",
          "answer": "9 uur",
          "choices": [
            "9 uur",
            "7 uur",
            "10 uur"
          ],
          "kind": "understand"
        },
        {
          "wordId": "vocab-じかん",
          "text": "",
          "prompt": "Ik bekijk de tijd van de trein.",
          "answer": "でんしゃ の じかん を みます。",
          "choices": [
            "でんしゃ の じかん を みます。",
            "バス の じかん を みます。",
            "でんしゃ の きっぷ を みます。"
          ],
          "kind": "recognize"
        },
        {
          "wordId": "vocab-じかん",
          "text": "",
          "prompt": "Ik controleer de tijd van de bus.",
          "answer": "バス の じかん を かくにん します",
          "choices": [
            "バス",
            "の",
            "じかん",
            "を",
            "かくにん",
            "します",
            "は"
          ],
          "kind": "build"
        },
        {
          "wordId": "vocab-きゅうこう",
          "text": "わたし は きゅうこう に のります。",
          "prompt": "Welke trein neem ik?",
          "answer": "de sneltrein",
          "choices": [
            "de sneltrein",
            "de stoptrein",
            "de limited express"
          ],
          "kind": "understand"
        },
        {
          "wordId": "vocab-きゅうこう",
          "text": "",
          "prompt": "De sneltrein is deze kant op.",
          "answer": "きゅうこう は こちら です。",
          "choices": [
            "きゅうこう は こちら です。",
            "ふつう は こちら です。",
            "とっきゅう は こちら です。"
          ],
          "kind": "recognize"
        },
        {
          "wordId": "vocab-きゅうこう",
          "text": "",
          "prompt": "De sneltrein is deze kant op.",
          "answer": "きゅうこう は こちら です",
          "choices": [
            "きゅうこう",
            "は",
            "こちら",
            "です",
            "を"
          ],
          "kind": "build"
        },
        {
          "wordId": "vocab-うんきゅう",
          "text": "9じ の バス は うんきゅう です。",
          "prompt": "Welke bus rijdt niet?",
          "answer": "de bus van 9 uur",
          "choices": [
            "de bus van 9 uur",
            "de bus van 7 uur",
            "de bus van 10 uur"
          ],
          "kind": "understand"
        },
        {
          "wordId": "vocab-うんきゅう",
          "text": "",
          "prompt": "Deze trein rijdt niet.",
          "answer": "この でんしゃ は うんきゅう です。",
          "choices": [
            "この でんしゃ は うんきゅう です。",
            "この バス は うんきゅう です。",
            "この でんしゃ は きゅうこう です。"
          ],
          "kind": "recognize"
        },
        {
          "wordId": "vocab-うんきゅう",
          "text": "",
          "prompt": "Vandaag rijdt de dienst niet.",
          "answer": "きょう は うんきゅう です",
          "choices": [
            "きょう",
            "は",
            "うんきゅう",
            "です",
            "を"
          ],
          "kind": "build"
        }
      ],
      "lessonTest": {
        "text": "じこくひょう で しゅっぱつ の じかん を みます。はやい しゅっぱつ は 7じ です。おそい しゅっぱつ は 10じ です。9じ の バス は うんきゅう です。わたし は 10じ の きゅうこう に のります。この でんしゃ は 10じ に でます。",
        "questions": [
          {
            "prompt": "はやい しゅっぱつ は？",
            "answer": "7じ",
            "choices": [
              "7じ",
              "9じ",
              "10じ"
            ]
          },
          {
            "prompt": "うんきゅう は？",
            "answer": "9じ の バス",
            "choices": [
              "9じ の バス",
              "7じ の バス",
              "10じ の バス"
            ]
          },
          {
            "prompt": "わたし の でんしゃ は なんじ に でます か。",
            "answer": "10じ",
            "choices": [
              "10じ",
              "7じ",
              "9じ"
            ]
          },
          {
            "prompt": "わたし の でんしゃ は？",
            "answer": "きゅうこう",
            "choices": [
              "きゅうこう",
              "ふつう",
              "とっきゅう"
            ]
          }
        ],
        "variants": [
          {
            "text": "じこくひょう で しゅっぱつ の じかん を みます。はやい しゅっぱつ は 7じ です。おそい しゅっぱつ は 10じ です。9じ の バス は うんきゅう です。わたし は 10じ の きゅうこう に のります。この でんしゃ は 10じ に でます。",
            "questions": [
              {
                "prompt": "はやい しゅっぱつ は？",
                "answer": "7じ",
                "choices": [
                  "7じ",
                  "9じ",
                  "10じ"
                ]
              },
              {
                "prompt": "うんきゅう は？",
                "answer": "9じ の バス",
                "choices": [
                  "9じ の バス",
                  "7じ の バス",
                  "10じ の バス"
                ]
              },
              {
                "prompt": "わたし の でんしゃ は なんじ に でます か。",
                "answer": "10じ",
                "choices": [
                  "10じ",
                  "7じ",
                  "9じ"
                ]
              },
              {
                "prompt": "わたし の でんしゃ は？",
                "answer": "きゅうこう",
                "choices": [
                  "きゅうこう",
                  "ふつう",
                  "とっきゅう"
                ]
              }
            ]
          },
          {
            "text": "じこくひょう で しゅっぱつ の じかん を みます。はやい しゅっぱつ は 8じ です。おそい しゅっぱつ は 12じ です。11じ の バス は うんきゅう です。わたし は 12じ の きゅうこう に のります。この でんしゃ は 12じ に でます。",
            "questions": [
              {
                "prompt": "はやい しゅっぱつ は？",
                "answer": "8じ",
                "choices": [
                  "8じ",
                  "11じ",
                  "12じ"
                ]
              },
              {
                "prompt": "うんきゅう は？",
                "answer": "11じ の バス",
                "choices": [
                  "11じ の バス",
                  "8じ の バス",
                  "12じ の バス"
                ]
              },
              {
                "prompt": "わたし の でんしゃ は なんじ に でます か。",
                "answer": "12じ",
                "choices": [
                  "12じ",
                  "8じ",
                  "11じ"
                ]
              },
              {
                "prompt": "わたし の でんしゃ は？",
                "answer": "きゅうこう",
                "choices": [
                  "きゅうこう",
                  "ふつう",
                  "とっきゅう"
                ]
              }
            ]
          }
        ]
      }
    },
    "B": {
      "wordGroups": [
        [
          "vocab-おくれ",
          "vocab-でんこうけいじばん",
          "vocab-しはつ"
        ]
      ],
      "context": [
        {
          "wordId": "vocab-おくれ",
          "text": "くうこう に 行きます。おくれ は 5ふん です。",
          "prompt": "Hoeveel vertraging is er op deze reis?",
          "answer": "5 minuten",
          "choices": [
            "5 minuten",
            "2 minuten",
            "10 minuten"
          ],
          "kind": "understand"
        },
        {
          "wordId": "vocab-おくれ",
          "text": "",
          "prompt": "Deze bus heeft vertraging.",
          "answer": "この バス は おくれ が あります。",
          "choices": [
            "この バス は おくれ が あります。",
            "この バス は うんきゅう です。",
            "この でんしゃ は おくれ が あります。"
          ],
          "kind": "recognize"
        },
        {
          "wordId": "vocab-おくれ",
          "text": "",
          "prompt": "Vandaag is er vertraging.",
          "answer": "きょう は おくれ が あります",
          "choices": [
            "きょう",
            "は",
            "おくれ",
            "が",
            "あります",
            "を"
          ],
          "kind": "build"
        },
        {
          "wordId": "vocab-でんこうけいじばん",
          "text": "でんこうけいじばん は 右 に あります。",
          "prompt": "Waar staat het elektronische informatiebord?",
          "answer": "rechts",
          "choices": [
            "rechts",
            "links",
            "buiten"
          ],
          "kind": "understand"
        },
        {
          "wordId": "vocab-でんこうけいじばん",
          "text": "",
          "prompt": "Ik bekijk het elektronische informatiebord.",
          "answer": "でんこうけいじばん を みます。",
          "choices": [
            "でんこうけいじばん を みます。",
            "じこくひょう を みます。",
            "きっぷ を みます。"
          ],
          "kind": "recognize"
        },
        {
          "wordId": "vocab-でんこうけいじばん",
          "text": "",
          "prompt": "Op het perron is een elektronisch informatiebord.",
          "answer": "ホーム に でんこうけいじばん が あります",
          "choices": [
            "ホーム",
            "に",
            "でんこうけいじばん",
            "が",
            "あります",
            "で"
          ],
          "kind": "build"
        },
        {
          "wordId": "vocab-しはつ",
          "text": "しはつ は 5じ です。",
          "prompt": "Hoe laat gaat de eerste dienst van de dag?",
          "answer": "om 5 uur",
          "choices": [
            "om 5 uur",
            "om 6 uur",
            "om 7 uur"
          ],
          "kind": "understand"
        },
        {
          "wordId": "vocab-しはつ",
          "text": "",
          "prompt": "Ik ga met de eerste trein van de dag.",
          "answer": "しはつ の でんしゃ で 行きます。",
          "choices": [
            "しはつ の でんしゃ で 行きます。",
            "つぎ の でんしゃ で 行きます。",
            "しはつ の バス で 行きます。"
          ],
          "kind": "recognize"
        },
        {
          "wordId": "vocab-しはつ",
          "text": "",
          "prompt": "Ik neem de eerste trein van de dag.",
          "answer": "しはつ の でんしゃ に のります",
          "choices": [
            "しはつ",
            "の",
            "でんしゃ",
            "に",
            "のります",
            "で"
          ],
          "kind": "build"
        }
      ],
      "lessonTest": {
        "text": "くうこう に 行きます。でんこうけいじばん は 右 に あります。でんこうけいじばん を みます。しはつ は 5じ です。つぎ の でんしゃ は 6じ です。おくれ は 5ふん です。ホーム は 2ばん です。",
        "questions": [
          {
            "prompt": "しはつ は？",
            "answer": "5じ",
            "choices": [
              "5じ",
              "6じ",
              "7じ"
            ]
          },
          {
            "prompt": "つぎ の でんしゃ は？",
            "answer": "6じ",
            "choices": [
              "6じ",
              "5じ",
              "8じ"
            ]
          },
          {
            "prompt": "おくれ は？",
            "answer": "5ふん",
            "choices": [
              "5ふん",
              "2ふん",
              "0ふん"
            ]
          },
          {
            "prompt": "ホーム は？",
            "answer": "2ばん",
            "choices": [
              "2ばん",
              "3ばん",
              "1ばん"
            ]
          }
        ],
        "variants": [
          {
            "text": "くうこう に 行きます。でんこうけいじばん は 右 に あります。でんこうけいじばん を みます。しはつ は 5じ です。つぎ の でんしゃ は 6じ です。おくれ は 5ふん です。ホーム は 2ばん です。",
            "questions": [
              {
                "prompt": "しはつ は？",
                "answer": "5じ",
                "choices": [
                  "5じ",
                  "6じ",
                  "7じ"
                ]
              },
              {
                "prompt": "つぎ の でんしゃ は？",
                "answer": "6じ",
                "choices": [
                  "6じ",
                  "5じ",
                  "8じ"
                ]
              },
              {
                "prompt": "おくれ は？",
                "answer": "5ふん",
                "choices": [
                  "5ふん",
                  "2ふん",
                  "0ふん"
                ]
              },
              {
                "prompt": "ホーム は？",
                "answer": "2ばん",
                "choices": [
                  "2ばん",
                  "3ばん",
                  "1ばん"
                ]
              }
            ]
          },
          {
            "text": "くうこう に 行きます。でんこうけいじばん は 右 に あります。でんこうけいじばん を みます。しはつ は 4じ です。つぎ の でんしゃ は 6じ です。おくれ は 10ふん です。ホーム は 3ばん です。",
            "questions": [
              {
                "prompt": "しはつ は？",
                "answer": "4じ",
                "choices": [
                  "4じ",
                  "6じ",
                  "7じ"
                ]
              },
              {
                "prompt": "つぎ の でんしゃ は？",
                "answer": "6じ",
                "choices": [
                  "6じ",
                  "4じ",
                  "8じ"
                ]
              },
              {
                "prompt": "おくれ は？",
                "answer": "10ふん",
                "choices": [
                  "10ふん",
                  "2ふん",
                  "0ふん"
                ]
              },
              {
                "prompt": "ホーム は？",
                "answer": "3ばん",
                "choices": [
                  "3ばん",
                  "2ばん",
                  "1ばん"
                ]
              }
            ]
          }
        ]
      },
      "kanji": {
        "wordId": "vocab-みぎ",
        "firstTaughtLessonId": "l9-2",
        "form": "右",
        "characters": [
          {
            "character": "右",
            "meaning": "rechts",
            "reading": "みぎ",
            "source": "https://www.kanjipedia.jp/kanji/0000308000"
          }
        ],
        "note": "Je kent みぎ (rechts) al uit les l9-2. 右 is hetzelfde richtingswoord in kanji. Kijk op het station: het bord staat rechts. Andere lezingen worden hier niet getoetst."
      }
    }
  }
};
  const vocabulary = [
  {
    "id": "vocab-のりもの",
    "japanese": "のりもの",
    "reading": "のりもの",
    "romaji": "norimono",
    "meaning": "vervoermiddel",
    "meanings": [
      "vervoermiddel"
    ],
    "lessonMeaning": "vervoermiddel",
    "partOfSpeech": "noun",
    "introducedAt": "13-1-A",
    "availableFrom": "13-1-A",
    "lessonId": "l13-1",
    "themes": [
      "travel",
      "transport"
    ],
    "coreOrContext": "core",
    "kanjiForm": null,
    "audioId": null,
    "notes": "Algemene naam voor een vervoermiddel; in deze scène bus, trein of taxi.",
    "dictionaryUsage": {
      "note": "Een voertuig of vervoermiddel waarmee je reist."
    },
    "source": "https://www.irodori.jpf.go.jp/"
  },
  {
    "id": "vocab-ホーム",
    "japanese": "ホーム",
    "reading": "ホーム",
    "romaji": "hōmu",
    "meaning": "perron",
    "meanings": [
      "perron"
    ],
    "lessonMeaning": "perron",
    "partOfSpeech": "noun",
    "introducedAt": "13-1-A",
    "availableFrom": "13-1-A",
    "lessonId": "l13-1",
    "themes": [
      "travel",
      "transport"
    ],
    "coreOrContext": "core",
    "kanjiForm": null,
    "audioId": null,
    "notes": "Thematisch vervoer; voorbeelden beperken zich tot de bedoelde vervoersbetekenis.",
    "dictionaryUsage": {
      "note": "perron",
      "examples": []
    },
    "source": "https://www.jreast.co.jp/e/downloads/pdf/jr-east_guide_e.pdf"
  },
  {
    "id": "vocab-ふつう",
    "japanese": "ふつう",
    "reading": "ふつう",
    "romaji": "futsū",
    "meaning": "stoptrein",
    "meanings": [
      "stoptrein"
    ],
    "lessonMeaning": "stoptrein",
    "partOfSpeech": "noun",
    "introducedAt": "13-1-A",
    "availableFrom": "13-1-A",
    "lessonId": "l13-1",
    "themes": [
      "travel",
      "transport"
    ],
    "coreOrContext": "core",
    "kanjiForm": null,
    "audioId": null,
    "notes": "Thematisch vervoer; voorbeelden beperken zich tot de bedoelde vervoersbetekenis.",
    "dictionaryUsage": {
      "note": "Op een treinbord: de gewone trein of stoptrein. Niet de algemene betekenis gewoon/normaal. Het precieze stoppatroon hangt af van de vervoerder.",
      "examples": []
    },
    "source": "https://www.jreast.co.jp/e/downloads/pdf/jr-east_guide_e.pdf"
  },
  {
    "id": "vocab-きゅうこう",
    "japanese": "きゅうこう",
    "reading": "きゅうこう",
    "romaji": "kyūkō",
    "meaning": "sneltrein",
    "meanings": [
      "sneltrein"
    ],
    "lessonMeaning": "sneltrein",
    "partOfSpeech": "noun",
    "introducedAt": "13-4-A",
    "availableFrom": "13-4-A",
    "lessonId": "l13-4",
    "themes": [
      "travel",
      "transport"
    ],
    "coreOrContext": "core",
    "kanjiForm": null,
    "audioId": null,
    "notes": "Thematisch vervoer; voorbeelden beperken zich tot de bedoelde vervoersbetekenis.",
    "dictionaryUsage": {
      "note": "Treincategorie 急行: sneltrein. Welke haltes deze overslaat, hangt af van de vervoerder.",
      "examples": []
    },
    "source": "https://www.jreast.co.jp/e/downloads/pdf/jr-east_guide_e.pdf"
  },
  {
    "id": "vocab-とっきゅう",
    "japanese": "とっきゅう",
    "reading": "とっきゅう",
    "romaji": "tokkyū",
    "meaning": "limited express",
    "meanings": [
      "limited express"
    ],
    "lessonMeaning": "limited express",
    "partOfSpeech": "noun",
    "introducedAt": "13-1-A",
    "availableFrom": "13-1-A",
    "lessonId": "l13-1",
    "themes": [
      "travel",
      "transport"
    ],
    "coreOrContext": "core",
    "kanjiForm": null,
    "audioId": null,
    "notes": "Thematisch vervoer; voorbeelden beperken zich tot de bedoelde vervoersbetekenis.",
    "dictionaryUsage": {
      "note": "Treincategorie 特急: limited express. Geen algemene garantie over reistijd of toeslag; volg de plaatselijke ticketinformatie.",
      "examples": []
    },
    "source": "https://www.jreast.co.jp/e/downloads/pdf/jr-east_guide_e.pdf"
  },
  {
    "id": "vocab-おうふく",
    "japanese": "おうふく",
    "reading": "おうふく",
    "romaji": "ōfuku",
    "meaning": "retourreis",
    "meanings": [
      "retourreis"
    ],
    "lessonMeaning": "retourreis",
    "partOfSpeech": "noun",
    "introducedAt": "13-2-A",
    "availableFrom": "13-2-A",
    "lessonId": "l13-2",
    "themes": [
      "travel",
      "transport"
    ],
    "coreOrContext": "core",
    "kanjiForm": null,
    "audioId": null,
    "notes": "Thematisch vervoer; voorbeelden beperken zich tot de bedoelde vervoersbetekenis.",
    "dictionaryUsage": {
      "note": "retourreis",
      "examples": []
    },
    "source": "https://www.jreast.co.jp/e/downloads/pdf/jr-east_guide_e.pdf"
  },
  {
    "id": "vocab-けんばいき",
    "japanese": "けんばいき",
    "reading": "けんばいき",
    "romaji": "kenbaiki",
    "meaning": "kaartjesautomaat",
    "meanings": [
      "kaartjesautomaat"
    ],
    "lessonMeaning": "kaartjesautomaat",
    "partOfSpeech": "noun",
    "introducedAt": "13-2-A",
    "availableFrom": "13-2-A",
    "lessonId": "l13-2",
    "themes": [
      "travel",
      "transport"
    ],
    "coreOrContext": "core",
    "kanjiForm": null,
    "audioId": null,
    "notes": "Thematisch vervoer; voorbeelden beperken zich tot de bedoelde vervoersbetekenis.",
    "dictionaryUsage": {
      "note": "kaartjesautomaat",
      "examples": []
    },
    "source": "https://www.jreast.co.jp/e/downloads/pdf/jr-east_guide_e.pdf"
  },
  {
    "id": "vocab-していせき",
    "japanese": "していせき",
    "reading": "していせき",
    "romaji": "shiteiseki",
    "meaning": "gereserveerde zitplaats",
    "meanings": [
      "gereserveerde zitplaats"
    ],
    "lessonMeaning": "gereserveerde zitplaats",
    "partOfSpeech": "noun",
    "introducedAt": "13-2-A",
    "availableFrom": "13-2-A",
    "lessonId": "l13-2",
    "themes": [
      "travel",
      "transport"
    ],
    "coreOrContext": "core",
    "kanjiForm": null,
    "audioId": null,
    "notes": "Thematisch vervoer; voorbeelden beperken zich tot de bedoelde vervoersbetekenis.",
    "dictionaryUsage": {
      "note": "gereserveerde zitplaats",
      "examples": []
    },
    "source": "https://www.jreast.co.jp/e/downloads/pdf/jr-east_guide_e.pdf"
  },
  {
    "id": "vocab-じゆうせき",
    "japanese": "じゆうせき",
    "reading": "じゆうせき",
    "romaji": "jiyūseki",
    "meaning": "zitplaats zonder reservering",
    "meanings": [
      "zitplaats zonder reservering"
    ],
    "lessonMeaning": "zitplaats zonder reservering",
    "partOfSpeech": "noun",
    "introducedAt": "13-2-B",
    "availableFrom": "13-2-B",
    "lessonId": "l13-2",
    "themes": [
      "travel",
      "transport"
    ],
    "coreOrContext": "core",
    "kanjiForm": null,
    "audioId": null,
    "notes": "Thematisch vervoer; voorbeelden beperken zich tot de bedoelde vervoersbetekenis.",
    "dictionaryUsage": {
      "note": "zitplaats zonder reservering",
      "examples": []
    },
    "source": "https://www.jreast.co.jp/e/downloads/pdf/jr-east_guide_e.pdf"
  },
  {
    "id": "vocab-つうろ",
    "japanese": "つうろ",
    "reading": "つうろ",
    "romaji": "tsūro",
    "meaning": "doorgang",
    "meanings": [
      "doorgang"
    ],
    "lessonMeaning": "doorgang",
    "partOfSpeech": "noun",
    "introducedAt": "13-3-A",
    "availableFrom": "13-3-A",
    "lessonId": "l13-3",
    "themes": [
      "travel",
      "transport"
    ],
    "coreOrContext": "core",
    "kanjiForm": null,
    "audioId": null,
    "notes": "Thematisch vervoer; voorbeelden beperken zich tot de bedoelde vervoersbetekenis.",
    "dictionaryUsage": {
      "note": "doorgang",
      "examples": []
    },
    "source": "https://www.jreast.co.jp/e/downloads/pdf/jr-east_guide_e.pdf"
  },
  {
    "id": "vocab-じこくひょう",
    "japanese": "じこくひょう",
    "reading": "じこくひょう",
    "romaji": "jikokuhyō",
    "meaning": "dienstregeling",
    "meanings": [
      "dienstregeling"
    ],
    "lessonMeaning": "dienstregeling",
    "partOfSpeech": "noun",
    "introducedAt": "13-1-A",
    "availableFrom": "13-1-A",
    "lessonId": "l13-1",
    "themes": [
      "travel",
      "transport"
    ],
    "coreOrContext": "core",
    "kanjiForm": null,
    "audioId": null,
    "notes": "Thematisch vervoer; voorbeelden beperken zich tot de bedoelde vervoersbetekenis.",
    "dictionaryUsage": {
      "note": "dienstregeling",
      "examples": []
    },
    "source": "https://www.jreast.co.jp/e/downloads/pdf/jr-east_guide_e.pdf"
  },
  {
    "id": "vocab-うんきゅう",
    "japanese": "うんきゅう",
    "reading": "うんきゅう",
    "romaji": "unkyū",
    "meaning": "uitgevallen dienst",
    "meanings": [
      "uitgevallen dienst"
    ],
    "lessonMeaning": "uitgevallen dienst",
    "partOfSpeech": "noun",
    "introducedAt": "13-4-A",
    "availableFrom": "13-4-A",
    "lessonId": "l13-4",
    "themes": [
      "travel",
      "transport"
    ],
    "coreOrContext": "core",
    "kanjiForm": null,
    "audioId": null,
    "notes": "Thematisch vervoer; voorbeelden beperken zich tot de bedoelde vervoersbetekenis.",
    "dictionaryUsage": {
      "note": "uitgevallen dienst",
      "examples": []
    },
    "source": "https://www.jreast.co.jp/e/downloads/pdf/jr-east_guide_e.pdf"
  },
  {
    "id": "vocab-でんこうけいじばん",
    "japanese": "でんこうけいじばん",
    "reading": "でんこうけいじばん",
    "romaji": "denkō keijiban",
    "meaning": "elektronisch informatiebord",
    "meanings": [
      "elektronisch informatiebord"
    ],
    "lessonMeaning": "elektronisch informatiebord",
    "partOfSpeech": "noun",
    "introducedAt": "13-4-B",
    "availableFrom": "13-4-B",
    "lessonId": "l13-4",
    "themes": [
      "travel",
      "transport"
    ],
    "coreOrContext": "core",
    "kanjiForm": null,
    "audioId": null,
    "notes": "Thematisch vervoer; voorbeelden beperken zich tot de bedoelde vervoersbetekenis.",
    "dictionaryUsage": {
      "note": "elektronisch informatiebord",
      "examples": []
    },
    "source": "https://www.jreast.co.jp/e/downloads/pdf/jr-east_guide_e.pdf"
  },
  {
    "id": "vocab-しはつ",
    "japanese": "しはつ",
    "reading": "しはつ",
    "romaji": "shihatsu",
    "meaning": "eerste dienst van de dag",
    "meanings": [
      "eerste dienst van de dag"
    ],
    "lessonMeaning": "eerste dienst van de dag",
    "partOfSpeech": "noun",
    "introducedAt": "13-4-B",
    "availableFrom": "13-4-B",
    "lessonId": "l13-4",
    "themes": [
      "travel",
      "transport"
    ],
    "coreOrContext": "core",
    "kanjiForm": null,
    "audioId": null,
    "notes": "Thematisch vervoer; voorbeelden beperken zich tot de bedoelde vervoersbetekenis.",
    "dictionaryUsage": {
      "note": "Hier: de eerste dienst van de dag. Ook gebruikt voor een trein die op dit station begint; die betekenis wordt hier niet getoetst.",
      "examples": []
    },
    "source": "https://www.jreast.co.jp/e/downloads/pdf/jr-east_guide_e.pdf"
  }
];
  const api={lessons,vocabulary};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  else root.LanguageJourneyThematicLevel13Modules=api;
})(typeof window!=='undefined'?window:globalThis);
