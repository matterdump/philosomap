# The Philosomap

A tall, interactive timeline map of world philosophy, from about 600 BCE to today. Eighteen traditions run down the page as coloured streams, with 500 philosophers at their dates, about 1,800 connections between them, famous thought experiments, and turning points. Tap a philosopher, tradition or picture to read about it.

**Open the map:** https://matterdump.github.io/philosomap/

The whole map is one self-contained file, `index.html`. It needs nothing but a web browser (it loads one Google font and, on request, YouTube videos).

## What's in this repository

| Folder | What it holds |
|---|---|
| `index.html` | The live map. This is the only file the website serves. |
| `tools/newer/` | The newer philosophers (since about 1990): one line per person in `entries_*.txt`, and `patch.py` to put them on a copy of the map. See its README. |
| `tools/fields/` | The 14 fields and 5 religious traditions, and `patch.js` that adds them to the map. |
| `tools/own-words/` | Lecture and talk videos for each person ("in their own words"): `spec.txt` → `build.py` → `videos.json` → `patch.js`. |
| `tools/steps/` | Step-by-step scenes for thought experiments (not on the map yet). |
| `tools/survey-pictures/` | Pictures and explainers for questions from the PhilPapers survey. |
| `tools/trolley/` | The trolley-problem scenes. |
| `mirrored/` | Builds the mirrored poster (Latin America on the left, China on the right) from `index.html`. See its README. |
| `posters/` | The finished mirrored poster as PNG, PDF and SVG. |
| `notes/` | Sources for the links between traditions (`links-added.md`) and draft name lists. |
| `checks/` | `scan-sensitive.sh` (run before every commit) and layout checks (`overlap.js`, `flip.js`, which need Playwright and take the map's path as an argument). |

The patch scripts each take an input map and write a new one, e.g. `python3 tools/newer/patch.py index.html out.html`. They stop rather than guess if an edit doesn't match.

## Before every commit

Nothing private goes into this repository, now or in any later update.

1. Run `checks/scan-sensitive.sh` from the repository. It must say `clean`.
2. It looks for email addresses, tokens and API keys, passwords, workspace paths, chat or session ids, and notes about the map's owner, and it refuses files such as `.env`, keys, memory or working notes, transcripts and anything over 10 MB.
3. If a hit is genuinely fine to publish, add it to `checks/allowed.txt` as `file:text` and say why in the commit message. Otherwise remove it.
4. Leave out old copies of the map (`live-*.html`, `base-*.html`, `preview.html`) and screenshots. Git keeps the history, so old versions are never lost.

To make git run the scan by itself: `ln -s ../../checks/scan-sensitive.sh .git/hooks/pre-commit`

## How to publish an update

1. Build the new map with the scripts above, then copy it over `index.html`.
2. Open it in a browser and check it, including at phone width.
3. Run `checks/scan-sensitive.sh`.
4. Commit with a message that says what changed, and push to `main`.

GitHub Pages republishes from `main` by itself, usually within a minute or two.

## Who made it

Brendan Lin, with Claude, an AI. Questions or corrections: [matterdump.substack.com](https://matterdump.substack.com).
