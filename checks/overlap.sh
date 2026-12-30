#!/bin/bash
# all of overlap.js, split up. overlap.sh [page] [gap]
f=${1:-$(dirname "$0")/../index.html}; g=${2:-0}; for i in $(seq 0 11); do node $(dirname "$0")/overlap.js $f $g $i/12 > /tmp/ov.$i 2>&1 & done; wait; cat /tmp/ov.* | sort -u | sort -t'|' -k1,1 -k2,2
