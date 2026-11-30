# Browser handoff — Base44 x Nitro: build + submit Starsling

**Goal:** create the Base44 account, build the game Starsling in Base44,
publish it on a Base44 URL, list it on Launchpad, and submit it to the
Base44 x Nitro Web Game Contest before **Thu 3 Dec 2026, 23:59 UTC
(Fri 4 Dec, 03:29 Tehran)**. Recommended: build on 1 Dec, submit by 2 Dec
to leave buffer. **Do not pay anything. Do not upgrade any plan. Do not
connect a wallet.**

**Contest:** https://nitropay.com/base44webgame/ — $65,000 cash.
**Reference game (same game, playable now):**
https://mohammad-modares.github.io/starsling/starsling.html
**Repo:** https://github.com/mohammad-modares/starsling
**Files the browser needs (in ~/workspace/hackathons/base44-nitro/):**
- `GAME-SPEC.md` — attach to the first Base44 prompt
- `BASE44-PROMPT.md` — the exact first prompt, paste verbatim
- `starsling.html` — the reference implementation (for visual comparison only)

## Step 1 — Base44 account (needs the user)

- Go to https://base44.com and sign up for a **free** account.
- Use Google sign-in with **luckyflopbtt@gmail.com** (Mohammad Modares).
  The free plan needs no card — if any page asks for payment, STOP and report it.
- If Google sign-in asks for a verification code or a phone tap, stop and
  ask Mohammad — do not guess, do not use another account.
- The contest submission form will ask for the Base44 account used: that is
  this account (luckyflopbtt@gmail.com).

## Step 2 — Build the game in Base44 (free plan: 25 message credits/month, max 5/day — budget them!)

- In Base44, start a **new app**. In the prompt box, click `+` → **Attach
  files** and attach `GAME-SPEC.md` from the workspace.
- Paste the **entire prompt from `BASE44-PROMPT.md` verbatim** as the first
  message, mode **Build**, and submit. That is message credit #1.
- **Do NOT use "Start from URL"** — it recreates only the visible front
  end, not the game logic. The prompt + attached spec are the build input.
  (The live reference URL above is only for visually comparing the result.)
- Wait for the build to finish, then open the preview and **playtest**:
  drag from the ship, release, collect a star, open the portal, finish
  level 1; check the dotted trajectory preview shows the full flight;
  check pause/mute/restart buttons; resize to a narrow (mobile) width and
  confirm the game still fits and plays.

## Step 3 — Fix pass (at most 2–3 chat messages, all in ONE message if possible)

- If anything is broken, send **one consolidated fix message** listing
  every issue (do NOT send one message per issue — credits are capped at
  5/day on the free plan). Keep at least 1–2 credits in reserve for 2–3 Dec.
- Known things to check: the aiming preview must simulate the FULL flight
  (not just the first second); the portal must stay grey until all stars
  are collected; asteroids must move on their orbits; a flight must end
  after 12 seconds (out of fuel); the game must not require any login.

## Step 4 — Publish on a Base44 URL

- Click **Publish**. Rename the app slug to **`starsling`** if it is free
  (expected URL: `https://starsling.base44.app` — if taken, use the closest
  free slug and report the exact URL).
- Confirm the app is **public**: open the URL in a logged-out / incognito
  window — the game must load and play immediately with **no login, no
  paywall, no download**. If Base44 shows a sign-in wall, set the app to
  public first and re-check.

## Step 5 — List on Launchpad

- Go to https://app.base44.com/launchpad/ (contest listing:
  https://app.base44.com/launchpad/contests/web-game-contest — if that
  page says the contest does not exist, use the general Launchpad listing
  and say so in the report). List the game so it can receive community
  upvotes. Report the exact listing URL.

## Step 6 — Submit the contest form

- Go to https://nitropay.com/base44webgame/ and click **Submit Your Game**.
- Fill in exactly:
  - Full name: **Mohammad Modares**
  - Email: **luckyflopbtt@gmail.com**
  - Base44 account: the account from Step 1 (luckyflopbtt@gmail.com)
  - Game title: **Starsling**
  - Game URL: the Base44 URL from Step 4
  - Description: "Starsling is a gravity slingshot arcade game: drag back
    from your ship, release to launch, and bend your flight around planets
    to collect every star and reach the portal. 10 hand-designed levels,
    a full-flight trajectory preview that shows your whole path before you
    release, combo scoring, synthesized sound, and zero logins or downloads
    — free to play in any browser."
- Submit before the deadline and **report the confirmation** (confirmation
  text / screenshot). One submission per account — do not submit twice.

## Report back

- Base44 account status (created / already existed)
- The published Base44 URL (verified public, no login)
- Launchpad listing URL
- Contest submission confirmation (exact text shown)
- Any step that failed, and exactly what is needed from Mohammad
  (code, tap, choice) to continue

## Known risks (do not treat as blockers, report honestly)

- Free-plan message credits: 25/month, max 5/day. Budget: 1 build + ≤3 fixes.
- Winners must provide ID/age/residence, payment + tax details (W-8BEN)
  and AML documents within 30 days of request. Sponsor is Overwolf Ltd.
  (Israel). Whether an Iranian national resident in Hungary passes
  verification is unverified — flag it, do not assume.
- The game must stay live and unchanged from submission until winners are
  announced (10 Dec 2026) and 90 days after.
