#!/bin/bash
# build.sh live.html out.html : trolley sequence, loop, surgeon, reading links and full-height step sheets
set -e; D=$(dirname "$0"); T=$(mktemp -d)
python3 $D/patch.py "$1" $T/a.html; python3 $D/loop.py $T/a.html $T/b.html; python3 $D/front.py $T/b.html $T/f.html; python3 $D/surgeon.py $T/f.html $T/c.html; python3 $D/reading.py $T/c.html $T/d.html; python3 $D/fit.py $T/d.html "$2"; rm -rf $T
