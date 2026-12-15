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
- Every minute or so a random event runs for a short while (a countdown shows at the top):
  - **Sandwich mode**: you throw sandwiches. They splat, and the pieces stay where they land. Each splat shows a line from a real sandwich wrapper.
  - **Two sandwiches mode**: double-decker sandwiches at twice the size, for double damage.
  - **Discount Francis**: a cardboard Francis stands by the plinth. Every letter is 50% off, so hits do double damage. Hit him and he falls over, then pops back up.
  - **I love you mayor stingray**: Mayor Stingray loops over the field and the crowd loves him. Throw near him and he dodges, and they boo.
  - **Wouter De Backer**: a guy named Wouter De Backer stands by the plinth, and his name takes over the plaque. He hates his name. Every hit shows it, and he gets angrier until he rips off his name tag and storms off.
  - **The other Wouter De Backer**: a different guy with the same name, who loves it. Every hit shows his name and makes him happier. Sometimes both of them show up at once.
  - **Egg mode**: you throw eggs. They crack on the letters. Eggs that miss hatch, and the chicks wander the field for the rest of the game.
  - **Honey mode**: you throw honey jars. A letter hit by one gets sticky, and every ball after that sticks where it hits, until the letter shatters.
  - **Throw the catcher**: you throw the whole catcher. He tumbles through the air with his arms and legs going, lands on his back, then sits up where he landed.
  - **Seventh-inning stretch**: the crowd stands up and stretches, the letters stretch too, and the organ plays a waltz on A and C.
  - **Rain delay**: it rains, a tarp gets pulled over the word, and the crowd does the wave.
  - **Kiss cam**: the video board switches from its live TV angle to the kiss cam, which finds two letters next to each other. The crowd waits for them to kiss.
- Other things happen on their own:
  - Hats land on the letters. Knocking one off does nothing.
  - A horse walks across the field. Nothing happens.
  - When enough balls pile up, a groundskeeper on a ride-on mower shoves them into one heap.
  - A raccoon steals balls from the field one at a time and hoards them by the stands.
- The stadium organ only knows A and C. Hitting either letter plays that note, and every other letter gets a kazoo.
- Balls are never removed. They pile up where they land.
- All sounds, including the crowd, are made with WebAudio, so there are no asset files.

## Run locally

```sh
npm install
npm run dev     # rebuilds on change and serves at http://localhost:8000
```

`npm run build` writes the bundled `game.js`. The built `game.js` is committed, so the site is fully static: `index.html`, `game.js` and the `assets/` folder.

## Deploy

**GitHub Pages:** Settings → Pages → Build and deployment → Source: *Deploy from a branch*, Branch: `main`, folder `/ (root)`.

**Vercel:** Import the repo, choose Framework Preset "Other", and leave the build command empty. It serves the root as static files.

## Credits

Letters use the MgOpen Moderna Bold glyphs ("helvetiker bold") that ship with three.js. See `fonts/MgOpen-LICENSE.txt`.

Textures and night lighting are CC0 assets from ambientCG and Poly Haven. See `assets/CREDITS.md`. The stadium, the crowd and the characters are built in code.
