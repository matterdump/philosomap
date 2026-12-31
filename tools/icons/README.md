# The pictures' style

A thick dark outline, filled with a few soft, flat colours (the owner asked for softer ones on December 31, 2026). The streams behind are the bright part. Small enough to read between the names.

- **Outline:** one dark plum (`--ik`), about 4.5 map units wide on the main map and 2.6 on the small ones in Detail. `build.py` works the width out from the picture's scale. Lines inside a picture are thinner, about two thirds of that. Ends and corners are round.
- **Colours:** only these, as variables at the top of `index.html`, so one line changes them everywhere: `--iw` cream `#fdf6e6`, `--iy` gold `#f4d484`, `--io` orange `#eba877`, `--ir` red `#df8080`, `--ip` pink `#f2bccb`, `--iv` violet `#b8a6e3`, `--is` sky `#a9d2ec`, `--ig` green `#9bd0a8`, `--ib` brown `#c29c7a`, `--ia` grey `#d5cfda`. Two to four in one picture. The biggest part shouldn't be the colour of the stream it stands in.
- **Few parts.** It's 25 to 60 pixels wide on the map. If a detail can't be seen there, leave it out. No fine texture or gradients. One soft shade at most (`--ik` at 20%).
- **People** are still Sisyphus: a round gold head, a coloured body over a dark one, dark arms and legs. No faces, unless the story is about a face.
- **Animals** are whole shapes with one eye. **Buildings** are the Frankfurt schoolhouse: gold front, cream side, red roof, sky windows.
- **Dark things** that are the point of the story (the black swan, the raven) are filled with the outline colour, with cream or sky for their marks.
- **A colour the story names** is that colour: the White Deer is white, the blue flower blue. The grue emerald's green and blue are stronger than the ten, because telling them apart is its point.
- Writing under a picture stays as it is.

## How it's stored

`art*.py` hold the drawings in short notation (`art7.py` has the ones that show only in an opened stream): `{y}` is a gold fill, `{sy}` a gold line, `{K}` filled with the outline colour, `{-}` no outline, `{w12}` a line 12 wide. The third part, where there is one, is how the picture moves: its line in `MO` in `index.html`, which finds the parts by their place in the drawing, so the two are written together.

Some pictures were good as they were and only needed the new colours. For those, `paint` takes the drawing from before (kept in `before.json`) and says what each part becomes. The parts keep their places, so such a picture goes on moving as it did.

    python3 tools/icons/build.py

puts them all into `index.html`, along with the few lines of the page they need: the colours, the badges' background, and what a movement draws with. It's safe to run again, and changes only what's inside a picture and how it moves. In `index.html`, a redrawn picture's group has the class `ib`.

If a thought experiment's picture changes, run `tools/achievements/frames.py` too, for its badge. The badges show the picture on a pale disc, and in grey until they're earned.
