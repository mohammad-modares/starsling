// Starsling level tuner: for each level, find the best flight (many stars,
// long satisfying arc, ends on-screen) and suggest star + portal positions
// placed ON that flight's path, so the level is clearable by construction.
const fs = require('fs');
const path = require('path');
const html = fs.readFileSync(path.join(__dirname, 'starsling.html'), 'utf8');
const m = html.match(/<script>([\s\S]*?)<\/script>/);
const api = new Function(m[1] + '; return { simulateFlight, LEVELS, SHIP_R };')();
const { simulateFlight, LEVELS } = api;

function d2(ax, ay, bx, by) { const dx = ax - bx, dy = ay - by; return dx * dx + dy * dy; }
function arcLen(pts) {
  let L = 0;
  for (let i = 1; i < pts.length; i++) L += Math.sqrt(d2(pts[i][0], pts[i][1], pts[i - 1][0], pts[i - 1][1]));
  return L;
}
function pointAt(pts, frac) {
  const total = arcLen(pts); let acc = 0;
  for (let i = 1; i < pts.length; i++) {
    const seg = Math.sqrt(d2(pts[i][0], pts[i][1], pts[i - 1][0], pts[i - 1][1]));
    if (acc + seg >= total * frac) return pts[i];
    acc += seg;
  }
  return pts[pts.length - 1];
}
function clearOfPlanets(lv, x, y, margin) {
  for (const p of lv.planets) {
    if (Math.sqrt(d2(x, y, p.x, p.y)) < p.r + margin) return false;
  }
  return x > 50 && x < 910 && y > 50 && y < 550;
}

const out = {};
LEVELS.forEach((lv, li) => {
  const cands = [];
  for (let deg = 0; deg < 360; deg += 2) {
    for (let pw = 0.1; pw <= 1.001; pw += 0.02) {
      const res = simulateFlight(lv, (deg * Math.PI) / 180, pw, 12);
      const end = res.path[res.path.length - 1];
      const offscreen = end[0] < 0 || end[0] > 960 || end[1] < 0 || end[1] > 600;
      const len = arcLen(res.path);
      // prefer a satisfying arc: 2-6s flight, across the screen, natural end.
      // Slow orbiting flights (timeout) make a boring level, so penalise them.
      const timeScore = res.time >= 2 && res.time <= 6 ? 300 : Math.max(0, 300 - 100 * Math.abs(res.time - 4));
      const score = res.stars * 1000 + timeScore + (res.outcome === 'timeout' ? -200 : 0) - (offscreen ? 300 : 0) + Math.min(len / 10, 150);
      cands.push({ deg, pw: +pw.toFixed(2), stars: res.stars, outcome: res.outcome, time: +res.time.toFixed(2), len: Math.round(len), score: Math.round(score), path: res.path });
    }
  }
  cands.sort((a, b) => b.score - a.score);
  // pick the best flight whose path is long enough to host stars + portal
  let best = null;
  for (const c of cands) {
    if (arcLen(c.path) >= 700) { best = c; break; }
  }
  if (!best) best = cands[0];
  const n = lv.stars.length;
  const stars = [];
  for (let k = 0; k < n; k++) {
    const frac = 0.22 + (0.56 * k) / Math.max(1, n - 1); // spread 22%..78%
    let pt = pointAt(best.path, frac);
    // nudge along the path until clear of planets
    let f = frac;
    while (!clearOfPlanets(lv, pt[0], pt[1], 45) && f < 0.95) { f += 0.02; pt = pointAt(best.path, f); }
    stars.push([Math.round(pt[0]), Math.round(pt[1])]);
  }
  let portal = pointAt(best.path, 0.92);
  let f = 0.92;
  while (!clearOfPlanets(lv, portal[0], portal[1], 55) && f > 0.8) { f -= 0.02; portal = pointAt(best.path, f); }
  // keep the portal clear of the last star so the two are distinct targets
  while (stars.some(s => Math.sqrt(d2(s[0], s[1], portal[0], portal[1])) < 70) && f > 0.8) { f -= 0.02; portal = pointAt(best.path, f); }
  portal = [Math.round(portal[0]), Math.round(portal[1])];
  out['level' + (li + 1)] = { bestShot: { deg: best.deg, pw: best.pw, time: best.time, outcome: best.outcome, starsBefore: best.stars }, stars, portal };
  console.log(`level ${li + 1}: best shot ${best.deg}° pw ${best.pw} t=${best.time}s ${best.outcome} (had ${best.stars}/${n} stars) len=${best.len}px`);
  console.log(`  stars: ${JSON.stringify(stars)}`);
  console.log(`  portal: ${JSON.stringify(portal)}`);
});
fs.writeFileSync(path.join(__dirname, 'tuned-levels.json'), JSON.stringify(out, null, 2));
console.log('\nwrote tuned-levels.json');
