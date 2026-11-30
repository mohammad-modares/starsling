# Base44 first prompt for Starsling — PASTE VERBATIM

> **Paste this whole prompt as the first message in a new Base44 app
> (Build mode). Attach the file `GAME-SPEC.md` to the same message first
> (click `+` in the prompt box → Attach files) — it holds the exact level
> data and physics constants. Do NOT use "Start from URL".**

---

Build a complete browser arcade game called **Starsling** — a gravity
slingshot game. It must be ONE self-contained game page. No database, no
user accounts, no sign-in, no backend: the game is fully client-side, the
only thing saved is the best score in the browser's localStorage. Anyone
opening the URL must be able to play the full game immediately, for free,
with no login, no paywall and no download.

**The game:** The player's ship sits on a launch pad. Drag back from the
ship like a slingshot and release to launch. Planets pull the ship with
gravity — use them to curve around, collect every gold star in the level,
then fly into the glowing portal to complete the level. Crashing into a
planet, an asteroid, or flying off the screen costs one of 3 attempts per
level. A flight lasts at most 12 seconds of fuel. 10 levels, increasing
difficulty. Stars already collected stay collected between attempts.

**Signature feature — full-flight aiming preview:** while the player drags,
draw a dotted line showing the ENTIRE predicted flight (simulate it with
the exact same physics as the real launch), fading along its length. Put a
green ring at the end if the shot reaches the portal, and a red X where it
will crash. Show a power meter (0–100%) under the ship while aiming.

**Physics (use these exact values):** playfield 960×600 virtual, scaled to
fit any screen. Gravity constant 160000; each planet's mass equals its
radius; acceleration toward a planet = 160000 × mass / distance². Full pull
(150 px of drag) launches at 720 px/s, opposite the pull direction. Max
speed 950 px/s. Ship radius 10. Star pickup radius 36. Portal capture
radius 42. Physics step 1/120 s.

**Scoring:** each star is worth 100 × combo (combo = stars collected in the
current flight: 1st ×1, 2nd ×2, 3rd ×3; resets on crash). Level complete:
+500, +100 per attempt left, +time bonus up to +400 (shrinks 10/sec).
Best score in localStorage, shown on the menu and the HUD.

**Controls:** mouse or touch drag to aim, release to launch. Keyboard: R
restart level, P pause, M mute, Enter start. HUD buttons for restart,
pause and sound. HUD shows Level x/10, Score, Best, attempts as hearts,
and stars collected x/y.

**Screens:** menu (title, how-to-play, PLAY button, best score); playing
HUD; level-complete overlay with the score breakdown (base + attempts +
time) and a NEXT LEVEL button; out-of-attempts overlay with final score
and PLAY AGAIN; pause overlay with RESUME.

**Visuals:** dark space theme — deep blue gradient background, 130
twinkling stars, soft purple/blue/gold nebula blobs. Planets are glowing
gradient spheres in distinct colours (blue, red, amber, purple, teal,
pink) with a thin ring, craters, and a faint dashed circle at 2.2× radius
marking the gravity field. Stars are rotating 5-point gold stars with a
glow. The portal is a glowing ring — grey while closed, green when open —
with rotating arc segments. The ship is a sleek cyan triangle with an
engine flame while flying, a particle trail, launch burst, star-sparkle
bursts, explosion particles and screen shake on crash. A glowing launch
pad ring sits under the ship.

**Sound:** synthesize everything with WebAudio (no audio files): rising
sweep on launch, a chime that rises in pitch with the combo on collect,
low thud on crash, soft ping when the portal opens, a 4-note arpeggio on
level win, short blip on UI clicks. Mute toggle, persisted.

**Levels — build exactly these 10 (launch [x,y]; planets (x,y,r,colour);
stars; portal; asteroids orbit a planet centre):**

1. Launch [90,510]. Planet (480,300,42,blue). Stars [199,294],[480,183],
   [634,412]. Portal [607,544]. No asteroids.
2. Launch [90,90]. Planets (380,330,46,red),(640,200,34,amber). Stars
   [486,308],[770,96],[843,468]. Portal [565,429]. No asteroids.
3. Launch [90,90]. Planet (480,480,58,purple). Stars [300,280],[480,360],
   [660,280]. Portal [880,510]. One asteroid orbiting (480,480) at
   radius 150, speed 0.7, r 12.
4. Launch [880,510]. Planets (300,200,40,teal),(620,380,48,pink). Stars
   [701,306],[500,277],[282,289],[107,168]. Portal [88,146]. No asteroids.
5. Launch [90,300]. Planets (330,300,52,blue),(650,300,52,red). Stars
   [200,140],[490,300],[760,140]. Portal [880,300]. One asteroid
   orbiting each planet at radius 105, speeds +1.1 and −1.1, r 12.
6. Launch [480,520]. Planets (240,220,44,amber),(480,300,36,purple),
   (720,220,44,teal). Stars [585,307],[552,117],[436,67],[414,175].
   Portal [409,206]. One asteroid orbiting (480,300) at radius 90,
   speed 1.3, r 11.
7. Launch [90,510]. Planet (480,300,66,red). Stars [237,325],[547,208],
   [721,334]. Portal [806,442]. Two asteroids orbiting (480,300) at
   radius 160, speed 1.0, r 13, on opposite sides.
8. Launch [880,90]. Planets (250,400,50,blue),(480,180,40,pink),
   (700,420,50,amber). Stars [720,260],[480,400],[260,260]. Portal
   [90,510]. One asteroid orbiting (480,180) at radius 95, speed −1.2,
   r 12.
9. Launch [90,90]. Planets (300,300,56,purple),(660,300,56,teal). Stars
   [170,220],[420,130],[560,470],[810,320]. Portal [880,510]. One
   asteroid orbiting each planet at radius 112, speeds +1.2 and −1.2, r 12.
10. Launch [480,540]. Planets (200,240,46,red),(480,300,60,blue),
    (760,240,46,amber). Stars [180,430],[360,160],[600,160],[790,430].
    Portal [480,60]. Three asteroids orbiting (480,300) at radius 118,
    speed 1.1, r 13.

**Important details:** the portal only opens (turns green) after ALL stars
in the level are collected; flying through a closed portal does nothing.
Asteroids move on their circular orbits in real time and crash the ship
on contact. The ship must never be able to leave the game stuck: a flight
ends after 12 seconds (out of fuel) and costs an attempt, exactly like a
crash. Title the page "Starsling" with the tagline "Slingshot through
gravity. Collect every star. Reach the portal." Make it work with mouse
AND touch, and on mobile widths. Use the exact level data above — do not
invent different levels.
