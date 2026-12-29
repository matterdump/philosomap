# The 500 newer philosophers, for the Philosomap

- `entries_*.txt`: one line per person, `Full name|dates|stream|year of main work|fields;tradition|text|key works|where to start|kind`. 399 newer people, and in `entries_older.txt` 34 who belong before 1990 (32 moves plus Dawkins and Orlando Patterson).
- `keyworks.txt`: 20 works added to people already on the map.
- `patch.py in.html out.html`: puts them all on a copy of the map. New labels are small print (they show with the Detail switch, and the post-1990 ones also need the years since 1990 open). It skips anyone already on the map, so it can be run on a newer copy. If the fields patch is already on the page, it adds the new people to the fields and traditions too; otherwise merge `fields-new.json` into fields.json (done in `fields-merged.json`) and run the fields `patch.js` after it.
- `stretch.py`: makes the years since 1990 taller (1.8 times) and the faded strip with the question mark taller (120, was 88), moving streams, pictures and names to match.
- `big.txt`: the 149 newer people shown at full size as soon as 1990 opens, which with the 101 already there makes 250. The other 250 are small print, shown with the Detail switch.
- `tidy.py`, `check.py`, `render.py`: nudge touching names sideways, list any overlaps with Detail off and on, and draw a picture of the band (late-on.png, late-off.png).
- `build.sh live.html out.html`: all of it in order.
- `preview.html`: the result on the live map version 1798509923-7512.
- `unchecked.md`: which dates were checked against the SEP most-cited site, which are only a decade, and the two disputed ones.
- `date_check.txt`, `sep_dates.txt`: the date comparison.
