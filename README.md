# Throw a Baseball at Racism

A tiny three.js game. The concept of racism sits on a museum plinth at home plate. Hold to wind up, release to throw.

- Each hit cracks and dents a letter. A third hit, or two max-power "heaters", shatters it.
- Knock down all six letters to demolish it. Then it puts itself back together. Keep throwing.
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
