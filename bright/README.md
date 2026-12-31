# The bright version

A second look for the map, after the [quiz](https://github.com/matterdump/philquiz): cream or violet page, thick dark outlines, keys that press down, brighter streams, a Badges button that fills up, and confetti. It lives on the branch `bright-version` and isn't live.

It is a layer over the map, not a copy of it. `index.html` is the same as on `main` except for one line, just before `</head>`, that loads:

| File | What it does |
|---|---|
| `bright.css` | All of the look |
| `bright.js` | Brighter stream colours and edges, the faces in people's profiles, the count on the Badges button, and confetti |
| `portraits/` | The quiz's portraits and emojis. Fetched only when somebody is about to be picked |

**The pictures are the map's own.** Nothing here redraws, swaps or recolours one. Only the stream colour behind them, which also fills their cut-outs, gets brighter.

- **To put it live:** merge `bright-version` into `main`.
- **To take it off again:** delete the line that starts `<!-- bright version` in `index.html`.
- **To bring in changes from `main`:** merge `main` into the branch. Only that one line can clash.
- **To change a stream's colour:** the list `BRIGHT` in `bright.js`. The colour in `index.html` is on the left.

## Faces

Pick somebody, and their portrait from the quiz turns up in the box as a coin, with their emoji on the back, and as a pin over their name on the map. Tap the coin to turn it. Someone with no portrait has only the emoji, and someone who isn't in the quiz has their initial.

**When portraits or emojis change in the quiz**, run this and commit what it changes:

    python3 bright/portraits/refresh.py

It takes them from the main branch of `matterdump/philquiz`, or from a folder: `python3 bright/portraits/refresh.py ../philquiz`. It also says who is in the quiz but not on the map. Run it as well when somebody is added to the map or renamed. Never edit `people.js`, `faces.js` or `moves.css` by hand.

The poster (`tools/poster/`) and printing keep the plain look. Someone who asks for less motion gets no confetti or springing.
