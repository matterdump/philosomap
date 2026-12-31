#!/bin/bash
# finds a place on the mirrored map for whoever has come, moved or changed size on the usual one, then writes ../layout.json
set -e; cd "$(dirname "$0")"
[ -d font ] || { echo "Put Alegreya Sans in font/ first: r400, r500, r700, r800 and i500, as .ttf"; exit 1; }
for i in 0 1 2 3; do PART=$i OF=4 node measure.js ../../../index.html m.json & done; wait
node -e "const fs=require('fs'),o={elements:[],dots:{}};for(let i=0;i<4;i++){const q=JSON.parse(fs.readFileSync('m.json.'+i));o.elements.push(...q.elements);Object.assign(o.dots,q.dots);fs.unlinkSync('m.json.'+i)}fs.writeFileSync('m.json',JSON.stringify(o))"
for s in ${SEEDS:-1 2 3 4}; do node solve.js $s 500 out$s.json & done; wait
echo "Pick the one that says 'left 0' with the lowest cost, copy it over big.json, then run: node small.js && node export.js"
