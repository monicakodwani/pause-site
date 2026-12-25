// Generated from curricula/puzzles/puzzle-room.json. Do not edit.
window.PUZZLE_ROOM = {
 "id": "puzzle-room",
 "note": "Each game has a goal and a few rounds that get harder. 'learn' is the idea shown after a round is solved. In the dinner party, 'is' holds the rule behind each clue, so the wording can be changed or translated without touching the puzzle.",
 "games": {
  "party": {
   "title": "The dinner party",
   "blurb": "Everyone is fussy about where they sit. Read the clues and seat them all.",
   "goal": "Tap a guest, then a chair. Clues tick themselves off as you get them right.",
   "names": {
    "fox": "Fox",
    "owl": "Owl",
    "bear": "Bear",
    "goose": "Goose",
    "rabbit": "Rabbit",
    "cat": "Pip the cat",
    "frog": "Frog",
    "goat": "Goat"
   },
   "rounds": [
    {
     "name": "Four for soup",
     "columns": 2,
     "guests": [
      "fox",
      "owl",
      "bear",
      "goose"
     ],
     "clues": [
      {
       "text": "Owl is always cold and wants the fireplace side.",
       "is": [
        [
         "fire",
         "owl"
        ]
       ]
      },
      {
       "text": "Owl also wants to be at the window end, to watch for mice.",
       "is": [
        [
         "window",
         "owl"
        ]
       ]
      },
      {
       "text": "Bear only talks to Owl, so sits straight across from Owl.",
       "is": [
        [
         "opposite",
         "bear",
         "owl"
        ]
       ]
      },
      {
       "text": "Goose shares bread with Bear, side by side.",
       "is": [
        [
         "beside",
         "goose",
         "bear"
        ]
       ]
      }
     ],
     "learn": "Fox had no clue at all. Whoever is left takes the last chair."
    },
    {
     "name": "Six for supper",
     "columns": 3,
     "guests": [
      "fox",
      "owl",
      "bear",
      "goose",
      "rabbit",
      "cat"
     ],
     "clues": [
      {
       "text": "Fox likes attention: a middle chair, fire behind.",
       "is": [
        [
         "middle",
         "fox"
        ],
        [
         "fire",
         "fox"
        ]
       ]
      },
      {
       "text": "Owl and Bear sit across from each other. They have an old argument to finish.",
       "is": [
        [
         "opposite",
         "owl",
         "bear"
        ]
       ]
      },
      {
       "text": "Rabbit sits between Pip and Bear.",
       "is": [
        [
         "beside",
         "rabbit",
         "cat"
        ],
        [
         "beside",
         "rabbit",
         "bear"
        ]
       ]
      },
      {
       "text": "Pip needs the window end. Birds.",
       "is": [
        [
         "window",
         "cat"
        ]
       ]
      }
     ],
     "learn": "The most useful clue is often not the first one. Look for the clue with the fewest ways to be true."
    },
    {
     "name": "The whole neighborhood",
     "columns": 4,
     "guests": [
      "fox",
      "owl",
      "bear",
      "goose",
      "rabbit",
      "cat",
      "frog",
      "goat"
     ],
     "clues": [
      {
       "text": "Fox is at the door end, in case it's time to leave quickly.",
       "is": [
        [
         "door",
         "fox"
        ]
       ]
      },
      {
       "text": "Goat sits across from Fox and sees everything. Goat has the fire side.",
       "is": [
        [
         "opposite",
         "goat",
         "fox"
        ],
        [
         "fire",
         "goat"
        ]
       ]
      },
      {
       "text": "Goose is on Goat's side of the table, but not beside Goat.",
       "is": [
        [
         "sameSide",
         "goose",
         "goat"
        ],
        [
         "notBeside",
         "goose",
         "goat"
        ]
       ]
      },
      {
       "text": "Pip is straight across from Goose, staring.",
       "is": [
        [
         "opposite",
         "cat",
         "goose"
        ]
       ]
      },
      {
       "text": "Bear sits between Pip and Fox to keep the peace.",
       "is": [
        [
         "beside",
         "bear",
         "cat"
        ],
        [
         "beside",
         "bear",
         "fox"
        ]
       ]
      },
      {
       "text": "Frog and Rabbit are not on the same side. Something about a race.",
       "is": [
        [
         "otherSide",
         "frog",
         "rabbit"
        ]
       ]
      },
      {
       "text": "Rabbit is across from Owl.",
       "is": [
        [
         "opposite",
         "rabbit",
         "owl"
        ]
       ]
      }
     ],
     "learn": "You held several maybes in your head at once. That is the whole art of a logic puzzle."
    }
   ],
   "more": "then a new dinner every night",
   "fresh": [
    {
     "label": "Tonight",
     "daily": true,
     "goal": "Tonight's dinner is the same for everyone who opens it today. Tap a guest, then a chair."
    },
    {
     "label": "Small",
     "columns": 3,
     "goal": "Six guests, new notes. Tap a guest, then a chair."
    },
    {
     "label": "Big",
     "columns": 4,
     "goal": "Eight guests, new notes. Tap a guest, then a chair."
    },
    {
     "label": "One fib",
     "columns": 3,
     "fib": true,
     "goal": "The magpie swapped one note for a fib. Seat everyone so that exactly one note is wrong. Tap a note to mark the one you suspect."
    }
   ],
   "dark": [
    "Who turned out the lights?",
    "Nobody touch the soup.",
    "Was that my foot?",
    "I can see perfectly well."
   ],
   "voice": {
    "fox": [
     "Is there an exit nearby?",
     "I was never here."
    ],
    "owl": [
     "Whoever set this table is a fool.",
     "It is draughty."
    ],
    "bear": [
     "Is that all the soup?",
     "I'll have hers too."
    ],
    "goose": [
     "HONK. Good evening.",
     "Who touched my bread?"
    ],
    "rabbit": [
     "I'm late already.",
     "Is it a carrot course?"
    ],
    "cat": [
     "I sit where I like.",
     "You may pass the fish."
    ],
    "frog": [
     "Waiter, there's NO fly in this.",
     "Green suits this room."
    ],
    "goat": [
     "Lovely napkins. Delicious.",
     "I've eaten the menu."
    ]
   },
   "cheers": "To absent moths!",
   "dinners": {
    "id": "dinners",
    "note": "Words for the dinners that are made up fresh each time. 'one' has a reason for each guest and rule, 'two' has lines for any pair ({a} and {b}), and 'evenings' says what happened after dinner between two guests who sat side by side. Rules are the same words as in puzzle-room.json. Translate the text and the dinners follow.",
    "short": {
     "fox": "Fox",
     "owl": "Owl",
     "bear": "Bear",
     "goose": "Goose",
     "rabbit": "Rabbit",
     "cat": "Pip",
     "frog": "Frog",
     "goat": "Goat"
    },
    "names": [
     "The draughty dinner",
     "The soup incident",
     "A dinner in poor taste",
     "The long goodbye",
     "Fish, again",
     "The polite argument",
     "The birthday nobody mentioned",
     "Supper by accident",
     "The borrowed tablecloth",
     "One bread roll short",
     "The dinner before the storm",
     "A reunion of sorts",
     "The very quiet dessert",
     "Dinner with excuses",
     "The mustard question",
     "Eight o'clock sharp"
    ],
    "one": {
     "fire": {
      "fox": "Fox sits on the fire side. The light does wonders for the tail.",
      "owl": "Owl is on the fire side, being cold and saying so.",
      "bear": "Bear has the fire side, and was asleep by the soup last time.",
      "goose": "Goose insists on the fire side, for the feathers.",
      "rabbit": "Rabbit takes the fire side, with both feet up.",
      "cat": "Pip is on the fire side. Pip was there before the house was.",
      "frog": "Frog tries the fire side tonight and regrets it.",
      "goat": "Goat is on the fire side, near the kindling. For a snack."
     },
     "cool": {
      "fox": "Fox stays away from the fire side. Sparks.",
      "owl": "Owl is not on the fire side, and has written a letter about it.",
      "bear": "Bear is not on the fire side. Bear is already wearing a bear.",
      "goose": "Goose won't sit on the fire side. Goose has seen the cookbook.",
      "rabbit": "Rabbit keeps off the fire side. It makes the ears itch.",
      "cat": "Pip is not on the fire side, out of spite.",
      "frog": "Frog can't sit on the fire side. Frog would dry out.",
      "goat": "Goat is banned from the fire side after last time."
     },
     "window": {
      "fox": "Fox is at the window end, watching the henhouse. For its safety.",
      "owl": "Owl has the window end and a clear view of the mice.",
      "bear": "Bear is at the window end, because that's where the pie cools.",
      "goose": "Goose is at the window end, honking at passers-by.",
      "rabbit": "Rabbit takes the window end, to see who's coming.",
      "cat": "Pip needs the window end. Birds.",
      "frog": "Frog is at the window end, hoping for rain.",
      "goat": "Goat is at the window end. The curtains are delicious."
     },
     "door": {
      "fox": "Fox is at the door end, coat still on.",
      "owl": "Owl sits at the door end and checks the invitations.",
      "bear": "Bear is at the door end. Nobody else got past Bear.",
      "goose": "Goose is at the door end, and nobody leaves without a honk.",
      "rabbit": "Rabbit is at the door end, already late for something else.",
      "cat": "Pip is at the door end, wanting out. Then in. Then out.",
      "frog": "Frog is at the door end, near the puddle.",
      "goat": "Goat is at the door end, eating the doormat."
     },
     "middle": {
      "fox": "Fox is not at either end. An audience works best on both sides.",
      "owl": "Owl is not at either end, and can correct everybody from there.",
      "bear": "Bear is not at either end. All the dishes pass by.",
      "goose": "Goose is not at either end. Goose wants to be asked things.",
      "rabbit": "Rabbit is not at either end. Too exposed.",
      "cat": "Pip is not at either end, and is mostly on the table.",
      "frog": "Frog is not at either end, beside the finger bowls.",
      "goat": "Goat is not at either end. The flowers are in the middle."
     }
    },
    "two": {
     "opposite": [
      "{a} sits straight across from {b}, to keep an eye on things.",
      "{a} and {b} are straight across from each other. They play footsie. Badly.",
      "{a} is straight across from {b}. They're having a staring contest.",
      "Straight across from {b}: {a}, telling the same story again.",
      "{a} wants to sit straight across from {b}, and pass the salt very slowly."
     ],
     "beside": [
      "{a} sits right beside {b}. They share a napkin.",
      "{a} and {b} are side by side, whispering.",
      "{a} is next to {b}, who owes {a} a favor.",
      "{a} sits next to {b} and steals the crusts.",
      "Side by side: {a} and {b}. They arrived together and won't say why."
     ],
     "notBeside": [
      "{a} won't sit next to {b}. There was a boat involved.",
      "Don't put {a} next to {b}. The elbows.",
      "{a} and {b} are not side by side. It's better for the plates.",
      "{a} is not next to {b}, who hums.",
      "Not side by side, please: {a} and {b}. Remember the trifle."
     ],
     "sameSide": [
      "{a} and {b} are on the same side of the table, and of most arguments.",
      "{a} is on the same side of the table as {b}. They like the same draught.",
      "{a} and {b} share a side of the table, so neither has to look at the other."
     ],
     "otherSide": [
      "{a} and {b} are not on the same side of the table. Something about a race.",
      "{a} wants the whole table between them: {b} is on the other side.",
      "{a} is on the other side of the table from {b}, out of reach."
     ],
     "notOpposite": [
      "{a} is not straight across from {b}. The chewing.",
      "{a} can't sit straight across from {b} without laughing.",
      "{a} and {b} are not straight across from each other. Too many questions."
     ]
    },
    "evenings": {
     "bear+cat": "Pip fell asleep in Bear's lap. Bear hasn't moved since.",
     "bear+fox": "Fox taught Bear a card game. Fox now owns Bear's hat.",
     "bear+frog": "Bear mistook Frog for a lime. They're laughing about it now.",
     "bear+goat": "Bear and Goat finished the soup, then the bowls.",
     "bear+goose": "Goose told Bear a secret. Bear told the soup.",
     "bear+owl": "Bear and Owl settled their old argument and began a new one.",
     "bear+rabbit": "Rabbit borrowed Bear's coat and got lost in it until dessert.",
     "cat+fox": "Pip and Fox agreed that neither had touched the cheese.",
     "cat+frog": "Pip put one paw on Frog, very gently, for an hour.",
     "cat+goat": "Goat ate the tablecloth from one end. Pip was asleep on the other.",
     "cat+goose": "Pip knocked over nine glasses, looking Goose in the eye each time.",
     "cat+owl": "Pip and Owl discussed mice until the candles gave out.",
     "cat+rabbit": "Rabbit dared Pip to a race. Pip declined to begin.",
     "fox+frog": "Fox asked Frog for the recipe. Frog hopped it.",
     "fox+goat": "Goat ate Fox's alibi.",
     "fox+goose": "Fox walked Goose home. Goose brought an umbrella and a witness.",
     "fox+owl": "Owl asked Fox eleven questions. Fox answered a different eleven.",
     "fox+rabbit": "Fox and Rabbit left by separate windows.",
     "frog+goat": "Frog sang. Goat ate the sheet music. Everyone thanked Goat.",
     "frog+goose": "Goose and Frog sang a duet. The neighbors moved.",
     "frog+owl": "Owl explained ponds to Frog for forty minutes.",
     "frog+rabbit": "Frog and Rabbit had a jumping contest. The ceiling won.",
     "goat+goose": "Goose made a speech. Goat ate the second page, which helped.",
     "goat+owl": "Owl read a poem. Goat had it for dessert.",
     "goat+rabbit": "Goat and Rabbit split the last carrot with a ruler.",
     "goose+owl": "Goose and Owl corrected each other's grammar until one.",
     "goose+rabbit": "Rabbit said goodnight at nine. Goose was still saying it at eleven.",
     "owl+rabbit": "Rabbit left in a hurry with Owl's glasses on."
    }
   }
  },
  "river": {
   "title": "The ferry",
   "blurb": "Get everyone across the river without anybody being eaten.",
   "goal": "Tap a passenger to hop in or out of the boat. Then row.",
   "rounds": [
    {
     "name": "The awkward trio",
     "rower": true,
     "seats": 1,
     "who": [
      "fox",
      "goose",
      "corn"
     ],
     "eats": [
      [
       "fox",
       "goose"
      ],
      [
       "goose",
       "corn"
      ]
     ],
     "rule": "The boat has room for you and one passenger. Left alone, Fox eats Goose, and Goose eats the corn.",
     "learn": "Going backwards was the way forwards: somebody had to make the trip twice."
    },
    {
     "name": "Cats and mice",
     "rower": false,
     "seats": 2,
     "who": [
      "cat",
      "cat",
      "mouse",
      "mouse"
     ],
     "outnumber": [
      "cat",
      "mouse"
     ],
     "rule": "No ferryman tonight, so they row themselves: one or two in the boat. If cats outnumber mice on a bank, the mice are supper. A bank with no mice is fine.",
     "learn": "Someone always has to bring the boat back. Choosing who is most of the puzzle."
    },
    {
     "name": "Three of each",
     "rower": false,
     "seats": 2,
     "who": [
      "cat",
      "cat",
      "cat",
      "mouse",
      "mouse",
      "mouse"
     ],
     "outnumber": [
      "cat",
      "mouse"
     ],
     "rule": "The same rule with three cats and three mice. This one is famous for making people swear.",
     "learn": "People have been stuck on versions of this one for over a thousand years."
    }
   ],
   "voice": {
    "fox": [
     "After you, Goose."
    ],
    "goose": [
     "I don't trust that fox."
    ],
    "corn": [
     "..."
    ],
    "cat": [
     "We're all friends here.",
     "Purely a social visit."
    ],
    "mouse": [
     "Count them again, please.",
     "Why is it licking its lips?"
    ]
   }
  },
  "frogs": {
   "title": "Frog swap",
   "blurb": "Two families want to trade sides. Nobody will turn around.",
   "goal": "Swap the two sides. Tap a frog: it hops forward onto an empty pad, or leaps over one frog of the other color.",
   "rounds": [
    {
     "name": "Two and two",
     "left": 2,
     "right": 2,
     "learn": "The trick is to keep the colors alternating. Two of the same side by side in the middle is a traffic jam."
    },
    {
     "name": "Two and three",
     "left": 2,
     "right": 3,
     "learn": "It works with uneven families too. Leap when you can, step when you must."
    },
    {
     "name": "Three and three",
     "left": 3,
     "right": 3,
     "learn": "Fifteen hops, and not one spare. There is no slower way to do it."
    },
    {
     "name": "Four and four",
     "left": 4,
     "right": 4,
     "learn": "Same rhythm, just longer. That is what finding the pattern buys you."
    }
   ],
   "voice": {
    "no": [
     "I don't do reverse.",
     "Not budging.",
     "There's a frog in my way."
    ],
    "won": [
     "Same time tomorrow?"
    ]
   }
  },
  "potions": {
   "title": "The potion shop",
   "blurb": "Exact amounts, unmarked jugs and an impatient witch.",
   "goal": "Tap where to pour from, then where to pour to. Pouring stops when one is empty or the other is full.",
   "rounds": [
    {
     "name": "Sleeping draught",
     "sizes": [
      5,
      3
     ],
     "start": [
      0,
      0
     ],
     "want": [
      4
     ],
     "tap": true,
     "order": "The witch wants exactly 4 cups in one jug. You have a 5 and a 3.",
     "learn": "A small jug that's already part full measures a new amount: 5 take away 1 is 4."
    },
    {
     "name": "Moon tonic",
     "sizes": [
      8,
      5
     ],
     "start": [
      0,
      0
     ],
     "want": [
      6
     ],
     "tap": true,
     "order": "Now exactly 6 cups, from an 8 and a 5.",
     "learn": "Keep pouring the same way round and new amounts keep turning up."
    },
    {
     "name": "The shared bottle",
     "sizes": [
      8,
      5,
      3
     ],
     "start": [
      8,
      0,
      0
     ],
     "want": [
      4,
      4
     ],
     "tap": false,
     "order": "The barrel has run dry. Split this full 8 into two equal 4s, without spilling a drop.",
     "learn": "This is a riddle from the Middle Ages, and it still takes seven pours."
    },
    {
     "name": "The big order",
     "sizes": [
      9,
      4
     ],
     "start": [
      0,
      0
     ],
     "want": [
      6
     ],
     "tap": true,
     "order": "Exactly 6 cups, from a 9 and a 4. Take a breath.",
     "learn": "A 9 and a 4 can measure every whole number up to 9. Any two jugs that share no common factor can do this."
    }
   ],
   "voice": {
    "start": [
     "Exactly. Not roughly.",
     "I haven't got all night."
    ],
    "pour": [
     "Hm.",
     "Careful, that's my good floor.",
     "Drip, drip, drip.",
     "My gran used a teaspoon."
    ],
    "plant": [
     "That plant is going to grow teeth.",
     "Waste not!"
    ],
    "won": [
     "Finally! Perfect."
    ]
   }
  },
  "cake": {
   "title": "The careful baker",
   "blurb": "Move a very tall cake without ever squashing a small layer.",
   "goal": "Build the whole cake on the pink stand. Move one layer at a time, and never put a big layer on a smaller one.",
   "rounds": [
    {
     "name": "Three layers",
     "stands": [
      [
       3,
       2,
       1
      ],
      [],
      []
     ],
     "learn": "To free the biggest layer, everything above it has to wait on the spare stand."
    },
    {
     "name": "A helper made a mess",
     "stands": [
      [
       3
      ],
      [
       4,
       1
      ],
      [
       2
      ]
     ],
     "learn": "Work out where the biggest layer goes first, and the rest follows from that."
    },
    {
     "name": "Four layers",
     "stands": [
      [
       4,
       3,
       2,
       1
      ],
      [],
      []
     ],
     "learn": "It is the three-layer cake, one big layer, then the three-layer cake again."
    },
    {
     "name": "The wedding",
     "stands": [
      [
       5,
       4,
       3,
       2,
       1
      ],
      [],
      []
     ],
     "learn": "Each extra layer doubles the work. Sixty-four layers would outlast the sun."
    }
   ],
   "voice": {
    "start": [
     "The bride arrives at noon!"
    ],
    "lift": [
     "Gently!",
     "Knees, not back.",
     "Oh, I can't look."
    ],
    "no": [
     "MY SPONGE!"
    ],
    "won": [
     "It's magnificent. I'm crying."
    ]
   }
  },
  "pip": {
   "title": "Pip and the last fish",
   "blurb": "A cat who plays to win. You can win too, if you spot the trick.",
   "goal": "Take turns with Pip. Take as many fish as you like from one row. Whoever gets the very last fish wins.",
   "rounds": [
    {
     "name": "Two rows",
     "rows": [
      5,
      3
     ],
     "tip": "If you leave two equal rows, you can copy whatever Pip does.",
     "learn": "Leave two equal rows, then copy. Pip never recovers from that."
    },
    {
     "name": "Three rows",
     "rows": [
      1,
      4,
      6
     ],
     "tip": "A row of 1, 2 and 3 together is a trap. Whoever has to move from it loses.",
     "learn": "Rows of 1, 2 and 3 work like a matched pair. So do 1, 4 and 5."
    },
    {
     "name": "The full catch",
     "rows": [
      3,
      5,
      7
     ],
     "tip": "Only a few first moves work, and they are small.",
     "learn": "The game is called Nim. Pip has been playing it since kittenhood."
    }
   ],
   "more": "then three new games against Pip",
   "fresh": [
    {
     "label": "Rotten fish",
     "kind": "rotten",
     "goal": "Same rules, but the last fish has gone off. Take as many as you like from one row, and don't be the one left with the last.",
     "tip": "Play it like the ordinary game until only one row has more than one fish. Then think about how many single fish you leave.",
     "learn": "Almost the same game, with a twist right at the end: leave an odd number of single fish instead of an even one."
    },
    {
     "label": "Sardine tin",
     "kind": "tin",
     "goal": "Pick a sardine. It goes, with everything below it and to its right. The green one at the top left is rotten, so leave it for Pip.",
     "tip": "An L with two arms of the same length is a lovely thing to leave behind.",
     "learn": "This game is called Chomp. From a full tin the first player can always win, but nobody has found a simple rule for how."
    },
    {
     "label": "Washing line",
     "kind": "line",
     "goal": "Take one fish, or two that hang side by side. Whoever takes the last fish wins. Tap a fish, then tap it again or tap its neighbor.",
     "tip": "Gaps matter. Fish with a gap between them can't be taken together, so a clever gap cuts a line in two.",
     "learn": "This game is called Kayles. If you can split the fish into two matching halves, you can copy Pip to the end."
    }
   ],
   "sleepy": [
    "Zzz. What? My turn?",
    "Five more minutes.",
    "*yawn*"
   ],
   "woken": "That woke Pip up. The next one will be harder.",
   "voice": {
    "start": [
     "Mrrp. You first, human."
    ],
    "think": [
     "Hmm.",
     "Interesting. No, wait, boring."
    ],
    "good": [
     "...Where did you learn that?",
     "I meant to let you do that."
    ],
    "bad": [
     "Oh, thank you.",
     "Delicious mistake."
    ],
    "won": [
     "Mine. Always were."
    ],
    "lost": [
     "I wasn't hungry anyway."
    ],
    "yuck": [
     "Bleurgh. You planned that."
    ],
    "gift": [
     "All yours. Enjoy the smell."
    ]
   }
  },
  "stars": {
   "title": "Starlight sudoku",
   "blurb": "Light up a whole night sky, one number at a time.",
   "goal": "Every row, column and box holds each number once. Tap a square, then a number.",
   "rounds": [
    {
     "name": "A small patch of sky",
     "givens": "0102320010200400",
     "answer": "4132324113242413",
     "learn": "Every number was forced. Sudoku never needs a guess."
    },
    {
     "name": "Clear night",
     "givens": "250048763000060000000150000700820100060030875090070006003000098009300040000700000",
     "answer": "251948763987263514634157982745826139162439875398571426473615298519382647826794351",
     "learn": "Rows, columns and boxes take turns helping each other."
    },
    {
     "name": "New moon",
     "givens": "200050040007000000500600002458200009000700800006000053012874006900502007005030000",
     "answer": "239157648647328915581649732458263179123795864796481253312874596964512387875936421",
     "learn": "When a square is stuck, ask the other question: where can this number go?"
    },
    {
     "name": "Meteor shower",
     "givens": "200000953000043060000060007060009020100730600005008300007002004802070009090080200",
     "answer": "246817953751943862389265417463159728128734695975628341637592184812476539594381276",
     "learn": "Notes are not cheating. They are how the hard ones get solved."
    }
   ],
   "voice": {
    "line": [
     "A constellation!",
     "How bright!",
     "Ooh."
    ]
   }
  },
  "post": {
   "title": "The night post",
   "blurb": "Four old letters, no order. Work out which was written first.",
   "goal": "Peg the letters on the line, first written to last. Tap a letter, then a peg. The dates hide inside the words.",
   "rounds": [
    {
     "name": "The missing key",
     "letters": [
      {
       "from": "Key receipt",
       "date": "4 March",
       "text": "Received one brass key for the attic studio. The second copy has gone missing."
      },
      {
       "from": "Blue envelope",
       "date": "Wednesday",
       "text": "Yesterday I signed for the attic key. Today it disappeared from the hook."
      },
      {
       "from": "Caretaker’s note",
       "date": "6 March",
       "text": "I found a key under the blue mat this morning and left it with the baker."
      },
      {
       "from": "Bakery slip",
       "date": "Closing time",
       "text": "The caretaker dropped this off two days ago. Please collect it before the shop closes for spring."
      }
     ],
     "learn": "4, 5, 6 and 8 March. The key spent two nights at the bakery."
    },
    {
     "name": "The second sitting",
     "letters": [
      {
       "from": "Appointment card",
       "date": "Ink on linen",
       "text": "Our first portrait sitting is tomorrow, the 12th of June. Bring a dark scarf."
      },
      {
       "from": "Photographer’s book",
       "date": "12 June",
       "text": "First sitting. The camera jammed on the final exposure. We meet again in four days."
      },
      {
       "from": "Telegram",
       "date": "Studio 6",
       "text": "Tomorrow is the second sitting. The camera has been repaired."
      },
      {
       "from": "Proof envelope",
       "date": "17 June",
       "text": "Yesterday’s portrait is the one. The dark scarf was a good idea."
      }
     ],
     "learn": "11, 12, 15 and 17 June. The second sitting happened on the 16th."
    },
    {
     "name": "The vanished platform",
     "letters": [
      {
       "from": "Ticket office",
       "date": "Postmarked 21 October",
       "text": "I am writing three days before the last train. The station will close on the day after that train."
      },
      {
       "from": "Station café",
       "date": "17 October",
       "text": "The last train leaves tomorrow. This is our final supper service."
      },
      {
       "from": "Signal ledger",
       "date": "On shift",
       "text": "The last train pulled away an hour ago. Left the lantern burning."
      },
      {
       "from": "Demolition order",
       "date": "Postmarked 20 October",
       "text": "The station closed yesterday. This morning the platform signs came down."
      }
     ],
     "learn": "15, 17, 18 and 20 October. The first letter was posted last, so never trust a postmark."
    }
   ],
   "voice": {
    "start": [
     "Whooo wrote first?"
    ],
    "wrong": [
     "The dates disagree. Read them again.",
     "Hoo. Not quite."
    ],
    "won": [
     "Case closed. Biscuit?"
    ]
   }
  },
  "magpie": {
   "title": "The magpie",
   "blurb": "Memorize the tray. In the dark, something will go missing.",
   "goal": "Look at the tray for as long as you like. Then blow out the candle.",
   "rounds": [
    {
     "name": "One gone",
     "items": 6,
     "steal": 1,
     "learn": "Making up a silly story that links the objects beats staring at them."
    },
    {
     "name": "A fuller tray",
     "items": 9,
     "steal": 1,
     "learn": "Grouping by color or kind turns nine things into three."
    },
    {
     "name": "Two gone",
     "items": 9,
     "steal": 2,
     "learn": "The empty spots don't help, because the magpie shuffles the tray. Only your list does."
    },
    {
     "name": "The whole collection",
     "items": 12,
     "steal": 2,
     "learn": "Most people hold about four things at once. Groups are how you cheat that."
    }
   ],
   "voice": {
    "start": [
     "Ooh. Shiny."
    ],
    "wrong": [
     "Ha! That's still on the tray, or never was.",
     "Kek kek kek!"
    ],
    "found": [
     "Fine. Have it back."
    ],
    "won": [
     "You're no fun."
    ]
   }
  },
  "eyes": {
   "title": "Don't trust your eyes",
   "blurb": "A rabbit magician and four tricks played on your own brain.",
   "goal": "Move the slider until it looks right to you. Then ask Rabbit to reveal the trick.",
   "rounds": [
    {
     "name": "The two moons",
     "kind": "moons",
     "ask": "Make the right moon look the same size as the left one.",
     "learn": "Big neighbors make a thing look small, and small ones make it look big. The Ebbinghaus illusion."
    },
    {
     "name": "The two wands",
     "kind": "wands",
     "ask": "Make the bottom wand look as long as the top one.",
     "learn": "Arrowheads turned inwards shorten a line, and turned outwards stretch it. The Müller-Lyer illusion."
    },
    {
     "name": "The top hat",
     "kind": "hat",
     "ask": "Make the hat look exactly as tall as its brim is wide.",
     "learn": "Upright things look taller than they are, so most people stop too soon."
    },
    {
     "name": "The two doves",
     "kind": "doves",
     "ask": "Make the right dove look the same grey as the left one.",
     "learn": "Your eye judges a shade by what surrounds it. Dark walls make grey glow."
    }
   ],
   "voice": {
    "start": [
     "Look closely. Or don't."
    ],
    "good": [
     "Remarkable. Are you a camera?"
    ],
    "near": [
     "Close! Your brain only fibbed a little."
    ],
    "far": [
     "Fooled you! It fools everyone."
    ]
   }
  }
 }
};
