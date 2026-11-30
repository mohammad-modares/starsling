// Starsling level diagnostic: for each level, find the flights that collect the
// most stars and get closest to the portal, so star/portal positions can be
// placed on a real flight path.
const fs = require('fs');
const path = require('path');
const html = fs.readFileSync(path.join(__dirname, 'starsling.html'), 'utf8');
const m = html.match(/<script>([\s\S]*?)<\/script>/);
const api = new Function(m[1] + '; return { simulateFlight, LEVELS };')();
const { simulateFlight, LEVELS } = api;

function d2(ax, ay, bx, by) { const dx = ax - bx, dy = ay - by; return dx * dx + dy * dy; }

LEVELS.forEach((lv, li) => {
  const cands = [];
  for (let deg = 0; deg < 360; deg += 2) {
    for (let pw = 0.1; pw <= 1.001; pw += 0.02) {
      const res = simulateFlight(lv, (deg * Math.PI) / 180, pw, 12);
      // min distance from path to portal
      let minPortal = Infinity;
      for (const pt of res.path) {
        const d = Math.sqrt(d2(pt[0], pt[1], lv.portal[0], lv.portal[1]));
        if (d < minPortal) minPortal = d;
      }
      cands.push({ deg, pw: +pw.toFixed(2), stars: res.stars, outcome: res.outcome, time: +res.time.toFixed(2), minPortal: Math.round(minPortal), end: res.path[res.path.length - 1].map(v => Math.round(v)) });
    }
  }
  // rank: most stars, then smallest minPortal, then longest time
  cands.sort((a, b) => (b.stars - a.stars) || (a.minPortal - b.minPortal) || (b.time - a.time));
  console.log(`\n=== level ${li + 1} (stars=${lv.stars.length}, portal=[${lv.portal}]) ===`);
  cands.slice(0, 5).forEach(c => {
    console.log(`  ${c.deg}° pw ${c.pw} stars ${c.stars}/${lv.stars.length} ${c.outcome} t=${c.time}s minPortal=${c.minPortal}px end=[${c.end}]`);
  });
  // how many combos clear it (fine grid)
  const clearing = cands.filter(c => c.stars === lv.stars.length && c.minPortal <= 34);
  console.log(`  clearing combos (fine grid): ${clearing.length}`);
});
