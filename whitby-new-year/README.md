# New Year's Eve in Whitby

**[▶ Watch it in your browser](https://jsicentral.github.io/demos/whitby-new-year/)**

A low-poly New Year demo by **JSI (Jam and Spen Incorporated)**, December 2026.

All through the 1990s and 2000s we saw in the New Year in Whitby. This is our homage to those nights: through the
whalebone arch, into Funland for a go on the machines, round the pubs, and into the Duke of York for midnight.
Then it's up the 199 Steps for the fireworks, and a graveyard with some unexpected company. It lasts about five minutes.

![Midnight at the Duke of York](images/midnight.jpg)
![Zombie Attack II in Funland](images/funland.jpg)
![Fireworks over the harbour](images/fireworks.jpg)
![Happy New Year from the graveyard](images/graveyard.jpg)

## Run it

To run your own copy, open `index.html` in a browser. There is nothing to build or install, but you do need to be online the first
time, because three.js loads from a CDN.

| Key | Does |
|---|---|
| Space | Pause and play |
| R | Restart |
| M | Mute |
| F | Full screen |

If the browser blocks the sound, click anywhere to start it.

## How it works

There are no model files, pictures or recordings. The code makes everything when the page loads.

| File | What's in it |
|---|---|
| `film.js` | The first part, up to Funland, and the running order for the rest |
| `crawl.js` | The pub crawl and midnight |
| `finale.js` | The 199 Steps, the fireworks and the graveyard |
| `credits.js` | The credits, chrome logo and scroller |
| `whitby.js` | The whalebone arch, old town, Abbey and Pier Road |
| `arcade.js` | Funland and its games |
| `pubs.js` | The pubs inside and out, the swing bridge, poppers and streamers |
| `heights.js` | The steps, the clifftop view, the graveyard, Dracula and friends |
| `fireworks.js` | The firework display |
| `crew.js`, `pub.js` | Becaroo and Matty, and Jam and Spen |
| `models.js`, `sets.js` | Building blocks from Go Go Santa! |
| `music.js` | The soundtrack: a small Amiga-style sampled band |
| `font.js` | The chunky lettering |
| `index.html` | The page that ties it together |
| `jsi-whitby.nfo`, `file_id.diz` | The scene info files |

**The film is a function of time.** Give it a time in seconds and it works out the whole picture for that moment, so
you can jump anywhere. Try `seek(198)` in the browser console.

**Everything is counted in bars.** One bar is 1.92 seconds, so the cuts land on the music.

**The bangs match the bursts.** The picture and the soundtrack read the same list of fireworks. Each spark's flight is
worked out on the graphics chip from the time alone.

**The arcade games are drawn live** on small canvases. We made them up, so you won't find them in a real arcade.

## Who did what

- **Spen**: story, direction, graphics, web design, code, archivist
- **Jam**: music, sound effects, code, video
- **Becaroo**: honourable member, rally champion, lager connoisseur
- **Matty**: zombie slayer, karaoke king
- **Clawed** (Claude, Anthropic's AI): lead coder. Wrote the code for this demo to Spen's direction

## Tunes

Auld Lang Syne and Drunken Sailor are traditional. Ode to Joy is by Beethoven and the graveyard organ is Bach's Toccata in
D minor, both long out of copyright. The arcade tune and the march up the steps are our own.

## Third-party bits

- [three.js](https://threejs.org) r128, MIT licence, loaded from cdnjs
- Rubik Black lettering, SIL Open Font License (text in `licences/`), converted for three.js in `font.js`

The pubs and Funland are real places we love. This is a fan's tribute, and they have nothing to do with making it.

## Licence

The JSI code and artwork are under the [MIT licence](LICENSE): use it, change it, share it, just keep the notice.
The third-party bits above keep their own licences.
