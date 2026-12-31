# The bright look

The map's look since December 31, 2026, after the [quiz](https://github.com/matterdump/philquiz): cream or violet page, thick dark outlines, keys that press down, brighter streams, a Badges button that fills up, and confetti.

It is a layer over the map, not a copy of it. One line in `index.html`, just before `</head>`, loads it. Without that line the map is as plain as it was before:

| File | What it does |
|---|---|
| `bright.css` | All of the look |
| `bright.js` | Brighter stream colours, edges and spots, the faces in people's profiles, the count on the Badges button, and confetti |
| `portraits/` | The quiz's portraits and emojis. Fetched only when somebody is about to be picked |

**The pictures are the map's own**, drawn in `tools/icons/` to go with these colours. Nothing here redraws, swaps or recolours one.

- **To take it off:** delete the line that starts `<!-- bright version` in `index.html`.
- **To change a stream's colour:** the list `BRIGHT` in `bright.js`. The colour in `index.html` is on the left. A new stream needs a line there, or it keeps its plain colour.
- **The soft spot under a picture** is one size (`ROUND` in `bright.js`) and only for the main map's pictures. The ones that wait to be found have none: the small ones of the Detail view, and the ones that show only when their stream is open (`plain()` says which). A spot stays inside its picture's stream, and follows it into an opened stream and onto the mirrored map.
- **The Axial Age, the Enlightenment and Dark Times** are laid over the streams, the first two paler and the last deeper. The list `AGES` in `bright.js` says which colour and how much of it. A picture that stands in one takes the mixed colour for its cut-outs by itself.
- **The Mirror button** turns the map's own shapes round. Whatever `bright.js` adds is copied from those shapes again each time, so nothing here has places of its own to keep up to date.

## Faces

Pick somebody, and their portrait from the quiz turns up in the box as a coin, with their emoji on the back, and as a pin over their name on the map. Tap the coin to turn it. Someone with no portrait has only the emoji, and that goes for the people who aren't in the quiz too. Theirs are in `portraits/more.json`.

**When portraits or emojis change in the quiz**, run this and commit what it changes:

    python3 bright/portraits/refresh.py

It takes them from the main branch of `matterdump/philquiz`, or from a folder: `python3 bright/portraits/refresh.py ../philquiz`. It also says who is in the quiz but not on the map. Run it as well when somebody is added to the map or renamed. Never edit `people.js`, `faces.js` or `moves.css` by hand.

**Somebody on the map who isn't in the quiz** needs a line in `portraits/more.json`: their name as the map writes it, then the emoji, how it moves, anything beside it, and why it's theirs. The script never writes to that file, and it says who is still missing. The quiz's rule holds: an emoji stands for the person's idea and shouldn't insult them. If they join the quiz later, the quiz's own emoji is used.

The poster (`tools/poster/`) and printing keep the plain look. Someone who asks for less motion gets no confetti or springing.
