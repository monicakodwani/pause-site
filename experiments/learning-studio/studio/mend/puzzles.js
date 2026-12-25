// Generated from curricula/puzzles/mend-the-picture.json. Do not edit.
window.PUZZLES = {
 "id": "mend-the-picture",
 "title": "Mend the picture",
 "goal": "A moth has eaten five holes in this embroidery. Work out what was there and stitch it back.",
 "ending": "All mended. The last hole was the shape of the one who made them.",
 "note": "Letters are thread colours. A dot is a square that stays empty in the puzzle. 'life' is how it moves once it is mended. 'at' is where the hole sits in the big picture, counted in stitches from the top left.",
 "holes": [
  {
   "id": "kite",
   "life": "sway",
   "name": "A kite!",
   "after": "Somebody on that hill is holding the other end.",
   "at": [
    17,
    2
   ],
   "thread": "#e0245e",
   "colors": {
    "a": "#e0245e",
    "b": "#ff7a9c",
    "c": "#ffd23f"
   },
   "rows": [
    ".a.b.",
    "abaab",
    "aacaa",
    ".aaa.",
    "..a.."
   ],
   "steps": [
    {
     "line": "r1",
     "text": "The 5 means five stitches side by side. The glowing row has exactly five squares, so stitch them all. Tap, or drag across."
    },
    {
     "line": "r2",
     "text": "The next row says 5 too. Same again."
    },
    {
     "line": "r0",
     "text": "Numbers on top count downwards. The outside columns wanted 2 and have 2, so their other squares get a dot: leave those empty. Now the glowing row: 1 1 means one stitch, a gap, then one stitch."
    },
    {
     "line": "r3",
     "text": "This row wants 3 together. The dots show where they can't go."
    },
    {
     "line": "r4",
     "text": "One stitch left. Which column on top is still short?"
    }
   ]
  },
  {
   "id": "house",
   "life": "glow",
   "name": "A little house",
   "after": "The door was open the whole time.",
   "at": [
    6,
    10
   ],
   "thread": "#e8562a",
   "colors": {
    "a": "#e8562a",
    "b": "#ffd23f",
    "w": "#fff3e0"
   },
   "rows": [
    "..a..",
    ".aaa.",
    "aaaaa",
    "ww.ww",
    "wb.bw"
   ],
   "tip": "Start with the biggest number, because it has the fewest places to go. A finished number turns pale."
  },
  {
   "id": "boat",
   "life": "bob",
   "name": "A sailing boat",
   "after": "It has somewhere to be.",
   "at": [
    25,
    14
   ],
   "thread": "#7a3fd1",
   "colors": {
    "m": "#5b2a1e",
    "s": "#fff3e0",
    "t": "#ffd23f",
    "h": "#d7263d",
    "k": "#8f1a34"
   },
   "rows": [
    "...m...",
    "...ms..",
    "...mst.",
    "...m...",
    "hhhhhhh",
    ".hhhhh.",
    "..kkk.."
   ],
   "tip": "Here is a trick for when a number doesn't fill the line. Slide this run of 5 all the way left, then all the way right.",
   "slide": {
    "run": 5,
    "of": 7,
    "found": "The three gold squares are covered wherever it goes. You can stitch those before you know the rest."
   }
  },
  {
   "id": "cat",
   "life": "watch",
   "name": "A cat, unimpressed",
   "after": "It saw the whole thing and said nothing.",
   "at": [
    15,
    21
   ],
   "thread": "#2b2350",
   "colors": {
    "k": "#2b2350",
    "y": "#ffd23f",
    "p": "#ff7a9c",
    "g": "#4b3f86"
   },
   "rows": [
    ".k..k...",
    ".kkkk...",
    ".ykyk..k",
    ".kpkk..k",
    "..kkkk.k",
    "..kkkkkk",
    "..kgkkk.",
    "..kgkkk."
   ],
   "tip": "No new rules. When you get stuck, look across at the other direction: a row often settles a column."
  },
  {
   "id": "moth",
   "life": "flap",
   "name": "The moth",
   "after": "Well. That explains the holes.",
   "at": [
    36,
    1
   ],
   "thread": "#0f7c83",
   "colors": {
    "n": "#5b2a1e",
    "o": "#ff9f1c",
    "y": "#ffe08a",
    "r": "#d7263d",
    "v": "#7a3fd1"
   },
   "rows": [
    "..nn..nn..",
    "...n..n...",
    "oo..nn..oo",
    "oyoonnooyo",
    "oyvonnovyo",
    ".ooonnooo.",
    "..ornnro..",
    ".orrnnrro.",
    ".orr..rro.",
    "..o....o.."
   ],
   "tip": "The big one. The long numbers near the middle are a good way in."
  }
 ]
};
