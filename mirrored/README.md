# The mirrored poster

The Philosomap with its streams the other way round: Latin America on the left, China on the right. It covers 600 BCE to 1990.

The finished poster is in [`posters/`](../posters), in three formats:

| File | Use it for |
|---|---|
| `philosomap-mirrored.png` | Sharing and viewing (5040 × 6522 pixels) |
| `philosomap-mirrored.pdf` | Printing at any size |
| `philosomap-mirrored.svg` | Editing by hand in Illustrator, Inkscape or Figma |

All three are built from the live map (`index.html`) and one list of positions, `layout.json`. So don't fix a mistake in the PNG: change `layout.json` and build again.

This work lives on the `mirrored-poster` branch. Pushing there does not change the live website, which is published from `main`.

## Setting up

You need [Node](https://nodejs.org) 18 or later, and Chrome.

```
git clone --branch mirrored-poster https://github.com/matterdump/philosomap.git
cd philosomap/mirrored
npm install
npm run build
```

If it can't find Chrome, run `npx playwright install chromium`.

| Command | What it does |
|---|---|
| `npm run build` | Checks the layout and writes the PNG, PDF and SVG |
| `npm run check` | Only checks, and lists anything that is wrong |
| `npm run arrange` | Moves things that collide, as little as possible, and saves the new positions |

## Moving a name

Open `layout.json` and find the name. The two numbers are the middle of the name: how far across, then how far down.

```
"Hume": [756.2, 1984.5],
```

The map is 2840 across and 4398 down. A larger second number is later in time. To turn a spot on the PNG into map numbers:

- across = (pixels from the left − 384) ÷ 1.2824
- down = (pixels from the top − 609) ÷ 1.2824

Then run `npm run build`. The check tells you if a name now overlaps another, crosses the edge of its stream, sits on a line, bar or arrow, or has moved into or out of a shaded period.

The rest of `layout.json`:

| Section | What it holds |
|---|---|
| `names`, `labels`, `pictures`, `circles`, `signs` | Positions |
| `textSize` | Names set at a different size from the live map |
| `periodBars` | Both ends, the height and the title of the Axial Age, Enlightenment and Dark Times bars |
| `moments` | Which name each of the 42 lines on the right starts from. Moments 11 and 13 start from a spot instead |
| `pictureOf`, `keepTogether` | What `npm run arrange` should keep side by side |

A moment's dot and line move with its name, and so do the ends of the white arrows. The curves of the arrows are in `lib/geometry.js`. The title, the credits and the heights of the 42 moments are in `poster.json`.

## When the live map changes

1. Bring the change into this branch: `git fetch origin`, then `git merge origin/main`.
2. `npm run check` lists what is new, gone or colliding.
3. `npm run arrange` adds new people, drops those who have left, and clears collisions. After a big change, such as larger text, use `npm run arrange -- --rounds 3000`. This can take several minutes.
4. Fix whatever it still lists by hand, then `npm run build`.
5. Look at the poster before you push.

A new moment, white arrow or period bar needs a hand-made entry. The check says so when it finds a new moment, and the build says so for a new arrow.

## Editing without code

Open the SVG in a drawing program, after installing the free font [Alegreya Sans](https://fonts.google.com/specimen/Alegreya+Sans). Without the font, the words will look wrong. Every name, label and picture is a separate, named object.

Changes made this way are lost at the next build, so copy any move you want to keep into `layout.json`.

## How the mirroring was decided

Please keep to these when you move things:

1. **The streams are flipped, but words and pictures never are.** The dates stay on the left and the moments on the right.
2. **Inside most streams, the order is the same as on the live map**, so Socrates is still left of Plato.
3. **Some groups are turned round**, so that people stay next to the neighbouring tradition they are linked to:
   - all of analytic philosophy, which keeps the Vienna Circle beside Germany and Dark Times in one piece
   - Buddhism, India, Islamic and Jewish thought, and moral and political philosophy
   - China up to about 300 CE, and late Greece (the Neoplatonists and Church Fathers)
   - Boethius, Eriugena and Llull in the Latin stream, and the rationalists around Spinoza
4. **The Enlightenment and Dark Times are exact flips of the live shapes**, and cover the same people as on the live map.
5. **No line runs through a name.** Lines may pass behind pictures and labels.
6. **The mountains of the Continental Divide are moved, not flipped**, so their shading stays on the same side.

## Before you commit

Run `checks/scan-sensitive.sh` from the top folder, as for every change in this repository. Commit `layout.json` together with the three poster files, so that they always match. The PDF records the time it was made, so Git shows it as changed after every build; if the PNG hasn't changed, there is nothing to commit.
