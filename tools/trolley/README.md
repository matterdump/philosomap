# Trolley scenes
- `scenes.js`: the two scenes in the description sheet. `answerScene(s)` gives `{el, answer(i, instant), reset(), stop()}` for s 24 and 25, or null. It draws only while on screen, stops when its element leaves the page, and shows just the ending under reduced motion.
- `mappatch.py`: `python3 mappatch.py live.html new.html` puts everything into a copy of the map page. It redraws the junction and the trolley's movement in the map picture, adds scenes.js, and hooks the scenes into `poll(k)`. Each edit must match exactly once, or it stops. Tested on build/live-1798502608-4621.html.
- On phones, answering no longer scrolls the map to the picture (it was hidden by the sheet anyway). On wide screens it still does.
- `--gore` on `.tscene` colours the blood. Unset, it is the same ink as the rest.
