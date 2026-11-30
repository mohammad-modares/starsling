// Starsling verification (Node): extracts the game's <script> from
// starsling.html, loads the pure logic (no DOM), and verifies:
//  1. the script parses
//  2. no NaN appears in any simulated flight
//  3. launch / stars / portal are not inside any planet
//  4. COVERAGE: every level is beatable within 3 attempts. Stars persist
//     between launches, so a level is beatable if a greedy set cover over
//     all (angle x power) flights collects every star in <= 3 flights,
//     AND at least one flight passes through the portal.
//     (One-flight clears are reported too, but are NOT required.)
const fs = require('fs');
const path = require('path');

const html = fs.readFileSync(path.join(__dirname, 'starsling.html'), 'utf8');
const m = html.match(/<script>([\s\S]*?)<\/script>/);
if (!m) { console.error('FAIL: no <script> block found'); process.exit(1); }

let api;
try {
  api = new Function(m[1] + '; return { simulateFlight, LEVELS, STAR_R, PORTAL_R };')();
} catch (e) {
  console.error('FAIL: script does not parse:', e.message);
  process.exit(1);
}
console.log('syntax: OK');
const { simulateFlight, LEVELS, STAR_R, PORTAL_R } = api;
let failures = 0;

function d2(ax, ay, bx, by) { const dx = ax - bx, dy = ay - by; return dx * dx + dy * dy; }

LEVELS.forEach((lv, li) => {
  const tag = 'level ' + (li + 1);
  const n = lv.stars.length;
  // sanity: launch / stars / portal clear of planets
  for (const p of lv.planets) {
    if (d2(lv.launch[0], lv.launch[1], p.x, p.y) < (p.r + 10) * (p.r + 10)) { console.log(`FAIL ${tag}: launch inside planet`); failures++; }
    if (d2(lv.portal[0], lv.portal[1], p.x, p.y) < (p.r + PORTAL_R) * (p.r + PORTAL_R)) { console.log(`FAIL ${tag}: portal inside planet`); failures++; }
    lv.stars.forEach((s, si) => {
      if (d2(s[0], s[1], p.x, p.y) < (p.r + STAR_R) * (p.r + STAR_R)) { console.log(`FAIL ${tag}: star ${si + 1} inside planet`); failures++; }
    });
  }
  // grid search: collect per-flight star bitmask + portal pass
  const flights = [];
  let portalReachable = false, oneFlightClears = 0, flightsGe2 = 0;
  for (let deg = 0; deg < 360; deg += 2) {
    for (let pw = 0.1; pw <= 1.001; pw += 0.02) {
      const res = simulateFlight(lv, (deg * Math.PI) / 180, pw, 12);
      for (const pt of res.path) {
        if (!isFinite(pt[0]) || !isFinite(pt[1])) { console.log(`FAIL ${tag}: NaN in flight path`); failures++; break; }
      }
      // recompute star mask + portal pass from the sampled path (same radii as the game)
      let mask = 0, portal = false;
      for (const pt of res.path) {
        for (let s = 0; s < n; s++) {
          if (d2(pt[0], pt[1], lv.stars[s][0], lv.stars[s][1]) < STAR_R * STAR_R) mask |= (1 << s);
        }
        if (d2(pt[0], pt[1], lv.portal[0], lv.portal[1]) < PORTAL_R * PORTAL_R) portal = true;
      }
      if (portal) portalReachable = true;
      if (mask === (1 << n) - 1 && portal && res.outcome === 'portal') oneFlightClears++;
      const bits = mask.toString(2).split('1').length - 1;
      if (bits >= 2) flightsGe2++;
      if (mask) flights.push(mask);
    }
  }
  // greedy set cover: min flights to collect all stars
  const full = (1 << n) - 1;
  let uncovered = full, coverFlights = 0;
  const pool = flights.slice();
  while (uncovered && coverFlights < 10) {
    let bestMask = 0, bestGain = 0;
    for (const mk of pool) {
      const gain = (mk & uncovered).toString(2).split('1').length - 1;
      if (gain > bestGain) { bestGain = gain; bestMask = mk; }
    }
    if (bestGain === 0) break;
    uncovered &= ~bestMask;
    coverFlights++;
  }
  const beatable = uncovered === 0 && coverFlights <= 3 && portalReachable;
  console.log(`${tag}: stars=${n} min-flights-to-collect-all=${uncovered === 0 ? coverFlights : 'IMPOSSIBLE'} ` +
    `portal-reachable=${portalReachable} flights-collecting-2+=${flightsGe2} one-flight-clears=${oneFlightClears} => ${beatable ? 'BEATABLE' : 'NOT BEATABLE'}`);
  if (!beatable) { console.log(`FAIL ${tag}: not beatable in 3 attempts`); failures++; }
});

console.log(failures === 0 ? 'ALL CHECKS PASSED' : `FAILURES: ${failures}`);
process.exit(failures === 0 ? 0 : 1);
