# For AI tools working on this repository

Read `CONTRIBUTING.md` before changing anything, and follow its rules.

This is one of two related projects. The other is a quiz, [philquiz](https://github.com/matterdump/philquiz). They're separate repositories, and each has its own `AGENTS.md` and `CONTRIBUTING.md`. If a task touches both, read both sets, and commit to each one separately. Changes that usually do: a philosopher's name, the links between the two pages, and the badges.

- This repository is the only up-to-date copy of the map. Don't update, or copy from, a version anywhere else, including any hosted by an AI tool.
- Pull before you start and again before you push. Several people and tools edit `index.html`.
- Edit `index.html` in place. Most scripts in `tools/` have already been run. Two are meant to be run again: `tools/poster/` and `tools/streams/`.
- The streams that open into schools are built by `tools/streams/`. Change them there, not in `index.html`, and read its README first.
- Everything pushed to `main` is public straight away. Run `checks/scan-sensitive.sh` before every commit. It must say `clean`.
- Say plainly what you didn't check. Never present a guess about a philosopher as fact.
