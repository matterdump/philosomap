# Streams within streams

Tap China, Buddhism, India, Islamic and Jewish thought, or Greece and Rome, and the stream opens into its schools. Names slide sideways into their school and stay at their dates. The opened stream is a layer of its own over the dimmed map, so nothing on the real map moves.

The other streams open too. They don't split into schools, so they open as one band, a little wider, with everybody and every picture that the plain map leaves out. `solo()` in `streams.js` works that out from the map as it is, so there's nothing to lay out: whoever is added, moved or renamed on the map is right in there as well. Small names and small pictures grow where there's room.

Some of the names in an opened stream are guests: people whose home is another stream, but who belong to this one second, like Ambedkar in Buddhism. They stand on a patch of their own stream’s colour. See [Guests](#guests).

| File | What it is |
|---|---|
| `schools.py` | **Start here.** Who lives in which school, from left to right, and who is there as a guest |
| `measure.py` → `measured.json` | Sizes and places of names, pictures and outlines, read from `index.html` |
| `periods.py` | The periods of each stream, and of some schools, with their dates, texts and sources |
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

**A guest:** add or take out the name in `GUESTS` in `schools.py`. If their home isn't one of the five streams, run `python3 measure.py` too. Then lay out the stream they're a guest in, build and check.

**A period:** edit `periods.py`, then build. See [Periods](#periods).

**Which pictures stay off the plain map:** `OPEN_ONLY` in `schools.py` is the list. They show once their stream is open, or with Detail on. Add or take out a name, then build.

**Every school has a picture**, except the ones called "On their own". Most have one from the map. The rest get theirs from `PICS` in `schools.py`, which says which school it's in and who it stands beside:

- 41 were drawn for this. Their drawings are in `tools/icons/art7.py`, and they have the class `so sch` in `index.html`, where they stand on top of their person. They show nowhere but in their opened stream, so not in Detail either. Finding one by search or by its link opens the stream.
- Five are at home in another stream (the wall, the dewdrop, the canal, the wheel and the City of God), and are shown here a second time while this one is open.

To add one: draw it in `tools/icons/art7.py`, put its group into `index.html` like the others with its `Q`, `SRC`, `RI` and, if there's an article, `STE` lines, add it to `PICS`, then measure, lay out and build.

Don't edit this part of `index.html` by hand. The next build would undo it.

## Periods

An open stream has lighter and darker bands across it, one for each period, and a column of tabs for them beside the dates. A tap on a tab, or in a stream without schools on an empty part of its band, lights up the period's people. A few schools have periods of their own, which take over the tabs while that school is picked.

Each line in `periods.py` has a name, the years it's drawn between, the dates as they're written, a text and its sources. The years and the written dates can differ a little, because people stand on the map by when they worked and not by when they were born. `build.py` turns years into heights with the map's own scale. A band is cut to the stream's shape once, when it's drawn (`cut()` in `streams.js`), so nothing is clipped while the map moves.

**Which get periods.** All 18 streams, and 13 schools: Daoism, New Confucianism, Korea and Japan; Chan and Zen, and Madhyamaka; Sunni kalām and Jewish philosophy; Stoicism, Platonism, Scepticism, Aristotelianism and the Church Fathers. The rest are too short, have too few people, or have no division that their historians use. A school whose periods are the same as its stream's, like Chinese Buddhism, uses the stream's.

**Contested, and our choice.** Every division like this is a simplification, and the texts say so where historians argue about it:

- Indian philosophy's “ages” follow the *Oxford Handbook of Indian Philosophy*. An older habit speaks of ancient, medieval and modern India.
- “Neo-Daoism” is called Dark Learning, and where Neo-Confucianism ends and Qing learning begins is argued over.
- McRae's four phases of Chan are a historian's, not the tradition's own.
- Whether there was a “middle Stoa” is disputed.
- The periods of the modern streams go by movements, and movements overlap. A band holds whoever stands in those years, whether or not they joined in.

## Guests

`GUESTS` in `schools.py` holds them, apart from the lists of who lives where: for each stream, lines of (where they stand, [people]). "Where" is the name of a school or, for people on their own, the name of someone to stand with. `guests(stream)` gives them back as one list for each school, in the same order as `STREAMS[stream]`, so another layout can use `zip(STREAMS[k], guests(k))`. A school can have nobody but guests, like Dalit Buddhism. Its own list is then empty.

- In `layouts/*.json` a guest's item has `"away": 1`, and its `w` and `h` include the patch. In the page's data its kind is 4, where someone at home has 1. Everything else is the same.
- A guest is still only once on the map. While the stream is open their name leaves its own place and slides over, and it goes back when the stream shuts. "At home in" on their page leads there.
- Nobody can be a guest where they live, or twice in one stream. Someone can be a guest in two streams.
- A stream can start earlier because of a guest: Islamic and Jewish thought begins with Philo.

**Who counts.** They have to belong to the tradition: people in it would call them one of theirs, or its histories tell their story as part of it. Being influenced by it, writing about it or being born there isn't enough. Only people on the map as it ends in 1990 were considered, because the later ones aren't on show while a stream is open.

| Stream | Guests | Why |
|---|---|---|
| China | Seventeen Chinese Buddhists; Wŏnhyo, Ŭisang and Chinul; fourteen Japanese Buddhists and Kyoto School philosophers | They're at home in Buddhism, but are part of the philosophy of China, Korea or Japan |
| Buddhism | Ambedkar | Became a Buddhist in 1956 and began the Dalit Buddhist movement |
| | Zhang Binglin, Xiong Shili, Liang Shuming | Zhang built on Yogācāra. Xiong studied and taught it before he turned to Confucius. Liang called himself a Buddhist at 89 |
| | Li Zhi | Became a monk in 1588 |
| India | Eighteen Indian Buddhists | At home in Buddhism, but on every side of India's own debates |
| | Sirhindī, Dara Shikoh, Shah Walī Allāh, Ahmad Khan, Iqbal | Muslim philosophers of India |
| | Sen | Writes on India's own traditions of argument and justice |
| Islamic and Jewish thought | Philo; Mendelssohn, Maimon, Hermann Cohen, Susman, Buber, Rosenzweig, Leo Strauss, Hans Jonas, Levinas | Jewish philosophers at home elsewhere |
| | Malcolm X | A Muslim minister |
| Greece and Rome | Augustine, Tertullian | Church Fathers |
| | Boethius, al-Sijistānī | Neoplatonists |
| | Averroes, Maimonides, Albert the Great, Aquinas, Giles of Rome | The map already counts them as Aristotelians |

**Left out, and could reasonably go the other way:** Tan Sitong in Buddhism (he mixed it with much else), Gauḍapāda and Bhartṛhari in Buddhism (old claims that scholars dispute), Schopenhauer in Buddhism or India (an admirer), Spivak in India, Spinoza and Benjamin in Jewish thought, al-Bīrūnī in India (a visitor who wrote about it), Eriugena in Neoplatonism, and the thinkers who took up Greek schools after that stream ends in the 1400s or just before (Ficino, Patrizi, Pomponazzi, Zabarella, Lipsius, Sanches, Gassendi, Cudworth, Henry More).

## Adding a stream

1. In `schools.py`, write its list of schools and add it to `STREAMS` and `LABELS`.
2. In `streams.js`, give it five shades in `SHADE` (light, plain, two neighbouring colours, half-light). A school that has no text on the map yet needs one in `TXT`.
3. Measure, lay out, build, check, and look at it on a computer and a phone.

This hasn't been tried since the first five. In `layout.py`, a few lines name a stream or a school directly (pictures without a person, label sizes, where a stream starts), and a new one may need its own.

Latin Christendom is the obvious next one: nearly everyone in it already belongs to a school. The modern streams are a poor fit, because most analytic philosophers, for example, belong to none.

## Choices that are ours

Everyone gets one home, though many belong to two schools. Guests are only for people from other streams, so someone who belongs to two schools of the same stream still stands in one. These could reasonably go the other way:

- The sceptical heads of Plato's Academy, Arcesilaus and Carneades, are with Scepticism, not Platonism. Cicero and Galen are on their own.
- **Schools that are still alive run to the foot of the map** (4398 at the end of their line in `schools.py`), with their name again, small, where nobody stands for a long way. We chose them: Daoism, New Confucianism, Chinese Buddhism, Korea and Japan; Shingon, Tiantai and Nichiren, the Kyoto School, Chan and Zen, Pure Land, Tibetan Buddhism, Theravāda and Dalit Buddhism; Bhakti and Sikhism, Sāṃkhya and Yoga, Theistic, Advaita and Neo-Vedānta, Jainism, and Islam in India; Hanbalism, Sunni kalām, Sufism, the School of Isfahan, Ismaili philosophy, Islamic modernism and modern Jewish thought. Huayan, New Nyāya and Kashmir Shaivism also have followers today, and could be added.
- The Sophists stand between Socrates and Plato: Socrates argued with them, and Plato named dialogues after them. The Pythagoreans are on Plato’s other side, with Pythagoras at the top.
- Nichiren shares a band with Tiantai, where he trained. Nhất Hạnh is with Chan and Zen. Atiśa opens the Tibetan band. Theravāda has only Buddhaghosa.
- Taixu used to stand on his own. He now has a band called Modern Chinese Buddhism, with three guests. The name is ours, and so are Chinese Buddhism, Indian Buddhism and Islam in India, which hold only guests. “Dalit Buddhism” is the Dalit Buddhist movement on the rest of the map.
- Vedānta splits after about 600 CE into Advaita and Theistic Vedānta. Kabir and Guru Nanak share "Bhakti and Sikhism", which some Sikhs might not like.
- "Reform and freedom" (Ramabai, Gandhi, Ambedkar, M. N. Roy) and "Reform" in China are labels of our own, not schools.
- Al-Ghazālī is with Sunni kalām, not Sufism. Averroes, Ibn Bājja and Ibn Ṭufayl have an Andalusian band. Jewish philosophy has a medieval band and a modern one.

The texts in `TXT` were written from general knowledge, and haven't been checked against sources one by one.
