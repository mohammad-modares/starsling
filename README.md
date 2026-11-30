# Starsling — Gravity Slingshot Arcade

An original browser game: drag back from your ship like a slingshot, release
to launch, bend your flight around planets with gravity, collect every star,
then fly into the portal. 10 levels, 3 attempts per level, combo scoring,
synthesized sound, full-trajectory aiming preview.

**Play it:** https://mohammad-modares.github.io/starsling/starsling.html
(single self-contained HTML file — no downloads, no login, no ads, no external assets)

## How to play

- **Drag** from the ship to aim — the dotted line shows your *entire* flight
  before you release, with a green ring if the shot reaches the portal and a
  red X where it will crash.
- **Release** to launch. Planets pull your ship with gravity; use them to
  curve around and grab stars.
- Collect **every star** to open the portal, then fly into it.
- Crash into a planet, an asteroid, or deep space and you lose an attempt.
  A flight lasts at most 12 seconds of fuel.
- Keys: `R` restart level · `P` pause · `M` sound · mouse or touch.

## Scoring

- Star: 100 × combo (combo grows for each star in one flight, resets on crash)
- Level complete: +500, +100 per attempt left, +time bonus (up to +400)
- Best score is saved in your browser.

## Built for the Base44 x Nitro Web Game Contest

This file is the reference implementation and design spec for the contest
entry. The contest requires the submitted game to be built with the Base44
AI platform and hosted on a Base44 URL, so the contest entry itself is
rebuilt from this spec inside Base44 (see `GAME-SPEC.md` and
`BASE44-PROMPT.md`). This standalone version is the same game, verified
playable: every level was proven beatable within 3 attempts by exhaustive
simulation (`node test-starsling.js` — grid search over launch angle × power
using the game's exact physics).

## Files

- `starsling.html` — the whole game (HTML + CSS + JS, zero dependencies)
- `GAME-SPEC.md` — the complete game specification
- `BASE44-PROMPT.md` — the exact first prompt used to build it in Base44
- `BROWSER-HANDOFF.md` — the exact steps to create the Base44 account,
  build, publish and submit the contest entry
- `test-starsling.js` — beatability verification (syntax + solvability)
- `diag-starsling.js`, `tune-starsling.js`, `apply-tune.js` — level tuning tools

## License

MIT — see `LICENSE`.
