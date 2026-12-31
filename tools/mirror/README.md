# The mirrored map

The Mirror button, next to Dark, turns the map round: Latin America on the left, China on the right. The address remembers it (`?mirrored`), so a reload or a shared link opens the same map.

**It's the same drawing, not a second one.** Streams and borders are flipped, words and pictures move to places of their own, and everything since 1990 is a plain mirror image. So whatever you add to the usual map works here too, with nothing to do twice. An opened stream is turned round when it opens, from the same data as the usual one, so its guests come along.

| File | What it is |
|---|---|
| `layout.json` | Where each name, label and picture stands on the mirrored map, in the map's own units |
| `mirror.js`, `mirror.css` | How the map turns, and the button |
| `build.py` | Puts all of it into the map, with a few small hooks in the page's own code |
| `place/` | Finds places for whoever has come, moved or changed size on the usual map |

## Changing something

**The code, or the place of one name:** change `mirror.js`, `mirror.css` or `layout.json`, then `python3 build.py ../../index.html ../../index.html`. It can be run as often as you like. If it says it can't find something, the page has changed under it: fix the hook, don't guess.

**Someone was added, moved, swapped or renamed on the usual map before 1990:** the map still works. Somebody new stands at the plain mirror image of their usual place until they have one of their own, and `build.py` says who that is. Give them one in `layout.json` by hand, or, after a bigger change, lay it out again:

1. In `place/`: `npm install jsdom @resvg/resvg-js`, and put Alegreya Sans in `place/font/` as `r400.ttf`, `r500.ttf`, `r700.ttf`, `r800.ttf` and `i500.ttf`. It's free, from Google Fonts. No browser is needed.
2. `./place.sh`. It measures the map and tries four layouts. Copy the best one over `big.json`, then `node small.js && node export.js`.
3. Build, and look at the mirrored map.

**Since 1990:** nothing to do, even if the whole part is laid out again. `nudge` in `layout.json` moves a few names and pictures a little from their plain mirror image, mostly because a drawing sits off the middle of its frame. If one of those looks wrong after a change, take its line out.

**An opened stream:** nothing to do. Build it in `tools/streams/` as usual.

If you run both builds, run `tools/streams/build.py` first.

## The rules for places

- Streams are flipped. Words and pictures never are.
- Dates stay on the left and the moments on the right. Each moment's line runs from its dot to the right-hand edge, and no line goes through a name.
- In most streams people keep the order they have on the usual map, so that lines of influence still read the same way. A few read better flipped, like analytic philosophy, ethics, India and Islam.
- Nothing touches, and nobody stands outside their stream.
- The mountains keep their light on the same side, so they're moved, not flipped.

## What isn't mirrored

The poster (`?poster`, and `tools/poster/`) is always the usual map. Printing from the mirrored map prints the mirrored map.
