# Go Go Santa!

**[▶ Watch it in your browser](https://jsicentral.github.io/demos/go-go-santa/)**

A low-poly Christmas demo by **JSI (Jam and Spen Incorporated)**, December 2026.

Santa oversleeps inside a giant snowy JSI. Rudolph wakes him up, the sleigh takes off, the presents get
delivered, and everyone ends up down the pub. Then come the credits, greetings, and a stage where you can
spin every 3D model and see its wireframe.

![The sleigh about to leave](images/sleigh.jpg)
![Santa, Jam and Spen in The JSI Arms](images/pub.jpg)
![The credits and model stage](images/credits.jpg)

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

There are no model files, textures or recordings. The code makes everything when the page loads.
The only stored pictures are the three pixel-art logos, and `logos/` has the scripts that draw those.

| File | What's in it |
|---|---|
| `models.js` | The cast: Santa, reindeer, elves, sleigh, workshop and more, built from tubes, blobs and boxes |
| `sets.js` | Snow, forest, clouds, houses and the giant snow letters |
| `pub.js` | Jam, Spen, the village and The JSI Arms |
| `film.js` | Every shot in the story |
| `music.js` | The soundtrack: a small Amiga-style sampled band |
| `xmas.js` | The credits screen, drawn pixel by pixel at 456 x 256 |
| `show.js` | The model turntable and wireframe scan |
| `font.js` | The few letters used for the 3D speech |
| `index.html` | The page that ties it together |
| `jsi-gogosanta.nfo`, `file_id.diz` | The scene info files |

**The film is a function of time.** `film.js` takes a time in seconds and works out the whole picture for
that moment. Nothing depends on the frame before, so you can jump anywhere. Try `seek(42)` in the browser
console.

**The music is made like a tracker module.** `music.js` builds short 8-bit-flavoured samples, then plays them at
different speeds for different notes. The tunes are traditional carols.

**The credits use an old-school framebuffer.** Each pixel is written into an array, including the candy cane,
the scroller riding along it and the snow.

**The wireframe scan draws the model twice.** The part above the line is one style and the part below is the
other. The wireframe uses an unlit material, because lit flat-shaded lines came out black on some phones.

## Redraw the logos

```
pip install numpy pillow scipy
cd logos
python3 credits_logos.py
python3 title_logo.py
```

The pictures are embedded in `index.html` (title) and `xmas.js` (credits) as base64, so paste new ones in there.

## Who did what

- **Spen**: story, direction, graphics, web design, code, archivist
- **Jam**: music, sound effects, code, video
- **Creavy**: graphics
- **Clawed** (Claude, Anthropic's AI): lead coder. Wrote the code for this demo to Spen's direction
- **Ty**: comedy and foolishness

Hats off to **Crass**, whose *Merry Crackmass* inspired the credits screen.

## Third-party bits

- [three.js](https://threejs.org) r128, MIT licence, loaded from cdnjs
- font8x8 pixel font, public domain
- Titan One and Lobster, SIL Open Font License (texts in `logos/fonts/`)
- A few capitals from helvetiker bold (MgOpen Moderna), as shipped with three.js

## Licence

The JSI code and artwork are under the [MIT licence](LICENSE): use it, change it, share it, just keep the notice.
The third-party bits above keep their own licences.
