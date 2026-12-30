# Bigger names (already run)

How the names on the map got about one and a half times bigger in December 2026. It's a record, not something to run again: the scripts expect the map from before the change, saved here as `before.html` (`git show 7d5fe77:index.html > before.html` for the 500 names, `git show 0f9704d:index.html > before.html` for the years since 1990).

Use it if you ever need to lay out the whole map again.

- **The 500 names and the small print:** `collect.py` measures the map, `prep.py` sets the sizes and rules, `solve2.cpp` moves names and pictures until nothing touches, and `build.py` and `make.py` write the page. `again.py`, `refine.py` and `small.py` are later passes. `hand.json` and `arrows.json` are settings made by hand. The results are `main.json` and `small.json`.
- **The names since 1990:** `collect-late.py`, `late.py`, `nudge.py` and `build_late.py`. The result is `late.json`.
- **Checks:** `near.py` measures how far each picture is from its person, and `dates.py` how far each name moved from its date. Half of the 500 moved by 0.2 years or less, and nine in ten by less than 6. Candrakīrti, Ibn Khaldūn, Gersonides and Kumārila moved by more than 25.

`checks/overlap.sh` is the test that matters after any change like this.
