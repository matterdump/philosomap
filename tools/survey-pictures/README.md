# Survey pictures and explainers
- `pictures.js`: the 19 new drawings. Some shapes are from game-icons.net (CC BY 3.0), so the page needs that credit if it doesn't have it.
- `words.js`: their stories, 31 more PhilPapers 2020 questions, and an explainer for each of 96 questions. The abortion, teletransporter and Newcomb explainers, and Sleeping Beauty, come from `../steps/`.
- `places.json`: where each picture goes on the map, near its person and clear of everything in `build/live.html` of 29 December 2026. Check again if other pictures have been added since.
- `patch.js`: `node patch.js live.html icons.json places.json new.html` puts it all into a copy of the page. Each edit must match exactly once, or it stops. `icons.json` is from the npm package `@iconify-json/game-icons`.
- `map-with-new-pictures.html`: the result, for trying out. Not published.
