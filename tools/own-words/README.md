# Videos for the Philosomap

- `spec.txt`: the chosen videos. `o` is the person speaking, `i` is an introduction by someone else.
- `spec-new-names.txt`: the same for the 100 new names, by full name. Rerun `build.py` once they're on the map. Names it lists as not on the map yet may just be spelled differently.
- `build.py live.html`: looks every address up on YouTube, then writes `videos.json` and `list.md`.
- `patch.js live.html videos.json new.html`: adds the video sections to the person and school sheets, and the two articles in `explore.json` to "Explore philosophy". It stops if any edit doesn't match exactly once.
- `phone.png`, `phone-searle.png`: how it looks on a phone.

Titles and channels are confirmed by YouTube's own lookup. No video was played.
The key "Shapiro" is Stewart Shapiro and "Putnam" is Hilary Putnam, so Ian Shapiro and Robert Putnam need keys of their own.
