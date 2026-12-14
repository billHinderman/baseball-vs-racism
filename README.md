# Throw a Baseball at Racism

A tiny three.js game. The concept of racism sits on a museum plinth at home plate. Hold to wind up, release to throw.

- The catcher calls a pitch each throw: fastball, changeup, curveball, slider or sinker. Each breaks its own way but still lands on your aim point at full power. Shake off a call with the button, right-click or `S`.
- Each hit cracks and dents a letter. A third hit, or two max-power throws, shatters it.
- Knock down all six letters to demolish it. Then it puts itself back together. Keep throwing.
- Every few calls the catcher offers the "racist pitch", promising 3× damage. Shake it off to score RESTRAINT. Throw it and it feeds the word instead: the word heals, grows and gets tougher, the crowd goes silent, the ball comes back and cracks your screen, and the game pauses on a short reflection.
- Knock out letters to spell something else:
  - **RAM** (C-I-S gone): you throw balls of RAM sticks.
  - **RA** (C-I-S-M gone): the sun god rises, in sunglasses, and it turns to day. Hit the sun with a full-power throw and a plague of locusts comes for you.
  - **CIS** (R-A-M gone): every pitch flies dead straight, with no break and no drop.
  - **R** (only R left): your ball is a letter R.
  - ...and twelve more hidden words. No hints. Go find them.
- Throw a ball cleanly through the hole in the C and it's basketball from then on: bouncy basketballs, swishes and bricks.
- Balls are never removed. They pile up where they land.
- LEX, your Codex Companion, is a hovering drone that interrupts play with real baseball integration history (Fleet Walker, Rube Foster, Jackie Robinson, Larry Doby, Satchel Paige, Toni Stone, Effa Manley, Buck O'Neil, Hank Aaron, Frank Robinson, Josh Gibson and more), delivered with far too much drama. Every entry unlocks into a Codex you can reread, with the plain record next to LEX's version. Facts were checked against SABR, the National Baseball Hall of Fame and MLB.com.
- Your character has opinions, shown as subtitles and read aloud by the browser's built-in voice (SOUND mutes it).
- It is now annoyingly AAA: XP for everything, inflated damage numbers and crits, level-ups, 27 achievements, a 100-tier battle pass with a locked premium track, loot crates of ball skins with a rarity reel, daily login rewards every session, a slow-mo killcam with letterboxing, and bloom, film grain, chromatic aberration and lens flares. The graphics menu only partly works, as is tradition. Nothing is for sale. Progress is saved in your browser.
- All sounds, including the crowd, are made with WebAudio, so there are no asset files.

## Run locally

```sh
npm install
npm run dev     # rebuilds on change and serves at http://localhost:8000
```

`npm run build` writes the bundled `game.js`. The built `game.js` is committed, so the site is fully static: `index.html` + `game.js`.

## Deploy

**GitHub Pages:** Settings → Pages → Build and deployment → Source: *Deploy from a branch*, Branch: `main`, folder `/ (root)`.

**Vercel:** Import the repo, choose Framework Preset "Other", and leave the build command empty. It serves the root as static files.

## Credits

Letters use the MgOpen Moderna Bold glyphs ("helvetiker bold") that ship with three.js. See `fonts/MgOpen-LICENSE.txt`.
