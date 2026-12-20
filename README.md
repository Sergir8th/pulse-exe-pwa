# Pulse.EXE (PWA)

Installable web app version of the game. Plain HTML, CSS and JavaScript, no build step.

## Put it on an iPhone
1. Unzip and upload this folder to any free HTTPS static host, for example Netlify Drop (drag the folder onto app.netlify.com/drop), GitHub Pages or Cloudflare Pages. A service worker needs HTTPS, so opening the files straight from the phone will not install it.
2. Open the site's address in Safari on the iPhone.
3. Tap Share, then Add to Home Screen, then Add.
4. Launch it from the new icon. It runs full screen and works offline after the first load.

## Notes
- Saves live in the browser's storage. The home-screen app and Safari keep separate saves.
- After editing any file, bump the CACHE name in `sw.js` so phones pick up the update.
- The pixel font loads from Google Fonts; offline it falls back to a monospace font.
- Project layout is described by the folders: `css/`, `js/` (config, state, game, draw, ui, main), `icons/`.
