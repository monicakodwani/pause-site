// Generated from curricula/french/stories/. Do not edit.
window.LESSONS = { "ou-est-le-chat": {
 "id": "ou-est-le-chat",
 "status": "story draft",
 "statusNote": "A story that puts curriculum material to work. Items under \"course\" are curriculum IDs, and the build reads their text from the curriculum files. A few story words, such as saumon and perroquet, are not in the curriculum.",
 "level": "A1–A2",
 "title": "Où est le chat ?",
 "titleEn": "Where is the cat?",
 "notice": "A free resource for practicing French. A French teacher has not checked it yet, so double-check anything important.",
 "notation": "{a|b} means a for un chat and b for une chatte. {nom}, {taille}, {couleur}, {trait} and {autre} are filled in from the poster, and {tailleEn}, {couleurEn}, {traitEn} and {autreEn} are their English. Every French line has its English beside it.",
 "opening": {
  "from": "Colette, next door",
  "fr": "Coucou ! Je pars à Marseille ce week-end. Tu gardes mon chat ? Merci !",
  "en": "Hi! I'm off to Marseille this weekend. Will you look after my cat? Thanks!",
  "then": "You left the window open for one minute."
 },
 "words": {
  "couleur": [
   {
    "id": "roux",
    "m": "roux",
    "f": "rousse",
    "en": "ginger"
   },
   {
    "id": "noir",
    "m": "noir",
    "f": "noire",
    "en": "black"
   },
   {
    "id": "gris",
    "m": "gris",
    "f": "grise",
    "en": "gray"
   },
   {
    "id": "blanc",
    "m": "blanc",
    "f": "blanche",
    "en": "white"
   }
  ],
  "taille": [
   {
    "id": "petit",
    "m": "petit",
    "f": "petite",
    "en": "small"
   },
   {
    "id": "grand",
    "m": "grand",
    "f": "grande",
    "en": "big"
   }
  ],
  "trait": [
   {
    "id": "gentil",
    "m": "gentil",
    "f": "gentille",
    "en": "kind"
   },
   {
    "id": "curieux",
    "m": "curieux",
    "f": "curieuse",
    "en": "curious"
   },
   {
    "id": "drole",
    "m": "drôle",
    "f": "drôle",
    "en": "funny"
   },
   {
    "id": "timide",
    "m": "timide",
    "f": "timide",
    "en": "shy"
   }
  ]
 },
 "stops": [
  {
   "id": "affiche",
   "activity": "poster",
   "place": "L'affiche",
   "placeEn": "The poster",
   "concept": "Adjectives agree with the noun",
   "patterns": [
    "explore-rule",
    "creative-project",
    "prediction-reveal"
   ],
   "intro": "First, a missing-cat poster. Make the cat whoever you like. It stays with you for the whole story.",
   "lines": [
    "{taille} {chat|chatte} {couleur}, très {trait}.",
    "{Il|Elle} a les yeux verts.",
    "Vous l'avez {vu|vue} ?"
   ],
   "linesEn": [
    "{tailleEn} {couleurEn} cat, very {traitEn}.",
    "{He|She} has green eyes.",
    "Have you seen {him|her}?"
   ],
   "nudge": "Now flip chat to chatte, and watch the ends of the words.",
   "noticed": "The describing words follow the cat. Most wake up a letter that was asleep.",
   "sleepers": [
    {
     "m": "petit",
     "asleep": "t",
     "f": "petite",
     "sound": "you hear the t"
    },
    {
     "m": "grand",
     "asleep": "d",
     "f": "grande",
     "sound": "you hear the d"
    },
    {
     "m": "gris",
     "asleep": "s",
     "f": "grise",
     "sound": "you hear a z"
    }
   ],
   "predict": {
    "ask": "Another cat strolls past: une chatte. Which ending does she need?",
    "items": [
     {
      "m": "patient",
      "stem": "patient",
      "options": [
       "e",
       "se",
       "nothing"
      ],
      "answer": "e",
      "f": "patiente",
      "en": "patient",
      "why": "The usual way: add e, and the t wakes up."
     },
     {
      "m": "heureux",
      "stem": "heureu",
      "options": [
       "xe",
       "se",
       "nothing"
      ],
      "answer": "se",
      "f": "heureuse",
      "en": "happy",
      "why": "Words in -eux swap the x for se, like curieux and curieuse."
     },
     {
      "m": "calme",
      "stem": "calme",
      "options": [
       "e",
       "se",
       "nothing"
      ],
      "answer": "nothing",
      "f": "calme",
      "en": "calm",
      "why": "It already ends in e, so nothing changes. Same with timide."
     }
    ]
   },
   "idea": {
    "title": "Describing words copy the noun",
    "rows": [
     [
      "petit → petite",
      "usually add e"
     ],
     [
      "curieux → curieuse",
      "-eux becomes -euse"
     ],
     [
      "timide → timide",
      "already ends in e: no change"
     ],
     [
      "blanc → blanche, roux → rousse, gentil → gentille",
      "a few go their own way"
     ]
    ],
    "note": "Color goes after the noun: un chat noir. Petit and grand usually go before it: un petit chat. One warning: une chatte is a female cat, but also rude slang. With strangers, people simply say mon chat."
   },
   "course": {
    "chapters": [
     "G-adjective-gender",
     "G-colour-agreement",
     "G-adjective-placement"
    ],
    "dialogue": {
     "id": "D-A1.03-01",
     "partner": "voisin"
    }
   }
  },
  {
   "id": "appartement",
   "activity": "room",
   "place": "L'appartement",
   "placeEn": "The apartment",
   "concept": "Prepositions of place",
   "patterns": [
    "manipulable-model",
    "mnemonic-scene"
   ],
   "intro": "Drag the cat around the room, or tap a spot. The sentence keeps up with you.",
   "spots": [
    {
     "id": "sur-canape",
     "prep": "sur",
     "rest": "le canapé",
     "en": "on the sofa"
    },
    {
     "id": "derriere",
     "prep": "derrière",
     "rest": "le canapé",
     "en": "behind the sofa"
    },
    {
     "id": "devant",
     "prep": "devant",
     "rest": "le canapé",
     "en": "in front of the sofa"
    },
    {
     "id": "entre",
     "prep": "entre",
     "rest": "le canapé et la table",
     "en": "between the sofa and the table"
    },
    {
     "id": "sur",
     "prep": "sur",
     "rest": "la table",
     "en": "on the table"
    },
    {
     "id": "sous",
     "prep": "sous",
     "rest": "la table",
     "en": "under the table"
    },
    {
     "id": "dans",
     "prep": "dans",
     "rest": "la boîte",
     "en": "in the box"
    },
    {
     "id": "acote",
     "prep": "à côté de",
     "rest": "la boîte",
     "en": "next to the box"
    }
   ],
   "swap": "Colette calls. She lists the usual hiding places, and you check each one. Put the cat where she says.",
   "calls": [
    {
     "spot": "sous",
     "say": "Regarde sous la table !",
     "en": "Look under the table!"
    },
    {
     "spot": "derriere",
     "say": "Derrière le canapé, peut-être ?",
     "en": "Behind the sofa, maybe?"
    },
    {
     "spot": "entre",
     "say": "Alors, entre le canapé et la table.",
     "en": "Then between the sofa and the table."
    },
    {
     "spot": "dans",
     "say": "Ah ! Dans la boîte. Toujours dans la boîte !",
     "en": "Ah! In the box. Always in the box!"
    }
   ],
   "end": "Nothing but cat hair. And the window is wide open. La fenêtre est ouverte.",
   "idea": {
    "title": "Small words that place things",
    "rows": [
     [
      "sur / sous",
      "on / under"
     ],
     [
      "devant / derrière",
      "in front of / behind"
     ],
     [
      "dans / entre",
      "in / between"
     ],
     [
      "à côté de",
      "next to"
     ]
    ],
    "note": "À côté de changes in front of le: à côté du canapé."
   },
   "course": {
    "chapters": [
     "G-location-basic"
    ],
    "dialogue": {
     "id": "D-A1.06-01",
     "partner": "colette"
    }
   }
  },
  {
   "id": "cafe",
   "activity": "comic",
   "place": "Le café",
   "placeEn": "The café",
   "concept": "Being polite, asking and describing",
   "patterns": [
    "branching-scenario",
    "contextual-reading"
   ],
   "intro": "Find out if the waiter has seen the cat. Pick what you say, and the comic draws itself. No wrong answers, only funnier ones.",
   "starters": [
    [
     "bonjour",
     "hello"
    ],
    [
     "s'il vous plaît",
     "please"
    ],
    [
     "je voudrais",
     "I would like"
    ],
    [
     "un café",
     "a coffee"
    ],
    [
     "je cherche",
     "I'm looking for"
    ],
    [
     "mon chat",
     "my cat"
    ],
    [
     "merci",
     "thank you"
    ]
   ],
   "start": "a",
   "beats": {
    "a": {
     "mood": "busy",
     "narration": "A café on the corner. The waiter is wiping glasses.",
     "choices": [
      [
       "Vous avez vu un chat ?",
       "Have you seen a cat?",
       "a2"
      ],
      [
       "Bonjour ! Excusez-moi de vous déranger.",
       "Hello! Sorry to bother you.",
       "b"
      ],
      [
       "Salut, toi !",
       "Hey, you! (very familiar)",
       "a3"
      ]
     ]
    },
    "a2": {
     "mood": "cold",
     "fr": "Bonjour, quand même.",
     "en": "Hello would be nice.",
     "narration": "In France, bonjour comes before everything. Even emergencies.",
     "choices": [
      [
       "Pardon ! Bonjour, monsieur.",
       "Sorry! Hello, sir.",
       "b"
      ]
     ]
    },
    "a3": {
     "mood": "shock",
     "fr": "On se connaît ?",
     "en": "Do we know each other?",
     "narration": "Salut and toi are for friends.",
     "choices": [
      [
       "Oh, pardon ! Bonjour, monsieur.",
       "Oh, sorry! Hello, sir.",
       "b"
      ]
     ]
    },
    "b": {
     "mood": "warm",
     "fr": "Bonjour ! Qu'est-ce que je vous sers ?",
     "en": "Hello! What can I get you?",
     "choices": [
      [
       "Je voudrais un café, s'il vous plaît.",
       "I would like a coffee, please.",
       "c"
      ],
      [
       "Rien. Je cherche mon chat.",
       "Nothing. I'm looking for my cat.",
       "b2"
      ],
      [
       "Je suis un café.",
       "I am a coffee.",
       "b3"
      ]
     ]
    },
    "b2": {
     "mood": "cold",
     "fr": "Ici, on sert du café. Pas des chats.",
     "en": "Here we serve coffee. Not cats.",
     "choices": [
      [
       "Alors, un café, s'il vous plaît.",
       "A coffee then, please.",
       "c"
      ]
     ]
    },
    "b3": {
     "mood": "laugh",
     "fr": "Enchanté, petit café !",
     "en": "Pleased to meet you, little coffee!",
     "narration": "Je suis: I am. Je voudrais: I would like.",
     "choices": [
      [
       "Pardon ! Je voudrais un café.",
       "Sorry! I would like a coffee.",
       "c"
      ]
     ]
    },
    "c": {
     "mood": "warm",
     "fr": "Et voilà, un café. Ça va ?",
     "en": "There you go, a coffee. Are you all right?",
     "choices": [
      [
       "Non. Je cherche mon chat.",
       "No. I'm looking for my cat.",
       "d"
      ],
      [
       "Oui, très bien, merci.",
       "Yes, very well, thank you.",
       "c2"
      ]
     ]
    },
    "c2": {
     "mood": "busy",
     "fr": "Parfait. Bonne journée !",
     "en": "Perfect. Have a good day!",
     "narration": "Excellent coffee. Still no cat.",
     "choices": [
      [
       "Attendez ! Je cherche mon chat.",
       "Wait! I'm looking for my cat.",
       "d"
      ]
     ]
    },
    "d": {
     "mood": "warm",
     "fr": "Il est comment, votre chat ?",
     "en": "What does your cat look like?",
     "narration": "Think of your poster.",
     "choices": [
      [
       "C'est {un|une} {taille} {chat|chatte} {couleur}.",
       "It's a {tailleEn} {couleurEn} cat.",
       "e"
      ],
      [
       "C'est {un|une} {taille} {chat|chatte} {autre}.",
       "It's a {tailleEn} {autreEn} cat.",
       "d2"
      ]
     ]
    },
    "d2": {
     "mood": "cold",
     "fr": "{autre} ? Non, je n'ai pas vu ça.",
     "en": "{autreEn}? No, I haven't seen one like that.",
     "narration": "Right size, wrong color.",
     "choices": [
      [
       "Pardon ! {Il|Elle} est {couleur}.",
       "Sorry! {He|She} is {couleurEn}.",
       "e"
      ]
     ]
    },
    "e": {
     "mood": "shock",
     "cat": "smug",
     "fr": "Ah, oui ! {Il|Elle} a mangé le saumon de la table quatre.",
     "en": "Oh, yes! {He|She} ate the salmon from table four.",
     "choices": [
      [
       "Oh là là, pardon !",
       "Oh dear, sorry!",
       "f"
      ],
      [
       "C'était bon ?",
       "Was it good?",
       "e2"
      ]
     ]
    },
    "e2": {
     "mood": "laugh",
     "fr": "Apparemment, oui !",
     "en": "Apparently, yes!",
     "choices": [
      [
       "Et maintenant, {il|elle} est où ?",
       "And where is {he|she} now?",
       "f"
      ]
     ]
    },
    "f": {
     "mood": "warm",
     "fr": "{Il|Elle} est {parti|partie} vers le marché.",
     "en": "{He|She} went off toward the market.",
     "choices": [
      [
       "Merci beaucoup ! Bonne journée !",
       "Thank you very much! Have a good day!",
       "g"
      ]
     ]
    },
    "g": {
     "mood": "happy",
     "fr": "Bonne journée ! Et bon courage !",
     "en": "Have a good day! And good luck!",
     "choices": []
    }
   },
   "end": "Your comic is finished. Go back to any panel and answer differently.",
   "idea": {
    "title": "Three words that open doors",
    "rows": [
     [
      "Bonjour !",
      "always first, before any question"
     ],
     [
      "Je voudrais…",
      "I would like: softer than je veux, I want"
     ],
     [
      "s'il vous plaît, merci",
      "please, thank you"
     ]
    ],
    "note": "Use vous with strangers, tu with friends, children and cats."
   },
   "course": {
    "chapters": [
     "G-polite-conditional-chunks"
    ],
    "dialogue": {
     "id": "D-A1.07-01",
     "partner": "serveur"
    }
   }
  },
  {
   "id": "marche",
   "activity": "market",
   "place": "Le marché",
   "placeEn": "The market",
   "concept": "Word endings hint at le or la",
   "patterns": [
    "prediction-reveal",
    "explore-rule",
    "themed-micro-puzzles"
   ],
   "intro": "The cat ran through and every price tag lost its le or la. Tap the tags to put them back. Guessing is the whole point.",
   "items": [
    {
     "id": "fromage",
     "word": "fromage",
     "end": "age",
     "art": "le",
     "en": "cheese"
    },
    {
     "id": "baguette",
     "word": "baguette",
     "end": "ette",
     "art": "la",
     "en": "baguette"
    },
    {
     "id": "couteau",
     "word": "couteau",
     "end": "eau",
     "art": "le",
     "en": "knife"
    },
    {
     "id": "piscine",
     "word": "piscine",
     "end": "ine",
     "art": "la",
     "en": "swimming pool (inflatable)"
    },
    {
     "id": "courgette",
     "word": "courgette",
     "end": "ette",
     "art": "la",
     "en": "zucchini"
    },
    {
     "id": "bagage",
     "word": "bagage",
     "end": "age",
     "art": "le",
     "en": "bag, luggage"
    },
    {
     "id": "farine",
     "word": "farine",
     "end": "ine",
     "art": "la",
     "en": "flour"
    },
    {
     "id": "gateau",
     "word": "gâteau",
     "end": "eau",
     "art": "le",
     "en": "cake"
    }
   ],
   "reveal": "Look what happens when the stall is sorted by the last letters.",
   "bets": {
    "ask": "Four words you may never have met. Place a bet, then see what each one is.",
    "items": [
     {
      "id": "chaussette",
      "word": "chaussette",
      "end": "ette",
      "art": "la",
      "en": "sock"
     },
     {
      "id": "chapeau",
      "word": "chapeau",
      "end": "eau",
      "art": "le",
      "en": "hat"
     },
     {
      "id": "colline",
      "word": "colline",
      "end": "ine",
      "art": "la",
      "en": "hill"
     },
     {
      "id": "nuage",
      "word": "nuage",
      "end": "age",
      "art": "le",
      "en": "cloud"
     }
    ]
   },
   "rebels": {
    "ask": "The endings are good hints, not laws. These three are wanted for breaking them.",
    "items": [
     [
      "la page",
      "page"
     ],
     [
      "la peau",
      "skin"
     ],
     [
      "l'eau",
      "water, a la word"
     ]
    ]
   },
   "end": "The stallholder points at the balcony: « Demandez au perroquet ! » Ask the parrot!",
   "idea": {
    "title": "Listen to the end of the word",
    "rows": [
     [
      "le + -age, -eau",
      "le fromage, le gâteau"
     ],
     [
      "la + -ette, -ine",
      "la baguette, la farine"
     ]
    ],
    "note": "Good hints, with exceptions. Learning the word together with its le or la is still the surest way."
   },
   "course": {
    "chapters": [
     "G-noun-gender",
     "G-definite-articles"
    ],
    "dialogue": {
     "id": "D-A1.07-02",
     "partner": "marchande"
    }
   }
  },
  {
   "id": "perroquet",
   "activity": "sandwich",
   "place": "Le perroquet",
   "placeEn": "The parrot",
   "concept": "Negation with ne … pas",
   "patterns": [
    "manipulable-model",
    "themed-micro-puzzles"
   ],
   "intro": "Coco saw everything. Coco also lies about everything. Contradict him: tap the one word that belongs inside the sandwich.",
   "lies": [
    {
     "tokens": [
      "{Le|La} {chat|chatte}",
      "dort",
      "ici"
     ],
     "tokensEn": [
      "the cat",
      "sleeps",
      "here"
     ],
     "lieEn": "The cat is sleeping here!",
     "verb": 1,
     "ne": "ne",
     "after": [
      "ici"
     ],
     "en": "The cat is not sleeping here.",
     "hint": "Which word is the action?"
    },
    {
     "tokens": [
      "{Il|Elle}",
      "mange",
      "ma salade"
     ],
     "tokensEn": [
      "{he|she}",
      "eats",
      "my salad"
     ],
     "lieEn": "{He|She} is eating my salad!",
     "verb": 1,
     "ne": "ne",
     "after": [
      "ma salade"
     ],
     "en": "The cat is not eating my salad.",
     "hint": "Which word is the action?"
    },
    {
     "tokens": [
      "{Il|Elle}",
      "est",
      "sur le toit"
     ],
     "tokensEn": [
      "{he|she}",
      "is",
      "on the roof"
     ],
     "lieEn": "{He|She} is on the roof!",
     "verb": 1,
     "ne": "n'",
     "after": [
      "sur le toit"
     ],
     "en": "The cat is not on the roof.",
     "note": "Before a vowel, ne squashes down to n'.",
     "hint": "Est is a verb too: is."
    },
    {
     "tokens": [
      "{Il|Elle}",
      "a",
      "une voiture"
     ],
     "tokensEn": [
      "{he|she}",
      "has",
      "a car"
     ],
     "lieEn": "{He|She} has a car!",
     "verb": 1,
     "ne": "n'",
     "after": [
      "de voiture"
     ],
     "en": "The cat does not have a car.",
     "note": "After pas, un and une turn into de.",
     "hint": "Who has what? Find has."
    },
    {
     "tokens": [
      "{Il|Elle}",
      "est",
      "{parti|partie}",
      "à Paris"
     ],
     "tokensEn": [
      "{he|she}",
      "is",
      "gone",
      "to Paris"
     ],
     "lieEn": "{He|She} left for Paris!",
     "verb": 1,
     "ne": "n'",
     "after": [
      "{parti|partie}",
      "à Paris"
     ],
     "en": "The cat did not leave for Paris.",
     "note": "With two verbs, the sandwich holds only the first.",
     "hint": "Two verbs this time. The sandwich closes around the first."
    }
   ],
   "confess": "D'accord, d'accord… {Il|Elle} est {entré|entrée} dans la grande maison.",
   "confessEn": "All right, all right… The cat went into the big house.",
   "dial": {
    "ask": "Now change the bottom slice. The top one stays.",
    "stem": [
     "{Il|Elle}",
     "ne",
     "mange"
    ],
    "options": [
     {
      "w": "pas",
      "tail": "",
      "en": "The cat isn't eating.",
      "mood": "calm",
      "fish": 1
     },
     {
      "w": "jamais",
      "tail": "",
      "en": "The cat never eats.",
      "mood": "shock",
      "fish": 0
     },
     {
      "w": "plus",
      "tail": "",
      "en": "The cat isn't eating anymore. (There is a limit.)",
      "mood": "sleep",
      "fish": 1
     },
     {
      "w": "rien",
      "tail": "",
      "en": "The cat eats nothing.",
      "mood": "sad",
      "fish": 0
     },
     {
      "w": "que",
      "tail": "du saumon",
      "en": "The cat eats only salmon. (That's more like it.)",
      "mood": "smug",
      "fish": 3
     }
    ]
   },
   "idea": {
    "title": "Not is a sandwich",
    "rows": [
     [
      "Il ne dort pas.",
      "ne + verb + pas"
     ],
     [
      "Il n'est pas là.",
      "n' before a vowel"
     ],
     [
      "Il n'a pas de voiture.",
      "un, une become de"
     ],
     [
      "Il n'est pas parti.",
      "two verbs: around the first"
     ]
    ],
    "note": "When speaking, people often drop the ne: « Il dort pas. » Keep it when you write."
   },
   "course": {
    "chapters": [
     "G-negation-basic",
     "G-negative-de",
     "G-negation-extended"
    ]
   }
  },
  {
   "id": "maison",
   "activity": "house",
   "place": "La maison",
   "placeEn": "The house",
   "concept": "Talking about the past with être or avoir",
   "patterns": [
    "mnemonic-scene",
    "explore-rule",
    "active-recall",
    "scaffolded-hints"
   ],
   "intro": "Retrace the cat's afternoon. Pick a move, and the diary writes itself.",
   "moves": {
    "arriver": {
     "from": "rue",
     "to": "porte",
     "aux": "est",
     "fr": "{arrivé|arrivée}",
     "tail": "",
     "en": "arrive",
     "past": "arrived"
    },
    "entrer": {
     "from": "porte",
     "to": "cuisine",
     "aux": "est",
     "fr": "{entré|entrée}",
     "tail": "",
     "en": "go in",
     "past": "went in"
    },
    "manger": {
     "from": "cuisine",
     "to": "cuisine",
     "aux": "a",
     "fr": "mangé",
     "tail": "le gâteau",
     "en": "eat the cake",
     "past": "ate the cake"
    },
    "monter": {
     "from": "cuisine",
     "to": "chambre",
     "aux": "est",
     "fr": "{monté|montée}",
     "tail": "",
     "en": "go up",
     "past": "went up"
    },
    "sortir": {
     "from": "cuisine",
     "to": "jardin",
     "aux": "est",
     "fr": "{sorti|sortie}",
     "tail": "",
     "en": "go out",
     "past": "went out"
    },
    "tomber": {
     "from": "chambre",
     "to": "chambre",
     "aux": "est",
     "fr": "{tombé|tombée}",
     "tail": "",
     "en": "fall",
     "past": "fell"
    },
    "dormir": {
     "from": "chambre",
     "to": "chambre",
     "aux": "a",
     "fr": "dormi",
     "tail": "",
     "en": "sleep",
     "past": "slept"
    },
    "descendre": {
     "from": "chambre",
     "to": "cuisine",
     "aux": "est",
     "fr": "{descendu|descendue}",
     "tail": "",
     "en": "go down",
     "past": "went down"
    },
    "chasser": {
     "from": "jardin",
     "to": "jardin",
     "aux": "a",
     "fr": "chassé",
     "tail": "un papillon",
     "en": "chase a butterfly",
     "past": "chased a butterfly"
    },
    "partir": {
     "from": "jardin",
     "to": "loin",
     "aux": "est",
     "fr": "{parti|partie}",
     "tail": "",
     "en": "leave",
     "past": "left"
    },
    "revenir": {
     "from": "loin",
     "to": "rue",
     "aux": "est",
     "fr": "{revenu|revenue}",
     "tail": "",
     "en": "come back",
     "past": "came back"
    }
   },
   "question": {
    "ask": "Some lines use est, some use a. What do the est lines share?",
    "options": [
     [
      "The cat goes from place to place",
      true,
      "Yes. Coming and going verbs take est, and so do falling, being born and dying."
     ],
     [
      "They are about the kitchen",
      false,
      "Look at the kitchen again: a mangé happened there too."
     ],
     [
      "They took longer",
      false,
      "Falling was very quick, and it still says est."
     ]
    ],
    "more": "Flip chat to chatte: only the est lines change. That is the second secret."
   },
   "dark": {
    "ask": "Lights out. The house is your memory now. Watch the cat, then say what it did.",
    "rounds": [
     {
      "move": "monter",
      "distract": [
       "{descendu|descendue}",
       "dormi"
      ]
     },
     {
      "move": "tomber",
      "distract": [
       "{monté|montée}",
       "{resté|restée}"
      ]
     },
     {
      "move": "manger",
      "distract": [
       "{sorti|sortie}",
       "dormi"
      ]
     },
     {
      "move": "sortir",
      "distract": [
       "{entré|entrée}",
       "{monté|montée}"
      ]
     },
     {
      "move": "partir",
      "distract": [
       "{revenu|revenue}",
       "chassé"
      ]
     }
    ],
    "hints": [
     "Is the cat changing place, or doing something to something?",
     "Changing place takes est. Eating, sleeping and chasing take a."
    ],
    "also": [
     [
      "{resté|restée}",
      "stayed"
     ]
    ]
   },
   "end": "Muddy paw prints lead back out to the street. It's getting dark.",
   "idea": {
    "title": "The house of être",
    "rows": [
     [
      "{Il|Elle} est {monté|montée}",
      "moving in, out, up, down, away: est"
     ],
     [
      "{Il|Elle} a mangé",
      "most other verbs: a"
     ],
     [
      "monté → montée",
      "with être, the ending follows the cat"
     ]
    ],
    "note": "Also in the house: aller, venir, rester, naître, mourir. Not in it: marcher and courir, which take avoir."
   },
   "course": {
    "chapters": [
     "G-pc-etre-intro",
     "G-pc-auxiliary",
     "G-pc-participle-agreement"
    ],
    "dialogue": {
     "id": "D-A1.11-01",
     "partner": "facteur"
    }
   }
  },
  {
   "id": "enquete",
   "activity": "windows",
   "place": "La nuit",
   "placeEn": "The night search",
   "concept": "Reading clues that use everything so far",
   "patterns": [
    "themed-micro-puzzles",
    "contextual-reading",
    "scaffolded-hints"
   ],
   "intro": "Twelve windows, one cat. Read what the neighbors say, close the shutters you can rule out, then knock.",
   "clues": [
    {
     "who": "serveur",
     "name": "Le serveur",
     "fr": "{Il|Elle} est {monté|montée}. Je suis sûr !",
     "en": "The cat went up. I'm sure!"
    },
    {
     "who": "marchande",
     "name": "La marchande",
     "fr": "{Il|Elle} n'est pas au premier étage.",
     "en": "The cat is not on the first floor."
    },
    {
     "who": "coco",
     "name": "Coco",
     "fr": "{Il|Elle} est au troisième étage ! Au troisième !",
     "en": "The cat is on the third floor! The third!"
    },
    {
     "who": "facteur",
     "name": "Le facteur",
     "fr": "La fenêtre a des volets bleus.",
     "en": "The window has blue shutters."
    },
    {
     "who": "colette",
     "name": "Colette",
     "fr": "{Il|Elle} aime les fleurs, mais {il|elle} n'aime pas la musique.",
     "en": "The cat likes flowers, but doesn't like music."
    }
   ],
   "hints": [
    "Coco always lies. What does that tell you about the third floor?",
    "In France the ground floor is le rez-de-chaussée. The first floor is one flight up.",
    "So: second floor, blue shutters, flowers, and no music."
   ],
   "wrong": {
    "floor1": "Ah non ! Ici, c'est le premier étage.",
    "floor1En": "Oh no! This is the first floor.",
    "floor3": "Le troisième étage ? C'est Coco qui a dit ça ?",
    "floor3En": "The third floor? Did Coco say that?",
    "music": "Pardon ? Je n'entends rien, j'écoute de la musique !",
    "musicEn": "Sorry? I can't hear anything, I'm listening to music!",
    "red": "Mes volets sont rouges. Regardez bien !",
    "redEn": "My shutters are red. Look closely!",
    "nofleurs": "Des fleurs ? Je n'ai pas de fleurs.",
    "nofleursEn": "Flowers? I don't have any flowers."
   },
   "found": "{nom} est là ! Sur le lit, entre deux coussins, à côté d'un saumon.",
   "foundEn": "{nom} is here! On the bed, between two cushions, next to a salmon.",
   "retell": {
    "ask": "Colette calls: « Qu'est-ce qui s'est passé ? » What happened? Tell the story in order.",
    "slots": [
     "D'abord,",
     "Ensuite,",
     "Puis,",
     "Enfin,"
    ],
    "slotsEn": [
     "First,",
     "Next,",
     "Then,",
     "Finally,"
    ],
    "lines": [
     [
      "{il|elle} est {sorti|sortie} par la fenêtre.",
      "{he|she} went out through the window."
     ],
     [
      "{il|elle} a mangé un saumon au café.",
      "{he|she} ate a salmon at the café."
     ],
     [
      "{il|elle} est {entré|entrée} dans la grande maison.",
      "{he|she} went into the big house."
     ],
     [
      "{il|elle} est {monté|montée} au deuxième étage.",
      "{he|she} went up to the second floor."
     ]
    ],
    "end": "« Quel appétit ! » says Colette. What an appetite!"
   },
   "idea": {
    "title": "Floors, and little story words",
    "rows": [
     [
      "le rez-de-chaussée",
      "ground floor"
     ],
     [
      "le premier étage",
      "one flight up"
     ],
     [
      "d'abord, ensuite, puis, enfin",
      "first, next, then, finally"
     ]
    ],
    "note": "What Americans call the third floor is le deuxième étage."
   },
   "course": {
    "chapters": [
     "G-dates-ordinals",
     "G-sequence-a1"
    ]
   }
  }
 ],
 "cards": [
  {
   "id": "sur",
   "fr": "sur",
   "en": "on",
   "hook": "On the SURface.",
   "eg": "sur la table",
   "egEn": "on the table"
  },
  {
   "id": "sous",
   "fr": "sous",
   "en": "under",
   "hook": "A SOUS-marin is a submarine: under the sea.",
   "eg": "sous la table",
   "egEn": "under the table"
  },
  {
   "id": "dans",
   "fr": "dans",
   "en": "in",
   "hook": "A DANcer in a music box.",
   "eg": "dans la boîte",
   "egEn": "in the box"
  },
  {
   "id": "devant",
   "fr": "devant",
   "en": "in front of",
   "hook": "There is always a VAN parked in front: de-VAN-t.",
   "eg": "devant le canapé",
   "egEn": "in front of the sofa"
  },
  {
   "id": "derriere",
   "fr": "derrière",
   "en": "behind",
   "hook": "Your derrière is, after all, behind you.",
   "eg": "derrière le canapé",
   "egEn": "behind the sofa"
  },
  {
   "id": "entre",
   "fr": "entre",
   "en": "between",
   "hook": "An ENTREcôte is the steak cut from between the ribs.",
   "eg": "entre le canapé et la table",
   "egEn": "between the sofa and the table"
  },
  {
   "id": "acote",
   "fr": "à côté de",
   "en": "next to",
   "hook": "Côté means side: at the side of.",
   "eg": "à côté de la boîte",
   "egEn": "next to the box"
  },
  {
   "id": "nepas",
   "fr": "ne … pas",
   "en": "not",
   "hook": "Two slices of bread with the verb inside.",
   "eg": "Il ne dort pas.",
   "egEn": "He isn't sleeping."
  },
  {
   "id": "etre",
   "fr": "il est monté",
   "en": "he went up",
   "hook": "Picture the house. Coming, going, up, down: est.",
   "eg": "elle est montée",
   "egEn": "she went up"
  },
  {
   "id": "ette",
   "fr": "la baguette",
   "en": "the baguette",
   "hook": "Words in -ette love la.",
   "eg": "la courgette",
   "egEn": "the zucchini"
  },
  {
   "id": "petite",
   "fr": "petit, petite",
   "en": "small, for un chat and une chatte",
   "hook": "The e wakes up the sleeping t.",
   "eg": "une petite chatte",
   "egEn": "a small female cat"
  },
  {
   "id": "voudrais",
   "fr": "je voudrais",
   "en": "I would like",
   "hook": "Say WOULD with a French v: VOUD-rais.",
   "eg": "Je voudrais un café.",
   "egEn": "I would like a coffee."
  }
 ],
 "cheatsheet": {
  "title": "Au café",
  "sections": [
   [
    "Pour commencer",
    [
     {
      "phrase": "F-greeting-basic-P01"
     }
    ]
   ],
   [
    "Pour commander",
    [
     {
      "phrase": "F-order-food-P01"
     },
     {
      "phrase": "F-ask-ingredients-P03"
     }
    ]
   ],
   [
    "Pour payer",
    [
     {
      "phrase": "F-ask-price-P01"
     },
     {
      "phrase": "F-request-bill-P01"
     },
     {
      "phrase": "F-request-bill-P02"
     }
    ]
   ],
   [
    "Pour chercher un chat",
    [
     [
      "Je cherche mon chat.",
      "I'm looking for my cat."
     ],
     [
      "Vous avez vu ce chat ?",
      "Have you seen this cat?"
     ]
    ]
   ],
   [
    "Pour partir",
    [
     {
      "phrase": "F-goodbye-P01"
     }
    ]
   ]
  ]
 },
 "pocketCards": [
  "PC-01",
  "PC-02",
  "PC-03",
  "PC-04",
  "PC-05",
  "PC-06",
  "PC-07",
  "PC-08",
  "PC-09",
  "PC-10"
 ]
}, "le-chat-et-la-lune": {
 "id": "le-chat-et-la-lune",
 "status": "story draft",
 "title": "{Le chat|La chatte} et la lune",
 "titleEn": "The cat and the moon",
 "level": "A1",
 "about": "A seven-page picture book in the present tense. Each word group gives its French, its English, the curriculum word it comes from, and sometimes the part of the picture it names. Pictures are drawn in book.js by scene name.",
 "notation": "{a|b} means a for un chat and b for une chatte.",
 "concept": "Reading a whole story in the present tense",
 "pages": [
  {
   "scene": "fenetre",
   "lines": [
    {
     "en": "It's night.",
     "words": [
      [
       "C'est",
       "it's",
       "être"
      ],
      [
       "la nuit.",
       "the night",
       "nuit",
       "ciel"
      ]
     ]
    },
    {
     "en": "The cat looks out the window.",
     "words": [
      [
       "{Le chat|La chatte}",
       "the cat",
       "chat",
       "chat"
      ],
      [
       "regarde",
       "is looking",
       "regarder"
      ],
      [
       "par",
       "through",
       "par"
      ],
      [
       "la fenêtre.",
       "the window",
       "fenêtre",
       "fenetre"
      ]
     ]
    }
   ],
   "tags": {
    "ciel": [
     "la nuit",
     "the night"
    ],
    "lune": [
     "la lune",
     "the moon"
    ],
    "fenetre": [
     "la fenêtre",
     "the window"
    ],
    "lampe": [
     "la lampe",
     "the lamp"
    ],
    "chat": [
     "{le chat|la chatte}",
     "the cat"
    ]
   }
  },
  {
   "scene": "ciel",
   "lines": [
    {
     "en": "In the sky, there is a big cheese!",
     "words": [
      [
       "Dans",
       "in",
       "dans"
      ],
      [
       "le ciel,",
       "the sky",
       "ciel",
       "ciel"
      ],
      [
       "il y a",
       "there is",
       "il y a"
      ],
      [
       "un grand",
       "a big",
       "grand"
      ],
      [
       "fromage !",
       "cheese",
       "fromage",
       "lune"
      ]
     ]
    }
   ],
   "tags": {
    "ciel": [
     "le ciel",
     "the sky"
    ],
    "etoile": [
     "une étoile",
     "a star"
    ],
    "nuage": [
     "un nuage",
     "a cloud"
    ],
    "lune": [
     "la lune",
     "the moon"
    ],
    "chat": [
     "{le chat|la chatte}",
     "the cat"
    ]
   }
  },
  {
   "scene": "toit",
   "lines": [
    {
     "en": "The cat is hungry. {He|She} climbs onto the roof.",
     "words": [
      [
       "{Le chat|La chatte}",
       "the cat",
       "chat",
       "chat"
      ],
      [
       "a faim.",
       "is hungry (has hunger)",
       "avoir"
      ],
      [
       "{Il|Elle}",
       "{he|she}",
       "il"
      ],
      [
       "monte",
       "goes up",
       "monter"
      ],
      [
       "sur",
       "on, onto",
       "sur"
      ],
      [
       "le toit.",
       "the roof",
       "toit",
       "toit"
      ]
     ]
    },
    {
     "en": "But the cheese is too far away.",
     "words": [
      [
       "Mais",
       "but",
       "mais"
      ],
      [
       "le fromage",
       "the cheese",
       "fromage",
       "lune"
      ],
      [
       "est",
       "is",
       "être"
      ],
      [
       "trop loin.",
       "too far away",
       "loin"
      ]
     ]
    }
   ],
   "tags": {
    "ciel": [
     "le ciel",
     "the sky"
    ],
    "lune": [
     "la lune",
     "the moon"
    ],
    "toit": [
     "le toit",
     "the roof"
    ],
    "chat": [
     "{le chat|la chatte}",
     "the cat"
    ]
   }
  },
  {
   "scene": "rue",
   "lines": [
    {
     "en": "The cat goes down to the street.",
     "words": [
      [
       "{Le chat|La chatte}",
       "the cat",
       "chat",
       "chat"
      ],
      [
       "descend",
       "goes down",
       "descendre"
      ],
      [
       "dans",
       "in, into",
       "dans"
      ],
      [
       "la rue.",
       "the street",
       "rue",
       "rue"
      ]
     ]
    },
    {
     "en": "Oh! The cheese is in the water!",
     "words": [
      [
       "Oh !",
       "oh!",
       ""
      ],
      [
       "Le fromage",
       "the cheese",
       "fromage",
       "reflet"
      ],
      [
       "est",
       "is",
       "être"
      ],
      [
       "dans",
       "in",
       "dans"
      ],
      [
       "l'eau !",
       "the water",
       "eau",
       "eau"
      ]
     ]
    }
   ],
   "tags": {
    "ciel": [
     "le ciel",
     "the sky"
    ],
    "maison": [
     "une maison",
     "a house"
    ],
    "rue": [
     "la rue",
     "the street"
    ],
    "lampe": [
     "la lampe",
     "the lamp"
    ],
    "eau": [
     "l'eau",
     "the water"
    ],
    "reflet": [
     "la lune, dans l'eau",
     "the moon, in the water"
    ],
    "chat": [
     "{le chat|la chatte}",
     "the cat"
    ]
   }
  },
  {
   "scene": "plouf",
   "lines": [
    {
     "en": "Splash! The water is cold.",
     "words": [
      [
       "Plouf !",
       "splash!",
       ""
      ],
      [
       "L'eau",
       "the water",
       "eau",
       "eau"
      ],
      [
       "est",
       "is",
       "être"
      ],
      [
       "froide.",
       "cold",
       "froid"
      ]
     ]
    },
    {
     "en": "And the cheese isn't there.",
     "words": [
      [
       "Et",
       "and",
       "et"
      ],
      [
       "le fromage",
       "the cheese",
       "fromage"
      ],
      [
       "n'est pas",
       "is not",
       "être"
      ],
      [
       "là.",
       "there",
       "là"
      ]
     ]
    }
   ],
   "tags": {
    "ciel": [
     "le ciel",
     "the sky"
    ],
    "lune": [
     "la lune",
     "the moon"
    ],
    "eau": [
     "l'eau",
     "the water"
    ],
    "chat": [
     "{le chat|la chatte}",
     "the cat"
    ]
   }
  },
  {
   "scene": "maison",
   "lines": [
    {
     "en": "The cat goes home. {He|She} is sad.",
     "words": [
      [
       "{Le chat|La chatte}",
       "the cat",
       "chat",
       "chat"
      ],
      [
       "rentre",
       "goes back",
       "rentrer"
      ],
      [
       "à la maison.",
       "home (to the house)",
       "maison"
      ],
      [
       "{Il|Elle}",
       "{he|she}",
       "il"
      ],
      [
       "est",
       "is",
       "être"
      ],
      [
       "triste.",
       "sad",
       "triste"
      ]
     ]
    },
    {
     "en": "On the table, there is a small cheese.",
     "words": [
      [
       "Sur",
       "on",
       "sur"
      ],
      [
       "la table,",
       "the table",
       "table",
       "table"
      ],
      [
       "il y a",
       "there is",
       "il y a"
      ],
      [
       "un petit",
       "a small",
       "petit"
      ],
      [
       "fromage.",
       "cheese",
       "fromage",
       "fromage"
      ]
     ]
    }
   ],
   "tags": {
    "porte": [
     "la porte",
     "the door"
    ],
    "lampe": [
     "la lampe",
     "the lamp"
    ],
    "table": [
     "la table",
     "the table"
    ],
    "fromage": [
     "le fromage",
     "the cheese"
    ],
    "chat": [
     "{le chat|la chatte}",
     "the cat"
    ]
   }
  },
  {
   "scene": "fin",
   "lines": [
    {
     "en": "“You are small,” says the cat.",
     "words": [
      [
       "« Tu es",
       "you are",
       "être"
      ],
      [
       "petit »,",
       "small",
       "petit",
       "fromage"
      ],
      [
       "dit",
       "says",
       "dire"
      ],
      [
       "{le chat|la chatte}.",
       "the cat",
       "chat",
       "chat"
      ]
     ]
    },
    {
     "en": "“But you are here.”",
     "words": [
      [
       "« Mais",
       "but",
       "mais"
      ],
      [
       "tu es",
       "you are",
       "être"
      ],
      [
       "là. »",
       "here",
       "là"
      ]
     ]
    }
   ],
   "tags": {
    "fenetre": [
     "la fenêtre",
     "the window"
    ],
    "lune": [
     "la lune",
     "the moon"
    ],
    "table": [
     "la table",
     "the table"
    ],
    "fromage": [
     "le fromage",
     "the cheese"
    ],
    "chat": [
     "{le chat|la chatte}",
     "the cat"
    ]
   }
  }
 ],
 "end": "The cat never finds out that the big cheese is called la lune. But you know."
} };
