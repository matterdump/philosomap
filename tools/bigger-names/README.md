# Bigger names (already run)

How the names on the map got about one and a half times bigger in December 2026. It's a record, not something to run again: the scripts expect the map from before the change, saved here as `before.html` (`git show 7d5fe77:index.html > before.html` for the 500 names, `git show 0f9704d:index.html > before.html` for the years since 1990).

Use it if you ever need to lay out the whole map again.

- **The 500 names and the small print:** `collect.py` measures the map, `prep.py` sets the sizes and rules, `solve2.cpp` moves names and pictures until nothing touches, and `build.py` and `make.py` write the page. `again.py`, `refine.py` and `small.py` are later passes. `hand.json` and `arrows.json` are settings made by hand. The results are `main.json` and `small.json`.
- **The names since 1990:** `collect-late.py`, `late.py`, `nudge.py` and `build_late.py`. The result is `late.json`.
- **Checks:** `near.py` measures how far each picture is from its person, and `dates.py` how far each name moved from its date. Half of the 500 moved by 0.2 years or less, and nine in ten by less than 6. Candrakīrti, Ibn Khaldūn, Gersonides and Kumārila moved by more than 25.

`checks/overlap.sh` is the test that matters after any change like this.

## The names of the streams, once more

On December 31, 2026 the names of thirteen main streams grew by 6 to 28 percent. Africa and diaspora and Latin America had no room to. The size of a name is in its `style` in `index.html` and holds for both maps. Its place on the mirrored map is in `tools/mirror/layout.json`.

- The border between Britain and analytic philosophy bends towards analytic philosophy by up to 26 units, between y 2470 and 2850, so that "Britain" fits.
- "France and Italy" is on two lines now.
- Around the names, some people moved sideways by up to 44 units and up or down by up to 13, and three pictures moved a little: the cross, the crescent and Russell's teapot. `tools/streams/measured.json` has the new places.
- In "Christendom" and "Britain", as before, a line to a moment runs behind the name.
