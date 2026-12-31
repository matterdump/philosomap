# The Philosomap

A tall, interactive timeline map of world philosophy, from about 600 BCE to today. Eighteen traditions run down the page as coloured streams, with 1,500 names at their dates: 500 on the main map, 500 more in small print, and 500 since 1990. There are also about 3,600 connections, each with a sentence, 211 pictures of thought experiments and famous ideas, and 42 turning points. Tap a philosopher, tradition or picture to read about it.

**Open the map:** https://matterdump.github.io/philosomap/

**Its companion quiz:** [Which philosopher are you?](https://matterdump.github.io/philquiz/), in the [philquiz](https://github.com/matterdump/philquiz) repository. The two pages link to each other.

**Want to help?** Fill out the form at the foot of the map, or read [CONTRIBUTING.md](CONTRIBUTING.md). It has the rules for names, looks and writing, and says where everything is.

The whole map is one self-contained file, `index.html`. It needs nothing but a web browser (it loads one Google font, and links out to videos and articles).

This repository is the only up-to-date copy of the map. Copies anywhere else are old.

## What's in this repository

| Folder | What it holds |
|---|---|
| `index.html` | The live map, and the only place to change it. |
| `CONTRIBUTING.md` | How to help, the rules, and where things are in `index.html`. |
| `LICENSE.md`, `LICENSES/` | What others may do with the map. |
| `tools/streams/` | The schools you see when you tap China, Buddhism, India, Islamic and Jewish thought, or Greece and Rome. Meant to be run again. See its README. |
| `tools/mirror/` | The mirrored map behind the Mirror button. Meant to be run again. See its README. |
| `tools/newer/` | The newer philosophers (since about 1990): one line per person in `entries_*.txt`, and `patch.py` to put them on a copy of the map. See its README. |
| `tools/fields/` | The 14 fields and 5 religious traditions, and `patch.js` that adds them to the map. |
| `tools/own-words/` | Lecture and talk videos for each person ("in their own words"): `spec.txt` → `build.py` → `videos.json` → `patch.js`. |
| `tools/steps/`, `tools/four-sequences/`, `tools/cow-sequence/`, `tools/chineseroom/` | Step-by-step thought experiments. |
| `tools/four-animations/` | Movement for four of the pictures. |
| `tools/achievements/` | The badges. |
| `tools/poster/` | `build.py` makes the poster from the live map: letter, 18 × 24 inches and PNG. Meant to be run again. |
| `tools/icons/` | The pictures on the map: their style, their drawings and how they move. |
| `tools/survey-pictures/` | Pictures and explainers for questions from the PhilPapers survey. |
| `tools/trolley/` | The trolley-problem scenes. |
| `tools/scenes/` | The moving scenes of the step-by-step thought experiments, the trolley's too. Change them there and run `build.py`, not in `index.html`. See its README. |
| `tools/bigger-names/`, `tools/dark-mode/` | How the names got bigger and the dark look was made. Already run, kept as a record. |
| `tools/connections/` | `find.py` prints connections that look wrong. |
| `notes/` | What's been checked about the connections (`connections-check.md`), sources for the links between traditions (`links-added.md`), fact-checks of the newer names (`factcheck-newer.md`) and draft name lists. |
| `checks/` | `proposed.sh` (lists the changes visitors have proposed), `scan-sensitive.sh` (run before every commit) and layout checks (`overlap.sh`, `overlap.js`, `flip.js`, which need Node and Playwright). |

**Apart from `tools/streams/`, `tools/mirror/`, `tools/scenes/` and `tools/poster/`, the scripts in `tools/` have already done their work.** Each one added something to an earlier copy of the map, and stops if you run it on today's. They're kept as a record and as examples. Their own notes date from when they were written, so some mention files that aren't here. To change the map now, edit `index.html`.

## Before every commit

Nothing private goes into this repository, now or in any later update.

1. Run `checks/scan-sensitive.sh` from the repository. It must say `clean`.
2. It looks for email addresses, tokens and API keys, passwords, workspace paths, chat or session ids, and notes about the map's owner, and it refuses files such as `.env`, keys, memory or working notes, transcripts and anything over 10 MB.
3. If a hit is genuinely fine to publish, add it to `checks/allowed.txt` as `file:text` and say why in the commit message. Otherwise remove it.
4. Leave out old copies of the map (`live-*.html`, `base-*.html`, `preview.html`) and screenshots. Git keeps the history, so old versions are never lost.

To make git run the scan by itself: `ln -s ../../checks/scan-sensitive.sh .git/hooks/pre-commit`

## How to publish an update

1. Pull the latest version, then edit `index.html`.
2. Open it in a browser and check it, including at phone width and in dark mode.
3. Run `checks/scan-sensitive.sh`.
4. Commit with a message that says what changed, and push to `main` or open a pull request.

GitHub Pages republishes from `main` by itself, usually within a minute or two.

## Who made it

Brendan Lin, with Claude, an AI. Questions or corrections: [matterdump.substack.com](https://matterdump.substack.com).

Inspired by John B. Sparks's 1931 [Histomap](https://davidrumsey.com/luna/servlet/detail/RUMSEY~8~1~200375~3001080). Icons are adapted from [game-icons.net](https://game-icons.net) (Lorc, Delapouite, Caro Asercion, Skoll and Zajkonur, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)) and Material Design Icons.

## Licence

The code is under the [MIT licence](LICENSES/MIT.txt). The words, drawings and data are under [CC BY-NC-SA 4.0](LICENSES/CC-BY-NC-SA-4.0.txt): share and adapt them with credit, not commercially, and under the same licence. [LICENSE.md](LICENSE.md) has the details and what isn't covered.
