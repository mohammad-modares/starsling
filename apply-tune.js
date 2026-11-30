// Apply tuned star/portal positions (tuned-levels.json) to starsling.html LEVELS.
// Launch pads, planets and asteroids are kept as designed; only stars and
// portal move, onto a real flight path found by tune-starsling.js.
const fs = require('fs');
const path = require('path');
const dir = __dirname;
const tuned = JSON.parse(fs.readFileSync(path.join(dir, 'tuned-levels.json'), 'utf8'));
const html = fs.readFileSync(path.join(dir, 'starsling.html'), 'utf8');
const m = html.match(/<script>([\s\S]*?)<\/script>/);
const api = new Function(m[1] + '; return { LEVELS };')();
const levels = api.LEVELS;

function fmtPts(pts) { return '[ ' + pts.map(p => '[' + p[0] + ', ' + p[1] + ']').join(', ') + ' ]'; }

const blocks = levels.map((lv, i) => {
  const t = tuned['level' + (i + 1)];
  const planets = lv.planets.map(p => `{x: ${p.x}, y: ${p.y}, r: ${p.r}, color: '${p.color}'}`).join(', ');
  const asts = lv.asteroids.map(a => `{cx: ${a.cx}, cy: ${a.cy}, orbit: ${a.orbit}, a0: ${a.a0}, speed: ${a.speed}, r: ${a.r}}`).join(',\n                 ');
  return `  { launch: [${lv.launch[0]}, ${lv.launch[1]}],
    planets: [ ${planets} ],
    stars: ${fmtPts(t.stars)},
    portal: [${t.portal[0]}, ${t.portal[1]}],
    asteroids: [${asts ? ' ' + asts + ' ' : ''}] }`;
});

const newLevels = 'var LEVELS = [\n' + blocks.join(',\n') + '\n];';
const out = html.replace(/var LEVELS = \[[\s\S]*?\n\];/, newLevels);
if (out === html) { console.error('FAIL: LEVELS block not replaced'); process.exit(1); }
fs.writeFileSync(path.join(dir, 'starsling.html'), out);
console.log('applied tuned stars/portal to all 10 levels');
levels.forEach((lv, i) => {
  const t = tuned['level' + (i + 1)];
  console.log(`level ${i + 1}: stars ${JSON.stringify(t.stars)} portal ${JSON.stringify(t.portal)}`);
});
