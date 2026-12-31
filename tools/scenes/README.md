# The moving scenes of the step-by-step thought experiments

Drawn on canvas, in the style of the map's pictures (`tools/icons/README.md`): a thick plum outline, filled with a few soft, flat colours, on a pale coloured stage.

- **`0-style.js`**: the whole style in one place. The colours are the page's own variables (`--iy` and the rest, at the top of `index.html`), and `OL` is how thick the outline is.
- **`0-kit.js`**: what the scenes draw with: people, labels, thoughts, arrows, the ground. `solid(f, 'r')` draws something twice, once wider in ink for the outline and once in red. Without a colour it's plain ink. `fade` makes a whole thing see-through.
- **`1-` to `7-`**: the scenes, by sequence. Each one is a function of time alone, `(k, t, a, u)`: the seconds since it began, the answer or -1, and the seconds since the answer. Someone who asks for less motion sees the ending, `u = 99`.
- **`8-trolley.js`**: the trolley scenes and the transplant surgeon, which keep track of what has happened.
- **`stage.css`**: the stage behind them, a colour for each step.

`STEPS` in `index.html` says which scene goes with which question (`sc:`).

    python3 tools/scenes/build.py

puts them all into `index.html`. It's safe to run again. New or changed scenes need the owner's yes before they go live.
