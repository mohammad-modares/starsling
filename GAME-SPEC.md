# Starsling — Game Specification

**Title:** Starsling
**Tagline:** Slingshot through gravity. Collect every star. Reach the portal.
**Type:** Single-page browser arcade game. 2D canvas, no external assets
(no images, fonts, or audio files — all art is drawn on canvas, all sound
is synthesized with WebAudio). No login, no download, no paywall, free to play.
**Reference implementation (same game, playable now):**
https://mohammad-modares.github.io/starsling/starsling.html
**Repo:** https://github.com/mohammad-modares/starsling

## Core loop

1. The ship sits on a launch pad. The player **drags back** from the ship
   like a slingshot and **releases** to launch.
2. Planets bend the flight with gravity. The player uses gravity to curve
   around and collect **every star** in the level.
3. Collecting all stars **opens the portal** (it glows green). Flying into
   the open portal completes the level.
4. Crashing into a planet, an asteroid, or flying off the screen (deep
   space) costs one attempt. A flight lasts at most **12 seconds of fuel** —
   after that the ship runs out of fuel and the attempt ends.
5. **3 attempts per level.** Stars already collected stay collected between
   attempts in the same level. 10 levels, increasing difficulty.

## Aiming preview (the signature feature)

While the player drags, a **dotted line shows the entire predicted flight**
(simulated with the exact same physics as the real launch), fading along its
length. A **green ring** marks the end point if the shot reaches the portal;
a **red X** marks where it will crash. A power meter (0–100%) shows under
the ship while aiming.

## Physics (exact values)

- Virtual playfield: **960 × 600**, scaled to fit any screen (keeps aspect).
- Gravity constant **G = 160000**. Each planet's mass equals its radius.
  Acceleration toward a planet = G × mass / distance² (softened inside
  0.9 × radius so the force never explodes).
- Launch: pull back up to **150 px** for full power; full power = **720 px/s**.
  Launch direction is opposite the pull (slingshot).
- Max ship speed **950 px/s**. Physics substep **1/120 s**.
- Ship radius **10 px**. Star pickup radius **36 px**. Portal capture
  radius **42 px**.
- Asteroids orbit a planet centre on a circle (orbit radius, start angle,
  angular speed, radius given per level).

## Scoring

- Star: **100 × combo**. Combo = stars collected in the current flight
  (1st star ×1, 2nd ×2, 3rd ×3…); resets to 0 on a crash.
- Level complete: **+500**, **+100 per attempt left**, **+time bonus**
  (max +400, shrinking 10 points per second spent on the level).
- Best score saved in the browser (localStorage), shown on the menu and HUD.

## Controls

- **Mouse or touch:** press on the ship (or anywhere), drag back, release.
- **R** restart level · **P** / Esc pause · **M** mute · **Enter** start.
- HUD buttons: Restart level, Pause, Sound. HUD shows: Level x/10, Score,
  Best, attempts (hearts), stars collected x/y.

## Screens

- **Menu:** title, how-to-play, PLAY button, best score.
- **Playing:** HUD + canvas. Hint text on level 1 ("Drag back from the
  ship, then release to launch").
- **Level complete:** score breakdown (base + attempts + time), total,
  NEXT LEVEL button (on level 10: "YOU BEAT THE GAME!" + PLAY AGAIN).
- **Out of attempts:** final score, reached level, best score, PLAY AGAIN.
- **Pause:** overlay with RESUME.

## Visuals

- Deep-space background: dark blue gradient, 130 twinkling stars,
  soft nebula blobs (purple/blue/gold).
- Planets: radial-gradient spheres in distinct colours (blue, red, amber,
  purple, teal, pink) with glow, a thin ring, craters, and a **faint dashed
  circle at 2.2× radius marking the gravity field**.
- Stars: rotating 5-point gold stars with glow and pulsing size.
- Portal: glowing ring (grey while closed, green when open) with rotating
  arc segments.
- Ship: sleek cyan triangle with engine glow and flame while flying;
  particle trail behind it; launch burst, star-sparkle burst, explosion
  particles and screen shake on crash; white flash on crash.
- Launch pad: glowing ring + base line under the ship.

## Sound (all synthesized, WebAudio — no files)

- Launch: rising sawtooth sweep + noise. Collect: chime rising in pitch
  with the combo. Crash: low thud + noise burst. Portal open: soft ping.
  Level win: 4-note arpeggio. UI click: short blip. Mute toggle persisted.

## Levels (exact data)

Format per level: launch [x, y]; planets [{x, y, r, colour}];
stars [[x, y], …]; portal [x, y];
asteroids [{cx, cy (orbit centre), orbit (radius), a0 (start angle),
speed (rad/s), r}].

| # | Launch | Planets (x, y, r) | Stars | Portal | Asteroids |
|---|--------|-------------------|-------|--------|-----------|
| 1 | [90, 510] | (480, 300, 42) blue | [199, 294], [480, 183], [634, 412] | [607, 544] | — |
| 2 | [90, 90] | (380, 330, 46) red; (640, 200, 34) amber | [486, 308], [770, 96], [843, 468] | [565, 429] | — |
| 3 | [90, 90] | (480, 480, 58) purple | [300, 280], [480, 360], [660, 280] | [880, 510] | orbit 150 around (480, 480), speed 0.7, r 12 |
| 4 | [880, 510] | (300, 200, 40) teal; (620, 380, 48) pink | [701, 306], [500, 277], [282, 289], [107, 168] | [88, 146] | — |
| 5 | [90, 300] | (330, 300, 52) blue; (650, 300, 52) red | [200, 140], [490, 300], [760, 140] | [880, 300] | orbit 105 around each planet, speed ±1.1, r 12 |
| 6 | [480, 520] | (240, 220, 44) amber; (480, 300, 36) purple; (720, 220, 44) teal | [585, 307], [552, 117], [436, 67], [414, 175] | [409, 206] | orbit 90 around (480, 300), speed 1.3, r 11 |
| 7 | [90, 510] | (480, 300, 66) red | [237, 325], [547, 208], [721, 334] | [806, 442] | orbit 160 around (480, 300), speed 1.0, r 13 (×2, opposite sides) |
| 8 | [880, 90] | (250, 400, 50) blue; (480, 180, 40) pink; (700, 420, 50) amber | [720, 260], [480, 400], [260, 260] | [90, 510] | orbit 95 around (480, 180), speed −1.2, r 12 |
| 9 | [90, 90] | (300, 300, 56) purple; (660, 300, 56) teal | [170, 220], [420, 130], [560, 470], [810, 320] | [880, 510] | orbit 112 around each planet, speed ±1.2, r 12 |
| 10 | [480, 540] | (200, 240, 46) red; (480, 300, 60) blue; (760, 240, 46) amber | [180, 430], [360, 160], [600, 160], [790, 430] | [480, 60] | orbit 118 around (480, 300), speed 1.1, r 13 (×3) |

Levels 1–7 have 3 stars, levels 4/6/9/10 have 4 stars. Every level was
proven beatable within 3 attempts by exhaustive simulation over launch
angle × power using the game's exact physics (see `test-starsling.js`).

## Hard requirements (contest rules)

- Built with the Base44 platform, hosted on a **Base44 URL** (no custom domain).
- Free to play in full, **no login / registration / paywall / in-app purchase**.
- Original game, new build, no copyrighted or trademarked material.
- Stays live and unchanged from submission until winners are announced
  (10 Dec 2026) and 90 days after.
- One submission per account. No database, no user accounts, no backend:
  the game is a single self-contained page; the only persistence is the
  best score in the browser's localStorage.
