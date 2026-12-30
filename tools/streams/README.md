# Streams within streams

Tap China, Buddhism, India, Islamic and Jewish thought, or Greece and Rome, and the stream opens into its schools. Names slide sideways into their school and stay at their dates. The opened stream is a layer of its own over the dimmed map, so nothing on the real map moves.

| File | What it is |
|---|---|
| `schools.py` | **Start here.** Who lives in which school, from left to right |
| `measure.py` → `measured.json` | Sizes and places of names, pictures and outlines, read from `index.html` |
| `layout.py`, `solve.cpp` → `layouts/*.json` | Packs the names, then draws the lines between schools as smooth curves around them, so that nothing bulges out suddenly. The same input always gives the same layout |
| `streams.js`, `streams.css` | How a stream opens, closes and answers taps. School texts of our own are in `TXT`, shades in `SHADE` |
| `build.py` | Puts all of it into the map. Safe to run again: it replaces what it put in before |
| `check.py` | Opens every stream and looks for names that touch or are missing, and for errors |

You need Python 3 with `numpy`, `cvxpy` and `playwright`, and `g++`. `page.py` says what to do if Google's fonts can't be reached.

## Changing something

**A text, a shade or how it behaves:** edit `streams.js` or `streams.css`, then

    python3 build.py ../../index.html ../../index.html
    python3 check.py

**Someone's school:** edit `schools.py`, run `python3 layout.py india` (or `china`, `buddhism`, `islam`, `greek`; a minute or a few), then build and check.

**Someone was swapped, renamed or moved on the map in one of these streams:** run `python3 measure.py` first, change `schools.py`, then lay out that stream, build and check. Until that's done, someone new is missing from the opened stream, and `check.py` says so.

Don't edit this part of `index.html` by hand. The next build would undo it.

## Adding a stream

1. In `schools.py`, write its list of schools and add it to `STREAMS` and `LABELS`.
2. In `streams.js`, give it five shades in `SHADE` (light, plain, two neighbouring colours, half-light). A school that has no text on the map yet needs one in `TXT`.
3. Measure, lay out, build, check, and look at it on a computer and a phone.

This hasn't been tried since the first five. In `layout.py`, a few lines name a stream or a school directly (pictures without a person, label sizes, where a stream starts), and a new one may need its own.

Latin Christendom is the obvious next one: nearly everyone in it already belongs to a school. The modern streams are a poor fit, because most analytic philosophers, for example, belong to none.

## Choices that are ours

Everyone gets one home, though many belong to two schools. These could reasonably go the other way:

- The sceptical heads of Plato's Academy, Arcesilaus and Carneades, are with Scepticism, not Platonism. Cicero and Galen are on their own.
- **Schools that are still alive run to the foot of the map** (4398 at the end of their line in `schools.py`), with their name again, small, where nobody stands for a long way. We chose them: Daoism, New Confucianism, Korea and Japan; Shingon, Tiantai and Nichiren, the Kyoto School, Chan and Zen, Pure Land, Tibetan Buddhism and Theravāda; Bhakti and Sikhism, Sāṃkhya and Yoga, Theistic, Advaita and Neo-Vedānta, and Jainism; Hanbalism, Sunni kalām, Sufism, the School of Isfahan, Ismaili philosophy, Islamic modernism and modern Jewish thought. Huayan, New Nyāya and Kashmir Shaivism also have followers today, and could be added.
- The Sophists stand between Socrates and Plato: Socrates argued with them, and Plato named dialogues after them. The Pythagoreans are on Plato’s other side, with Pythagoras at the top.
- Nichiren shares a band with Tiantai, where he trained. Nhất Hạnh is with Chan and Zen. Atiśa opens the Tibetan band. Theravāda has only Buddhaghosa.
- Vedānta splits after about 600 CE into Advaita and Theistic Vedānta. Kabir and Guru Nanak share "Bhakti and Sikhism", which some Sikhs might not like.
- "Reform and freedom" (Ramabai, Gandhi, Ambedkar, M. N. Roy) and "Reform" in China are labels of our own, not schools.
- Al-Ghazālī is with Sunni kalām, not Sufism. Averroes, Ibn Bājja and Ibn Ṭufayl have an Andalusian band. Jewish philosophy has a medieval band and a modern one.

The texts in `TXT` were written from general knowledge, and haven't been checked against sources one by one.
