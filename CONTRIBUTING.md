# Helping with the Philosomap

This repository is the only up-to-date copy of the map. Make every change here. You don't need any particular account or AI tool, only GitHub.

## Ways to help

- **Fill out the form.** Press "Help us update the map" at the foot of the map, or "fill out this form" on any entry. It becomes an issue here with the label [proposed changes](https://github.com/matterdump/philosomap/labels/proposed%20changes), or an email if you don't have a GitHub account.
- **Report a mistake.** Open an [issue](https://github.com/matterdump/philosomap/issues) and say who or what it's about, what's wrong, and where the right answer comes from.
- **Suggest a change.** Fork the repository, edit `index.html`, and open a pull request. Say what changed and why, and add a picture if it changes how the map looks.
- **Work on it directly.** If you've been added as a collaborator, pull first, then push to a branch and open a pull request. Anything on `main` is public within a minute or two.

The map is one large file (3.3 MB), so two people editing it at once will often clash. Keep each change small, pull often, and say in an issue what you're working on.

If you use an AI tool, point it at this file first. Check what it writes, because it can be confidently wrong about philosophers.

## Your rights and ours

- Whatever you send is shared under the same licences as the rest: MIT for code, and CC BY-NC-SA 4.0 for words, drawings and data (see [LICENSE.md](LICENSE.md)).
- **You keep the rights to your work.** By sending it, you also give the owner, Brendan Lin, permanent permission to use it commercially, for example on a poster for sale, and to release it under a different licence later, without asking you again.
- Only send work that's yours to share.

## Before you send a change

1. Open `index.html` in a browser. Try a phone width, dark mode, and the years since 1990 (the question mark in the dark at the foot of the map).
2. Run `checks/scan-sensitive.sh`. It must say `clean`. It looks for private details that shouldn't be public.
3. If you moved a name or a picture, run `checks/overlap.sh`. It takes a few minutes and needs Node, Playwright and an internet connection, because without the right font everything seems to touch. Some pictures already touch their neighbours, so compare with a run from before your change.
4. If you moved, swapped or renamed someone in China, Buddhism, India, Islamic and Jewish thought, or Greece and Rome, redo that stream (`tools/streams/README.md`), or they'll be missing when it's opened. The same goes for anyone who stands in one of those five as a guest from another stream.
5. Press Mirror and look there too. If you added, moved or renamed someone from before 1990, `tools/mirror/README.md` says how to give them a place on the mirrored map.
6. If you added or renamed someone, run `python3 bright/portraits/refresh.py`, so that their face or emoji turns up in their profile (`bright/README.md`).
7. If an AI tool wrote the change, search `index.html` for `REDACTED`. Some tools take long runs of numbers in a drawing for a card number and blank them out.

## Putting a proposal on the map

`checks/proposed.sh` lists the proposals that are waiting. The map's owner decides on each one.

1. Check the facts, and that it follows the [rules for writing](#rules-for-writing). If you change the words, ask the person who sent it first, in a comment.
2. Change the entry. The part of the proposal in square brackets says which one: `p:` is a person, `s:` a stream, `l:` a school or an age, `g:` a group, field or place, `t:` a picture, `m:` a moment, `w:` a year, `b:` a line between two streams, `k:` a part of an opened stream (in `tools/streams/`).
3. Give credit, if they asked for it. Search for `const BY={` and add a line with the same letters: `'p:Hume':['wrote','Jane Doe']` for a rewrite, or `'p:Hume':['edited','Jane Doe']` for an edit. A link can go third. The line on the entry changes by itself.
4. Put `Closes #12` in the pull request, with the proposal's number, so it leaves the list. If the answer is no, say why in a comment and close it.

## Where things are in `index.html`

Search the file for the text in the second column. Some of these lines are very long, so a proper code editor works better than GitHub's own page.

| To change | Search for |
|---|---|
| A person: full name, dates, text, encyclopedia page | `const P={` |
| Their major works, and where to start | `const WK={` |
| The link for "where to start" | `const TIP={` |
| Their page in the Internet Encyclopedia | `const IE={` |
| Their videos | `const VID={` |
| Where a name sits on the map | `data-n="Hume"`, with their name |
| Connections between people | `const E=[[` |
| A stream | `const D={` |
| A school or an age | `const L={` |
| Countries, institutions and movements | `const GS=[[` |
| Fields and religious traditions | `const FT=[[` |
| Lines between two streams | `const NOTE={` |
| Moments beside the map | `const C=[[` |
| A picture's title and story | `const Q={` |
| Where a picture comes from | `const SRC={` |
| "Learn more" links under a picture | `const STE={` |
| Which pictures are related, and the question they share | ``const RELATED=` `` |
| Survey questions | `const[SV,ASK]=` |
| Who wrote an entry | `const BY={` |
| The form for proposing a change | `<dialog id="prop"`, and `/* who wrote it` for how it works |
| The schools and the periods inside an opened stream | Not here. Change `tools/streams/` and build it again (see its README) |
| Which pictures wait for their stream to be opened | `OPEN_ONLY` in `tools/streams/schools.py`, then build again |
| The pictures drawn for one school | `PICS` in `tools/streams/schools.py`, and `tools/icons/art7.py`. `tools/streams/README.md` says how to add one |

**Connections** look like this: `[24, "r", 1139, "Hobbes thought that…"]`. That's the earlier person, the kind of link, the later person, and a sentence. The kinds are `t` (taught), `f` (followed or drew on), `r` (argued against) and `e` (engaged with each other). A `1` at the end means two Stanford Encyclopedia articles link the pair.

**People are numbered by their place in the list `NM=[`,** counting from 0. Never add to the middle of that list or reorder it, or every connection after that point will join the wrong people. To swap someone, put the new person in the old one's place and change everything else about them: text, works, links, videos, connections, groups, fields and the search box.

## Rules for names

- **The names are settled for now** (December 30, 2026): 500 on the main map, which ends at 1990, 500 in small print, and 500 since 1990. Adding someone means taking someone off.
- If you think someone important is missing, say so in an issue, with your reasons. The map's owner decides.
- People with their own Stanford Encyclopedia entry come first, then people from the Internet Encyclopedia of Philosophy, if the entry is a good one. There are a few exceptions.
- Iris Marion Young, Patricia Hill Collins and Anna Julia Cooper get their full names. "M. L. King" stays short.
- Leave the introduction to the years since 1990 as it is, including the line about Frege and Nietzsche.

## Rules for the look

- Compact and staggered. Never line everyone up.
- Hard white lines between streams. No bubble for German idealism. Buddhism starts as a triangle at the top.
- The Continental Divide belongs to no stream, and the map doesn't explain the gap in its mountains.
- When a stream or an age is lit, everything inside it stays dark, pictures included. Related pictures outside it don't light up.
- In dark mode the streams keep their full colours with dark lettering. Never put white text on a dark colour there.
- Red is what you're pointing at. Gold is what you've picked.
- Everything opens in one box. On a computer it's a rounded card over one half of the map, on the opposite side from what was picked. The map takes the whole width and moves what was picked towards the middle of the other half, but never so far that there's empty space at its edges. The box gets narrower where it would cover what was picked. On a phone it's a sheet. No pop-ups at the bottom.
- On a computer, the box can be dragged by the bar along its top and resized from any edge or corner. A double click on the bar puts it back. It stays where it was put until the page is closed, and changes sides only if it would cover the name or picture just picked. The step-by-step thought experiments can be dragged but not resized.
- In a step-by-step, every answer stays on show and the chosen one is highlighted. On a computer the answers keep to the left half, and the reply goes beside them. In a narrow box, and on a phone, it goes underneath.
- The writing in the box is a fifth bigger on a computer than on a phone, and a tenth bigger in the step-by-steps.
- The moments step aside while the card is open, and come back if they were out. When the map is fitted to its space, it grows into the room they leave. When it's zoomed in, the zoom stays as it is for a name or a picture, and goes out only for a stream that's too wide for its half.
- The poster shows only the simple map. To remake it after a change, run `python3 tools/poster/build.py`. It makes a letter-size PDF, an 18 × 24 inch PDF and a PNG. Always look at the PDFs too, because printing can shift things that look fine on screen.
- On a computer, the zoom bar runs along the bottom with Detail in it. Search and Badges are at the top right, and the moments fold away behind the thin strip down the right-hand edge. The header shrinks as you scroll, as it does on a phone, and comes back with a click on the title. Scrolling up stops at the top of the map, as if at a wall, and scrolling up again from there brings the header back.
- Folding or opening the header must never resize the map or set a style on the whole page. Either one makes scrolling and zooming stutter. The map is slid up or down as a finished picture instead.
- On a phone, the moments slide out and back as a finished picture too. The connecting lines on the map stay as they are until the slide is over, and the moving pictures hold still. Changing anything in the map on every frame makes it stutter.
- Nothing on the map uses `clip-path` or `mask` inside a group that's see-through (`opacity`). Whenever anything on the page moves, even a blinking face or the box under a finger, the browser then works through all of them again, and a phone freezes. Cut the shape once, when it's drawn: `round()` in `bright/bright.js` does it for the spots. Lay a tint over a stream as a shape of its own with `fill-opacity`.
- Nothing on the map is laid out while the page loads (`html.boot #map>*`). So start-up code can't measure a name or a picture with `getBBox` or `isPointInFill`: it gets nothing back. Read places from the drawing's own numbers, or wait for the page's `load` event.
- The foot of the map, where the streams run on into the dark, is one large button that opens the years since 1990. It has only a question mark on it, on purpose: it shouldn’t be obvious or flashy, only make somebody wonder whether it can be tapped. It’s the same height at any zoom (`--foot`), because when it was drawn to the map’s own scale it was a sliver on a phone. The streams in it (`#tail`) are drawn by the page, straight down from where the map leaves them.
- On a phone, the connecting lines hide while the map is dragged sideways, to stop it stuttering. This hasn't been tried on a real iPhone, so a report from one would help.

## Rules for pictures

- A thick dark outline, filled with a few soft, flat colours. The colours, and how to draw one, are in [tools/icons/README.md](tools/icons/README.md). Buildings look like the Frankfurt schoolhouse, animals are whole shapes, and people look like Sisyphus.
- Draw a picture in `tools/icons/`, not in `index.html`: the next build would write over it.
- Show new pictures in the pull request, and wait for a yes before they go live.
- They move when they're pointed at or tapped. The trolley moves only when tapped, and runs over the five unless the side track or the lever is tapped.
- A step-by-step ends with plain text and a simple link. No gold box, and nothing that says "free".
- Don't give away how to earn the mystery badges.
- **Related pictures** share a problem, an argument or a reply to each other. Being by the same person, or in the same stream, isn't enough. Each pair is one line in `RELATED`: the two pictures' letters, then the question that they share, in a few plain words that read well from either side. The box shows it on both. Two to four strong ones are plenty, six at most, and none is fine. A new picture needs its lines there too.
- The badges for the thought experiments are copies of the map's pictures. If one is redrawn, `tools/achievements/frames.py` works out how it sits in its circle.
- Keep the credits for game-icons.net and Material Design Icons, the copyright line and the link to matterdump.substack.com.

## Rules for writing

- Plain, short and easy to read aloud.
- Honest, considered opinions are welcome. Present them as opinions.
- Most of the text and connections came from general knowledge, so check a claim before you build on it, and give your source in the pull request. The newer names were checked in December 2026 (`notes/factcheck-newer.md`).

## Links into the map

To get a link, open something on the map and press **Copy link**, beside Close. On a phone it's the chain symbol. Put these after `https://matterdump.github.io/philosomap/`:

- `#who=Hume` opens a profile.
- `#seq=trolley` opens a picture or a thought experiment.
- `#show=university-of-oxford` opens anything else by its name: a place, an institution, a movement, a school, a field, a moment or a category. Use small letters, with hyphens for spaces, and leave out "the" at the start.
- `#show=china-stream` opens a stream that shares its name with a place or a movement. `#show=china` is the place.
- `#show=1650` or `#show=500-bce` shows who was alive then.
- `#matches=Hume|Kant` lights people up.
- `#badges` opens the badges.

The parts of an opened stream don't have links yet.

The [quiz](https://github.com/matterdump/philquiz) uses `#who`, `#matches`, `#seq` and `#badges`, so keep them working. Renaming something breaks the links people have already shared to it.
