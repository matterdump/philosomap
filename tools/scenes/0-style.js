// The style of the step-by-steps' moving scenes, in one place. They're drawn like the map's pictures (tools/icons/README.md):
// a thick plum outline, filled with a few soft flat colours. The colours come from the page's own variables, and OL is how thick the outline is on each side.
const SCENE = (() => {
  const names = { w: '--iw', y: '--iy', o: '--io', r: '--ir', p: '--ip', v: '--iv', s: '--is', g: '--ig', b: '--ib', a: '--ia', k: '--ik' };
  const plain = { w: '#fdf6e6', y: '#f4d484', o: '#eba877', r: '#df8080', p: '#f2bccb', v: '#b8a6e3', s: '#a9d2ec', g: '#9bd0a8', b: '#c29c7a', a: '#d5cfda', k: '#2b1040' };
  let P;
  return { OL: 3.1, FONT: '"Alegreya Sans",Optima,sans-serif',
    // the page's colours, read once
    get P() { if (P) return P; const cs = getComputedStyle(document.documentElement); P = {}; for (const n in names) P[n] = cs.getPropertyValue(names[n]).trim() || plain[n]; return P },
    // spare canvases, for things that are see-through as a whole
    spare: [] };
})();
