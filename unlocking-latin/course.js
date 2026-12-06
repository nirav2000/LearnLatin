// Original adult beginner curriculum; explicit form introductions precede canonical production prompts.
export const COURSE = [
  {
    "title": "First expressions",
    "goal": "Build a sentence one word at a time.",
    "id": "ch1",
    "blocks": [
      {
        "id": "amo",
        "title": "amo · I love",
        "note": "Amō already includes the speaker: I love. Latin often leaves out the subject pronoun.",
        "bridge": "amō → French aimer; English amorous (via Latin amor).",
        "rows": [
          {
            "id": "amo-0",
            "en": "I love",
            "la": "amo",
            "alt": []
          },
          {
            "id": "amo-1",
            "en": "I do love",
            "la": "amo",
            "alt": []
          }
        ],
        "forms": {
          "amo": "I love"
        }
      },
      {
        "id": "non",
        "title": "non · not",
        "note": "Put nōn before the verb or verb phrase you want to negate.",
        "bridge": "Latin nōn → French non; English non-.",
        "rows": [
          {
            "id": "non-0",
            "en": "I do not love",
            "la": "non amo",
            "alt": []
          },
          {
            "id": "non-1",
            "en": "I love",
            "la": "amo",
            "alt": []
          }
        ],
        "forms": {
          "non": "not"
        }
      },
      {
        "id": "te",
        "title": "te · you",
        "note": "Tē is the object form of 'you': the person receiving the action. It does not mean the subject 'you'.",
        "bridge": "tē → French te (as an object).",
        "rows": [
          {
            "id": "te-0",
            "en": "I love you",
            "la": "te amo",
            "alt": [
              "amo te"
            ]
          },
          {
            "id": "te-1",
            "en": "I do not love you",
            "la": "te non amo",
            "alt": [
              "non te amo",
              "non amo te"
            ]
          },
          {
            "id": "te-2",
            "en": "I do not love",
            "la": "non amo",
            "alt": []
          }
        ],
        "forms": {
          "te": "you (object)"
        }
      },
      {
        "id": "video",
        "title": "video · I see",
        "note": "Videō contains the meaning I see. Replace amō with videō while keeping tē.",
        "bridge": "vidēre → French voir; English video, vision.",
        "rows": [
          {
            "id": "video-0",
            "en": "I see you",
            "la": "te video",
            "alt": [
              "video te"
            ]
          },
          {
            "id": "video-1",
            "en": "I do not see you",
            "la": "te non video",
            "alt": [
              "non te video",
              "non video te"
            ]
          },
          {
            "id": "video-2",
            "en": "I see",
            "la": "video",
            "alt": []
          },
          {
            "id": "video-3",
            "en": "I love you",
            "la": "te amo",
            "alt": [
              "amo te"
            ]
          }
        ],
        "forms": {
          "video": "I see"
        }
      }
    ]
  },
  {
    "title": "What I want and can do",
    "goal": "Use an infinitive to join two ideas.",
    "id": "ch2",
    "blocks": [
      {
        "id": "volo",
        "title": "volo · I want",
        "note": "Volō means I want. Nōn volō means I do not want. You can add an infinitive to say what you want to do.",
        "bridge": "velle → French vouloir (historically related through Late Latin forms); volition.",
        "rows": [
          {
            "id": "volo-0",
            "en": "I want",
            "la": "volo",
            "alt": []
          },
          {
            "id": "volo-1",
            "en": "I do not want",
            "la": "non volo",
            "alt": [
              "nolo"
            ]
          }
        ],
        "forms": {
          "volo": "I want"
        }
      },
      {
        "id": "amare",
        "title": "amare · to love",
        "note": "Amāre is an infinitive: to love. Volō supplies the person; amāre names the action. Keep nōn with volō to say I do not want to love.",
        "bridge": "amāre → aimer; amorous.",
        "rows": [
          {
            "id": "amare-0",
            "en": "I want to love",
            "la": "amare volo",
            "alt": [
              "volo amare"
            ]
          },
          {
            "id": "amare-1",
            "en": "I want to love you",
            "la": "te amare volo",
            "alt": [
              "volo te amare",
              "te volo amare"
            ]
          },
          {
            "id": "amare-2",
            "en": "I do not want to love",
            "la": "amare non volo",
            "alt": [
              "non volo amare",
              "amare nolo",
              "nolo amare"
            ]
          }
        ],
        "forms": {
          "amare": "to love"
        }
      },
      {
        "id": "videre",
        "title": "videre · to see",
        "note": "Swap amāre (to love) for vidēre (to see). Keep the same pattern: volō for I want, nōn volō for I do not want.",
        "bridge": "vidēre → voir; visible.",
        "rows": [
          {
            "id": "videre-0",
            "en": "I want to see you",
            "la": "te videre volo",
            "alt": [
              "volo te videre",
              "te volo videre"
            ]
          },
          {
            "id": "videre-1",
            "en": "I want to see",
            "la": "videre volo",
            "alt": [
              "volo videre"
            ]
          },
          {
            "id": "videre-2",
            "en": "I do not want to see you",
            "la": "te videre non volo",
            "alt": [
              "non volo te videre",
              "te non volo videre",
              "te videre nolo",
              "nolo te videre",
              "te nolo videre"
            ]
          }
        ],
        "forms": {
          "videre": "to see"
        }
      },
      {
        "id": "possum",
        "title": "possum · I can",
        "note": "Possum also takes an infinitive. Nōn possum means I cannot.",
        "bridge": "posse → French pouvoir is historically related; possible.",
        "rows": [
          {
            "id": "possum-0",
            "en": "I can see you",
            "la": "te videre possum",
            "alt": [
              "possum te videre",
              "te possum videre"
            ]
          },
          {
            "id": "possum-1",
            "en": "I cannot see you",
            "la": "te videre non possum",
            "alt": [
              "non possum te videre",
              "te non possum videre"
            ]
          },
          {
            "id": "possum-2",
            "en": "I can love",
            "la": "amare possum",
            "alt": [
              "possum amare"
            ]
          },
          {
            "id": "possum-3",
            "en": "I can see",
            "la": "videre possum",
            "alt": [
              "possum videre"
            ]
          }
        ],
        "forms": {
          "possum": "I can"
        }
      }
    ]
  },
  {
    "title": "Listening and connecting",
    "goal": "Combine known expressions into longer statements.",
    "id": "ch3",
    "blocks": [
      {
        "id": "audio",
        "title": "audio · I hear",
        "note": "Audiō is I hear; audīre is to hear. Compare videō / vidēre. The pair belongs to a different conjugation from amō / amāre.",
        "bridge": "audīre → French ouïr; English audio, audible.",
        "rows": [
          {
            "id": "audio-0",
            "en": "I hear you",
            "la": "te audio",
            "alt": [
              "audio te"
            ]
          },
          {
            "id": "audio-1",
            "en": "I can hear you",
            "la": "te audire possum",
            "alt": [
              "possum te audire",
              "te possum audire"
            ]
          },
          {
            "id": "audio-2",
            "en": "I want to hear you",
            "la": "te audire volo",
            "alt": [
              "volo te audire",
              "te volo audire"
            ]
          },
          {
            "id": "audio-3",
            "en": "I cannot hear",
            "la": "audire non possum",
            "alt": [
              "non possum audire"
            ]
          }
        ],
        "forms": {
          "audio": "I hear",
          "audire": "to hear"
        }
      },
      {
        "id": "et",
        "title": "et · and",
        "note": "Et joins words or complete clauses. Keep each clause's verb.",
        "bridge": "et → French et.",
        "rows": [
          {
            "id": "et-0",
            "en": "I see you and I hear you",
            "la": "te video et te audio",
            "alt": [
              "video te et audio te",
              "te video et audio te",
              "video te et te audio",
              "te video et audio",
              "video et audio te"
            ]
          },
          {
            "id": "et-1",
            "en": "I want to see and to hear",
            "la": "videre et audire volo",
            "alt": [
              "volo videre et audire"
            ]
          },
          {
            "id": "et-2",
            "en": "I love you and I see you",
            "la": "te amo et te video",
            "alt": [
              "amo te et video te",
              "te amo et video te",
              "amo te et te video",
              "te amo et video",
              "amo et video te"
            ]
          }
        ],
        "forms": {
          "et": "and"
        }
      },
      {
        "id": "sed",
        "title": "sed · but",
        "note": "Sed connects contrasting ideas. It does not change verb endings.",
        "bridge": "French mais and English but serve the same function; not cognates of sed.",
        "rows": [
          {
            "id": "sed-0",
            "en": "I see you but I cannot hear you",
            "la": "te video sed te audire non possum",
            "alt": [
              "video te sed non possum te audire",
              "te video sed non possum te audire",
              "te video sed te non possum audire"
            ]
          },
          {
            "id": "sed-1",
            "en": "I want to see you but I cannot",
            "la": "te videre volo sed non possum",
            "alt": [
              "volo te videre sed non possum"
            ]
          },
          {
            "id": "sed-2",
            "en": "I hear you but I do not see you",
            "la": "te audio sed te non video",
            "alt": [
              "audio te sed non video te",
              "te audio sed non te video",
              "te audio sed non video te"
            ]
          }
        ],
        "forms": {
          "sed": "but"
        }
      },
      {
        "id": "hodie",
        "title": "hodie · today",
        "note": "Hodiē means today. It is an adverb, a word that adds information about the action. It does not change to match the subject.",
        "bridge": "hodiē → French hui, preserved in aujourd’hui.",
        "rows": [
          {
            "id": "hodie-0",
            "en": "Today I see you",
            "la": "hodie te video",
            "alt": [
              "te hodie video",
              "hodie video te",
              "te video hodie",
              "video te hodie"
            ]
          },
          {
            "id": "hodie-1",
            "en": "Today I can hear you",
            "la": "hodie te audire possum",
            "alt": [
              "hodie possum te audire",
              "te hodie audire possum",
              "te audire possum hodie"
            ]
          },
          {
            "id": "hodie-2",
            "en": "Today I want to see you",
            "la": "hodie te videre volo",
            "alt": [
              "hodie volo te videre",
              "te hodie videre volo",
              "te videre volo hodie"
            ]
          }
        ],
        "forms": {
          "hodie": "today"
        }
      }
    ]
  },
  {
    "title": "Who does what?",
    "goal": "Discover subject and object endings.",
    "id": "ch4",
    "blocks": [
      {
        "id": "third",
        "title": "amat / videt · loves / sees",
        "note": "Amō = I love, amat = he/she loves. Videō = I see, videt = he/she sees. The verb ending tells us the person.",
        "bridge": "Compare French j’aime / il aime, and English I love / she loves.",
        "rows": [
          {
            "id": "third-0",
            "en": "He loves you",
            "la": "te amat",
            "alt": [
              "amat te"
            ]
          },
          {
            "id": "third-1",
            "en": "She sees you",
            "la": "te videt",
            "alt": [
              "videt te"
            ]
          },
          {
            "id": "third-2",
            "en": "He does not see you",
            "la": "te non videt",
            "alt": [
              "non te videt",
              "non videt te"
            ]
          },
          {
            "id": "third-3",
            "en": "She loves",
            "la": "amat",
            "alt": []
          }
        ],
        "forms": {
          "amat": "he/she loves",
          "videt": "he/she sees"
        }
      },
      {
        "id": "puella",
        "title": "puella / puellam · girl",
        "note": "Puella is the subject (nominative). Puellam is the object (accusative). This is the first declension pattern. Latin has no words for 'a' or 'the'.",
        "bridge": "French fille is not derived from puella; English puerile is related to puer, introduced next.",
        "rows": [
          {
            "id": "puella-0",
            "en": "The girl sees you",
            "la": "puella te videt",
            "alt": [
              "puella videt te",
              "te puella videt",
              "te videt puella",
              "videt puella te",
              "videt te puella"
            ]
          },
          {
            "id": "puella-1",
            "en": "I see the girl",
            "la": "puellam video",
            "alt": [
              "video puellam"
            ]
          },
          {
            "id": "puella-2",
            "en": "The girl loves you",
            "la": "puella te amat",
            "alt": [
              "puella amat te",
              "te puella amat",
              "te amat puella",
              "amat puella te",
              "amat te puella"
            ]
          },
          {
            "id": "puella-3",
            "en": "I love the girl",
            "la": "puellam amo",
            "alt": [
              "amo puellam"
            ]
          }
        ],
        "forms": {
          "puella": "girl (subject)",
          "puellam": "girl (object)"
        }
      },
      {
        "id": "puer",
        "title": "puer / puerum · boy",
        "note": "Puer is subject; puerum is object. The second declension has different endings from puella.",
        "bridge": "puer → English puerile; French puéril.",
        "rows": [
          {
            "id": "puer-0",
            "en": "The girl sees the boy",
            "la": "puella puerum videt",
            "alt": [
              "puella videt puerum",
              "puerum puella videt",
              "puerum videt puella",
              "videt puella puerum",
              "videt puerum puella"
            ]
          },
          {
            "id": "puer-1",
            "en": "The boy sees the girl",
            "la": "puer puellam videt",
            "alt": [
              "puer videt puellam",
              "puellam puer videt",
              "puellam videt puer",
              "videt puer puellam",
              "videt puellam puer"
            ]
          },
          {
            "id": "puer-2",
            "en": "I see the boy",
            "la": "puerum video",
            "alt": [
              "video puerum"
            ]
          },
          {
            "id": "puer-3",
            "en": "The boy loves the girl",
            "la": "puer puellam amat",
            "alt": [
              "puer amat puellam",
              "puellam puer amat",
              "puellam amat puer",
              "amat puer puellam",
              "amat puellam puer"
            ]
          }
        ],
        "forms": {
          "puer": "boy (subject)",
          "puerum": "boy (object)"
        }
      },
      {
        "id": "aqua",
        "title": "aqua / aquam · water",
        "note": "Aqua is the subject form, aquam is the object form. Look for -am on feminine first-declension objects.",
        "bridge": "aqua → French eau; English aquatic.",
        "rows": [
          {
            "id": "aqua-0",
            "en": "I see water",
            "la": "aquam video",
            "alt": [
              "video aquam"
            ]
          },
          {
            "id": "aqua-1",
            "en": "The boy sees water",
            "la": "puer aquam videt",
            "alt": [
              "puer videt aquam",
              "aquam puer videt",
              "aquam videt puer",
              "videt puer aquam",
              "videt aquam puer"
            ]
          },
          {
            "id": "aqua-2",
            "en": "The girl sees water",
            "la": "puella aquam videt",
            "alt": [
              "puella videt aquam",
              "aquam puella videt",
              "aquam videt puella",
              "videt puella aquam",
              "videt aquam puella"
            ]
          }
        ],
        "forms": {
          "aqua": "water (subject)",
          "aquam": "water (object)"
        }
      }
    ]
  },
  {
    "title": "People and action",
    "goal": "Use verb endings and plural subjects.",
    "id": "ch5",
    "blocks": [
      {
        "id": "porto",
        "title": "porto / portare / portat · carry",
        "note": "Portō is I carry, portāre is to carry, portat is he/she carries. Notice the amō pattern.",
        "bridge": "portāre → French porter; English portable.",
        "rows": [
          {
            "id": "porto-0",
            "en": "I carry water",
            "la": "aquam porto",
            "alt": [
              "porto aquam"
            ]
          },
          {
            "id": "porto-1",
            "en": "The girl carries water",
            "la": "puella aquam portat",
            "alt": [
              "puella portat aquam",
              "aquam puella portat",
              "aquam portat puella",
              "portat puella aquam",
              "portat aquam puella"
            ]
          },
          {
            "id": "porto-2",
            "en": "I can carry water",
            "la": "aquam portare possum",
            "alt": [
              "possum aquam portare",
              "aquam possum portare"
            ]
          },
          {
            "id": "porto-3",
            "en": "The boy carries water",
            "la": "puer aquam portat",
            "alt": [
              "puer portat aquam",
              "aquam puer portat",
              "aquam portat puer",
              "portat puer aquam",
              "portat aquam puer"
            ]
          }
        ],
        "forms": {
          "porto": "I carry",
          "portare": "to carry",
          "portat": "he/she carries"
        }
      },
      {
        "id": "second",
        "title": "amas / vides / portas · you",
        "note": "The singular subject 'you' often appears in the verb ending -s. Compare videō → vidēs (you see), portō → portās (you carry), amō → amās (you love). Tē is still the object 'you'.",
        "bridge": "Compare French tu aimes, tu vois, tu portes.",
        "rows": [
          {
            "id": "second-0",
            "en": "You see the boy",
            "la": "puerum vides",
            "alt": [
              "vides puerum",
              "tu puerum vides",
              "tu vides puerum"
            ]
          },
          {
            "id": "second-1",
            "en": "You carry water",
            "la": "aquam portas",
            "alt": [
              "portas aquam",
              "tu aquam portas",
              "tu portas aquam"
            ]
          },
          {
            "id": "second-2",
            "en": "You love the girl",
            "la": "puellam amas",
            "alt": [
              "amas puellam",
              "tu puellam amas",
              "tu amas puellam"
            ]
          },
          {
            "id": "second-3",
            "en": "You see water",
            "la": "aquam vides",
            "alt": [
              "vides aquam",
              "tu aquam vides",
              "tu vides aquam"
            ]
          }
        ],
        "forms": {
          "vides": "you see",
          "portas": "you carry",
          "amas": "you love"
        }
      },
      {
        "id": "plural",
        "title": "amamus / videmus / portamus · we",
        "note": "The ending -mus signals we. Compare portō → portāmus (we carry), videō → vidēmus (we see), amō → amāmus (we love). A separate subject pronoun is not necessary.",
        "bridge": "Compare French nous aimons, nous voyons, nous portons.",
        "rows": [
          {
            "id": "plural-0",
            "en": "We carry water",
            "la": "aquam portamus",
            "alt": [
              "portamus aquam",
              "nos aquam portamus"
            ]
          },
          {
            "id": "plural-1",
            "en": "We see you",
            "la": "te videmus",
            "alt": [
              "videmus te",
              "nos te videmus"
            ]
          },
          {
            "id": "plural-2",
            "en": "We love the girl",
            "la": "puellam amamus",
            "alt": [
              "amamus puellam",
              "nos puellam amamus"
            ]
          },
          {
            "id": "plural-3",
            "en": "We see the boy",
            "la": "puerum videmus",
            "alt": [
              "videmus puerum",
              "nos puerum videmus"
            ]
          }
        ],
        "forms": {
          "portamus": "we carry",
          "videmus": "we see",
          "amamus": "we love"
        }
      },
      {
        "id": "they",
        "title": "puellae / pueri · girls / boys",
        "note": "In this subject use, puellae and puerī are nominative plural. The verbs amant, vident and portant mean they love, see and carry.",
        "bridge": "French les filles / les garçons; plural marking is often clearer in written Latin.",
        "rows": [
          {
            "id": "they-0",
            "en": "The girls carry water",
            "la": "puellae aquam portant",
            "alt": [
              "puellae portant aquam",
              "aquam puellae portant",
              "aquam portant puellae",
              "portant puellae aquam",
              "portant aquam puellae"
            ]
          },
          {
            "id": "they-1",
            "en": "The boys see the girl",
            "la": "pueri puellam vident",
            "alt": [
              "pueri vident puellam",
              "puellam pueri vident",
              "puellam vident pueri",
              "vident pueri puellam",
              "vident puellam pueri"
            ]
          },
          {
            "id": "they-2",
            "en": "The girls see the boy",
            "la": "puellae puerum vident",
            "alt": [
              "puellae vident puerum",
              "puerum puellae vident",
              "puerum vident puellae",
              "vident puellae puerum",
              "vident puerum puellae"
            ]
          }
        ],
        "forms": {
          "puellae": "girls (subject)",
          "pueri": "boys (subject)",
          "amant": "they love",
          "vident": "they see",
          "portant": "they carry"
        }
      }
    ]
  },
  {
    "title": "Being and describing",
    "goal": "Meet the verb to be and adjective agreement.",
    "id": "ch6",
    "blocks": [
      {
        "id": "sum",
        "title": "sum / es / est · am / are / is",
        "note": "Sum = I am, es = you are, est = he/she/it is. These forms are irregular. Hīc means here in these sentences.",
        "bridge": "esse → French être; English essence.",
        "rows": [
          {
            "id": "sum-0",
            "en": "I am here",
            "la": "hic sum",
            "alt": [
              "sum hic"
            ]
          },
          {
            "id": "sum-1",
            "en": "You are here",
            "la": "hic es",
            "alt": [
              "es hic",
              "tu hic es"
            ]
          },
          {
            "id": "sum-2",
            "en": "The girl is here",
            "la": "puella hic est",
            "alt": [
              "puella est hic",
              "hic puella est",
              "hic est puella",
              "est hic puella",
              "est puella hic"
            ]
          },
          {
            "id": "sum-3",
            "en": "The boy is here",
            "la": "puer hic est",
            "alt": [
              "puer est hic",
              "hic puer est",
              "hic est puer",
              "est hic puer",
              "est puer hic"
            ]
          }
        ],
        "forms": {
          "sum": "I am",
          "es": "you are",
          "est": "he/she/it is",
          "hic": "here"
        }
      },
      {
        "id": "bonus",
        "title": "bonus / bona · good",
        "note": "An adjective agrees with its noun in gender, number and case. Bonus describes a masculine subject, bona a feminine subject.",
        "bridge": "bonus → French bon/bonne; English bonus.",
        "rows": [
          {
            "id": "bonus-0",
            "en": "The girl is good",
            "la": "puella bona est",
            "alt": [
              "puella est bona",
              "bona puella est",
              "bona est puella",
              "est puella bona",
              "est bona puella"
            ]
          },
          {
            "id": "bonus-1",
            "en": "The boy is good",
            "la": "puer bonus est",
            "alt": [
              "puer est bonus",
              "bonus puer est",
              "bonus est puer",
              "est puer bonus",
              "est bonus puer"
            ]
          },
          {
            "id": "bonus-2",
            "en": "The water is good",
            "la": "aqua bona est",
            "alt": [
              "aqua est bona",
              "bona aqua est",
              "bona est aqua",
              "est aqua bona",
              "est bona aqua"
            ]
          }
        ],
        "forms": {
          "bonus": "good (masculine subject)",
          "bona": "good (feminine subject)"
        }
      },
      {
        "id": "bonum",
        "title": "bonum / bonam · good objects",
        "note": "A masculine object uses bonum and a feminine object bonam. Keep both adjective and noun in the same case.",
        "bridge": "English has no equivalent adjective case endings; French adjectives still agree in gender and number.",
        "rows": [
          {
            "id": "bonum-0",
            "en": "I see the good boy",
            "la": "puerum bonum video",
            "alt": [
              "bonum puerum video",
              "video puerum bonum",
              "video bonum puerum"
            ]
          },
          {
            "id": "bonum-1",
            "en": "I see the good girl",
            "la": "puellam bonam video",
            "alt": [
              "bonam puellam video",
              "video puellam bonam",
              "video bonam puellam"
            ]
          },
          {
            "id": "bonum-2",
            "en": "I carry good water",
            "la": "aquam bonam porto",
            "alt": [
              "bonam aquam porto",
              "porto aquam bonam",
              "porto bonam aquam"
            ]
          }
        ],
        "forms": {
          "bonum": "good (masculine object)",
          "bonam": "good (feminine object)"
        }
      }
    ]
  },
  {
    "title": "Possession and giving",
    "goal": "Find out whose something is and who receives it.",
    "id": "ch7",
    "blocks": [
      {
        "id": "amicus",
        "title": "amicus / amicum · friend",
        "note": "Amīcus is a male friend as subject; amīcum is the object. Amīca/amīcam are the corresponding female forms.",
        "bridge": "amīcus → French ami/amie; English amicable.",
        "rows": [
          {
            "id": "amicus-0",
            "en": "I see a friend (male)",
            "la": "amicum video",
            "alt": [
              "video amicum"
            ]
          },
          {
            "id": "amicus-1",
            "en": "A friend (male) carries water",
            "la": "amicus aquam portat",
            "alt": [
              "amicus portat aquam",
              "aquam amicus portat",
              "aquam portat amicus",
              "portat amicus aquam",
              "portat aquam amicus"
            ]
          },
          {
            "id": "amicus-2",
            "en": "I see a friend (female)",
            "la": "amicam video",
            "alt": [
              "video amicam"
            ]
          },
          {
            "id": "amicus-3",
            "en": "A friend (female) sees you",
            "la": "amica te videt",
            "alt": [
              "amica videt te",
              "te amica videt",
              "te videt amica",
              "videt amica te",
              "videt te amica"
            ]
          }
        ],
        "forms": {
          "amicus": "male friend (subject)",
          "amicum": "male friend (object)",
          "amica": "female friend (subject)",
          "amicam": "female friend (object)"
        }
      },
      {
        "id": "genitive",
        "title": "puellae / pueri · of the girl / boy",
        "note": "A genitive identifies a possessor or relationship: puellae = of the girl, puerī = of the boy in this pattern. Amīcus puellae means the girl's friend. The ending -ae can have other roles.",
        "bridge": "Compare French l’ami de la fille; English the girl's friend.",
        "rows": [
          {
            "id": "genitive-0",
            "en": "I see the girl's friend (male)",
            "la": "amicum puellae video",
            "alt": [
              "puellae amicum video",
              "video amicum puellae",
              "video puellae amicum"
            ]
          },
          {
            "id": "genitive-1",
            "en": "I see the boy's friend (male)",
            "la": "amicum pueri video",
            "alt": [
              "pueri amicum video",
              "video amicum pueri",
              "video pueri amicum"
            ]
          },
          {
            "id": "genitive-2",
            "en": "The girl's friend (male) is here",
            "la": "amicus puellae hic est",
            "alt": [
              "puellae amicus hic est",
              "hic est amicus puellae",
              "amicus puellae est hic"
            ]
          }
        ],
        "forms": {
          "puellae": "of the girl",
          "pueri": "of the boy"
        }
      },
      {
        "id": "dative",
        "title": "do / dat · give; puellae / puero · to",
        "note": "The dative marks the recipient: puellae = to the girl, puerō = to the boy. Dō = I give, dat = he/she gives. Aquam remains the object being given.",
        "bridge": "dare → French donner is a different Latin-derived verb; English data, donation (related to Latin giving).",
        "rows": [
          {
            "id": "dative-0",
            "en": "I give water to the girl",
            "la": "puellae aquam do",
            "alt": [
              "aquam puellae do",
              "do aquam puellae",
              "do puellae aquam",
              "puellae do aquam",
              "aquam do puellae"
            ]
          },
          {
            "id": "dative-1",
            "en": "I give water to the boy",
            "la": "puero aquam do",
            "alt": [
              "aquam puero do",
              "do aquam puero",
              "do puero aquam",
              "puero do aquam",
              "aquam do puero"
            ]
          },
          {
            "id": "dative-2",
            "en": "The boy gives water to the girl",
            "la": "puer puellae aquam dat",
            "alt": [
              "puer aquam puellae dat",
              "puer dat aquam puellae",
              "puellae puer aquam dat",
              "aquam puer puellae dat",
              "puer dat puellae aquam"
            ]
          }
        ],
        "forms": {
          "puellae": "to the girl",
          "puero": "to the boy",
          "do": "I give",
          "dat": "he/she gives"
        }
      }
    ]
  },
  {
    "title": "Places and movement",
    "goal": "See how prepositions govern cases.",
    "id": "ch8",
    "blocks": [
      {
        "id": "cum",
        "title": "cum · with",
        "note": "Cum takes the ablative: cum puellā (with the girl), cum puerō (with the boy). Without macrons puella may look identical to the nominative.",
        "bridge": "Compare French avec; Latin cum survives in English cum in a specialised sense.",
        "rows": [
          {
            "id": "cum-0",
            "en": "I am here with the girl",
            "la": "hic sum cum puella",
            "alt": [
              "sum hic cum puella",
              "cum puella hic sum",
              "hic cum puella sum"
            ]
          },
          {
            "id": "cum-1",
            "en": "I am here with the boy",
            "la": "hic sum cum puero",
            "alt": [
              "sum hic cum puero",
              "cum puero hic sum",
              "hic cum puero sum"
            ]
          },
          {
            "id": "cum-2",
            "en": "I carry water with the boy",
            "la": "cum puero aquam porto",
            "alt": [
              "aquam cum puero porto",
              "aquam porto cum puero",
              "porto aquam cum puero"
            ]
          }
        ],
        "forms": {
          "cum": "with",
          "puella": "girl (ablative after cum)",
          "puero": "boy (ablative after cum)"
        }
      },
      {
        "id": "in",
        "title": "in villa · in the house",
        "note": "In with the ablative describes location. Vīlla can mean a country house or estate; we use house here. In vīllā = in the house.",
        "bridge": "vīlla → French ville through historical changes; English villa.",
        "rows": [
          {
            "id": "in-0",
            "en": "I am in the house",
            "la": "in villa sum",
            "alt": [
              "sum in villa"
            ]
          },
          {
            "id": "in-1",
            "en": "The girl is in the house",
            "la": "puella in villa est",
            "alt": [
              "puella est in villa",
              "in villa puella est",
              "in villa est puella",
              "est puella in villa",
              "est in villa puella"
            ]
          },
          {
            "id": "in-2",
            "en": "The boy is in the house",
            "la": "puer in villa est",
            "alt": [
              "puer est in villa",
              "in villa puer est",
              "in villa est puer",
              "est puer in villa",
              "est in villa puer"
            ]
          }
        ],
        "forms": {
          "in": "in (location)",
          "villa": "house (after in)"
        }
      },
      {
        "id": "eo",
        "title": "eo / ire / it · go",
        "note": "Eō = I go, īre = to go, it = he/she goes. Ad takes the accusative: ad vīllam = to the house (towards it). In vīllam means into the house.",
        "bridge": "īre → French aller uses some forms descended from īre, e.g. j’irai; English exit (ex + it).",
        "rows": [
          {
            "id": "eo-0",
            "en": "I go to the house",
            "la": "ad villam eo",
            "alt": [
              "eo ad villam"
            ]
          },
          {
            "id": "eo-1",
            "en": "The girl goes to the house",
            "la": "puella ad villam it",
            "alt": [
              "puella it ad villam",
              "ad villam puella it",
              "ad villam it puella",
              "it puella ad villam",
              "it ad villam puella"
            ]
          },
          {
            "id": "eo-2",
            "en": "I want to go to the house",
            "la": "ad villam ire volo",
            "alt": [
              "volo ad villam ire",
              "ad villam volo ire"
            ]
          },
          {
            "id": "eo-3",
            "en": "I can go into the house",
            "la": "in villam ire possum",
            "alt": [
              "possum in villam ire",
              "in villam possum ire"
            ]
          }
        ],
        "forms": {
          "eo": "I go",
          "ire": "to go",
          "it": "he/she goes",
          "ad": "to/towards",
          "villam": "house (after ad or in for motion)"
        }
      }
    ]
  },
  {
    "title": "Past, present and future",
    "goal": "Travel across time with the same vocabulary.",
    "id": "ch9",
    "blocks": [
      {
        "id": "perfect",
        "title": "amavi / vidi / audivi · loved / saw / heard",
        "note": "The perfect presents a completed event. Amāvī = I loved / I have loved, vīdī = I saw / I have seen, audīvī = I heard / I have heard. Herī = yesterday.",
        "bridge": "Compare French j’ai aimé, j’ai vu, j’ai entendu.",
        "rows": [
          {
            "id": "perfect-0",
            "en": "Yesterday I saw you",
            "la": "heri te vidi",
            "alt": [
              "heri vidi te",
              "te heri vidi",
              "te vidi heri",
              "vidi te heri"
            ]
          },
          {
            "id": "perfect-1",
            "en": "Yesterday I heard you",
            "la": "heri te audivi",
            "alt": [
              "heri audivi te",
              "te heri audivi",
              "te audivi heri"
            ]
          },
          {
            "id": "perfect-2",
            "en": "I loved you",
            "la": "te amavi",
            "alt": [
              "amavi te"
            ]
          },
          {
            "id": "perfect-3",
            "en": "I saw the boy",
            "la": "puerum vidi",
            "alt": [
              "vidi puerum"
            ]
          }
        ],
        "forms": {
          "heri": "yesterday",
          "vidi": "I saw/have seen",
          "audivi": "I heard/have heard",
          "amavi": "I loved/have loved"
        }
      },
      {
        "id": "imperfect",
        "title": "amabam / videbam / portabam · was doing",
        "note": "The imperfect describes an ongoing or habitual past action. Portābam = I was carrying; vidēbam = I used to see; amābam = I used to love. Compare vīdī (I saw).",
        "bridge": "Compare French j’aimais, je voyais, je portais.",
        "rows": [
          {
            "id": "imperfect-0",
            "en": "I was carrying water",
            "la": "aquam portabam",
            "alt": [
              "portabam aquam"
            ]
          },
          {
            "id": "imperfect-1",
            "en": "I used to see you",
            "la": "te videbam",
            "alt": [
              "videbam te"
            ]
          },
          {
            "id": "imperfect-2",
            "en": "I used to love you",
            "la": "te amabam",
            "alt": [
              "amabam te"
            ]
          },
          {
            "id": "imperfect-3",
            "en": "Yesterday I was carrying water",
            "la": "heri aquam portabam",
            "alt": [
              "heri portabam aquam",
              "aquam heri portabam",
              "aquam portabam heri"
            ]
          }
        ],
        "forms": {
          "portabam": "I was carrying",
          "videbam": "I used to see",
          "amabam": "I used to love"
        }
      },
      {
        "id": "future",
        "title": "amabo / videbo / portabo · will do",
        "note": "These first- and second-conjugation future forms use -bō: vidēbō (I will see), portābō (I will carry), amābō (I will love). Crās means tomorrow.",
        "bridge": "Compare French j’aimerai, je verrai, je porterai.",
        "rows": [
          {
            "id": "future-0",
            "en": "Tomorrow I will see you",
            "la": "cras te videbo",
            "alt": [
              "cras videbo te",
              "te cras videbo",
              "te videbo cras",
              "videbo te cras"
            ]
          },
          {
            "id": "future-1",
            "en": "I will carry water",
            "la": "aquam portabo",
            "alt": [
              "portabo aquam"
            ]
          },
          {
            "id": "future-2",
            "en": "I will love you",
            "la": "te amabo",
            "alt": [
              "amabo te"
            ]
          },
          {
            "id": "future-3",
            "en": "Tomorrow I will carry water",
            "la": "cras aquam portabo",
            "alt": [
              "cras portabo aquam",
              "aquam cras portabo",
              "aquam portabo cras"
            ]
          }
        ],
        "forms": {
          "cras": "tomorrow",
          "videbo": "I will see",
          "portabo": "I will carry",
          "amabo": "I will love"
        }
      }
    ]
  },
  {
    "title": "Questions and conversation",
    "goal": "Combine the pieces into short exchanges.",
    "id": "ch10",
    "blocks": [
      {
        "id": "ubi",
        "title": "ubi · where?",
        "note": "Ubi asks where. Put it before the question. Latin word order is flexible, not random.",
        "bridge": "Compare French où; English where.",
        "rows": [
          {
            "id": "ubi-0",
            "en": "Where are you?",
            "la": "ubi es",
            "alt": [
              "ubi tu es"
            ]
          },
          {
            "id": "ubi-1",
            "en": "Where is the girl?",
            "la": "ubi puella est",
            "alt": [
              "ubi est puella"
            ]
          },
          {
            "id": "ubi-2",
            "en": "Where is the boy?",
            "la": "ubi puer est",
            "alt": [
              "ubi est puer"
            ]
          },
          {
            "id": "ubi-3",
            "en": "Where is the friend (male)?",
            "la": "ubi amicus est",
            "alt": [
              "ubi est amicus"
            ]
          }
        ],
        "forms": {
          "ubi": "where?"
        }
      },
      {
        "id": "quid",
        "title": "quid · what?",
        "note": "Quid asks what (neuter nominative or accusative). The verb ending still identifies the subject.",
        "bridge": "Compare French que / quoi; English what.",
        "rows": [
          {
            "id": "quid-0",
            "en": "What do you see?",
            "la": "quid vides",
            "alt": [
              "quid tu vides"
            ]
          },
          {
            "id": "quid-1",
            "en": "What do you carry?",
            "la": "quid portas",
            "alt": [
              "quid tu portas"
            ]
          },
          {
            "id": "quid-2",
            "en": "What do I see?",
            "la": "quid video",
            "alt": [
              "quid ego video"
            ]
          }
        ],
        "forms": {
          "quid": "what?"
        }
      },
      {
        "id": "cur",
        "title": "cur / quia · why / because",
        "note": "Cūr asks why; quia introduces a reason. Build an answer from two known sentences, rather than memorising a whole script.",
        "bridge": "Compare French pourquoi / parce que; English why / because.",
        "rows": [
          {
            "id": "cur-0",
            "en": "Why do you carry water?",
            "la": "cur aquam portas",
            "alt": [
              "cur portas aquam",
              "cur tu aquam portas"
            ]
          },
          {
            "id": "cur-1",
            "en": "I carry water because the girl is here",
            "la": "aquam porto quia puella hic est",
            "alt": [
              "porto aquam quia puella hic est",
              "aquam porto quia hic est puella"
            ]
          },
          {
            "id": "cur-2",
            "en": "I want to see you because I love you",
            "la": "te videre volo quia te amo",
            "alt": [
              "volo te videre quia te amo",
              "te videre volo quia amo te"
            ]
          },
          {
            "id": "cur-3",
            "en": "Why do you see the boy?",
            "la": "cur puerum vides",
            "alt": [
              "cur vides puerum"
            ]
          }
        ],
        "forms": {
          "cur": "why?",
          "quia": "because"
        }
      }
    ]
  }
];
