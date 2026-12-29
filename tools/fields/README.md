# Fields and religious traditions for the Philosomap

- `fields.json`: the 14 fields and 5 religious traditions, each with a line of text, a Stanford Encyclopedia link where one is known, and other names people may type. Under `tags`, every person on the map by their key: main fields, then `;` and a tradition. A code ending in `?` is a guess and stays off the map until someone confirms it (delete the `?`).
- `patch.js live.html fields.json new.html`: adds the fields and traditions to the second search box, a "fields / religious traditions" line under the boxes that opens a list of each, "Main fields" and "Religious tradition" rows on each person's sheet, and "Other fields" links on each field. It stops if any edit doesn't match exactly once. Names in `fields.json` that aren't on the map are listed and skipped, so it can be run again after the list of names changes; add tags for new people to `fields.json` first.
- A tradition goes on only if at least `threshold` (15) people share it. Jainism (6) and Sikhism (1) don't reach it; Daoism and Confucianism already have streams of their own.
- A field lights up everyone in it, small print included. People since 1990 wait behind a "Show N more" button, because that opens the years below 1990 for the whole map.
- `list.md`: who is in each field and tradition, for checking.
