# The Lost Amiga Tunes

Album project: ProTracker modules I made on the Amiga in the early 1990s,
most of them written for *Gravity Warrior*, a game we worked on in
Pure Metal Coders (PMC) that was never released. The game was later also worked on
under the name *Lappland Commando Force* (hence `mod.lcf.hiscore`).

## Listen

[![The Lost Amiga Tunes](artwork/cover-preview.png)](https://distrokid.com/hyperfollow/petersalomonsen/the-lost-amiga-tunes)

**The Lost Amiga Tunes** by Peter Salomonsen is out now (December 16, 2026) on
Spotify, Apple Music and the other streaming services:
**<https://distrokid.com/hyperfollow/petersalomonsen/the-lost-amiga-tunes>**

Or play the whole album live in your browser, from the code in this repository:
**[open it in WebAssembly Music](https://webassemblymusic.pages.dev/?gitrepo=lost-amiga-tunes&remote=https://webassemblymusic.pages.dev/gitproxy/github.com/petersalomonsen/lost-amiga-tunes.git)**.
Press play, pick another track in the song list, and edit the patterns or the mix as it plays.

### The setup in one minute

[![Remastering Amiga ProTracker modules: my setup (video)](artwork/setup-video.jpg)](https://youtu.be/551i7Q1QKdQ)

▶ [Watch on YouTube](https://youtu.be/551i7Q1QKdQ): the patterns as code, following the
music as it plays, the Faust effects, and short parts of a few songs.

## Source modules (`modules/`)

| # | Module | Length | Notes |
|---|---|---|---|
| 1 | `mod.bolger mot klippen` | 1:47 | "Bølger mot klippen" (waves against the cliff), 1993. Not from the game: my own unfinished entry for a music competition (hence `comp.test`, its other file name; same song, different title). Favourite. |
| 2 | `mod.lcf.hiscore` | 1:27 | Signed "peter j. salomonsen, may 1993, (c) digitizum 1993". Favourite. |
| 3 | `mod.gw.bonustune` | 0:23 | Gravity Warrior |
| 4 | `mod.gw.desert` | 1:01 | Gravity Warrior |
| 5 | `mod.gw.gameover` | 0:17 | Gravity Warrior |
| 6 | `mod.gw.hiscore` | 1:13 | Gravity Warrior |
| 7 | `mod.gw.levelcompleted` | 0:11 | Gravity Warrior |
| 8 | `mod.gw.missiontext` | 0:55 | Gravity Warrior |
| 9 | `mod.gw.shop` | 0:49 | Gravity Warrior |
| 10 | `mod.gw.theme-clip` | 0:31 | Gravity Warrior |
| 11 | `mod.gw.title` | 2:52 | Gravity Warrior title theme |

Total about 11:16. Order above is the source list, not a running order.

The modules are kept as they were on the Amiga. The one change: sample 1 of
`mod.bolger mot klippen` was renamed to `#peter j. salomonsen`, like the others, so the
credit shows in any player (it held the Polysix bass, which is unchanged).
They come from my private archive of Amiga work.

### The samples

The sounds were recorded from sample cassettes into the Amiga with a sampler on the
parallel port. To make the sustained sounds loop smoothly, I wrote a small tool in 68000
assembly, the Smooth Sample Loop Generator (1993; the source is lost, only its header
survived). It crossfaded the end of the loop with an earlier part of the sample: the
audio from just before the loop start was faded in over the last part of the loop, while
the loop's own end was faded out. The end of the loop then flows straight into the loop
start, without a click or a jump in the sound.

## Remaster project (WebAssembly Music)

This repo is also a [WebAssembly Music](https://webassemblymusic.pages.dev/)
project. Each track is the original module data as code, played by a
ProTracker 2.3D engine compiled to WebAssembly, then mixed and mastered:

| Path | What it is |
|---|---|
| `tracks/<id>/song.js` | the patterns as ProTracker rows (`C-2 05 A04`), the order list, and the runtime that walks it like ProTracker (Bxx, Dxx, E6x, EEx, Fxx) |
| `tracks/<id>/synth.ts` | the mix: the 4 Paula voices on MIDI channels 0–3 (pan, volume, mute/solo per voice), then Faust stereo width → exciter → room reverb → the app's `Mastering` chain |
| `faust/protracker/engine.ts` | the replayer + Paula emulation, a port of [pt2-clone](https://github.com/8bitbubsy/pt2-clone) (BSD-3) |
| `faust/protracker/samples/<id>.ts` | the 8-bit samples (generated) |
| `faust/amigastereo.dsp` | mid/side width (`width` 0 = mono, 1 = the Amiga's hard L/R); the mono sum never changes |
| `faust/amigaair.dsp` | harmonic exciter: synthesised top end for the 8-bit samples (transpiled to `amigaair.ts`) |
| `faust/amigaroom.dsp` | Zita room reverb (transpiled to `amigaroom.ts`) |
| `wasmmusic.config.json` | the track list for the app's song switcher |
| `album.json`, `tools/album.mjs` | running order and titles; renders the distribution WAVs to `album/` |
| `artwork/cover.png`, `tools/cover.py` | the album cover (3000×3000): pattern 5 of Gravity Warrior's Hiscore in phosphor green, neon title (`python tools/cover.py`, needs Pillow) |

Tools (need a checkout of the app at `../javascriptmusic`, or set `JAVASCRIPTMUSIC`):

```sh
node tools/mod2song.mjs "modules/mod.bolger mot klippen" comp-test "Bølger mot klippen"   # convert a module
node tools/mod2song.mjs modules/mod.gw.shop gw-shop "Gravity Warrior: Shop" --fade   # a loop: repeat, then fade out
node tools/render.mjs comp-test       # render renders/comp-test.wav + the app's loudness report
node tools/render.mjs comp-test --auto   # set mastering.gainDb / limiterCeilingDb in synth.ts: -14 LUFS, -1 dBTP,
                                         # without turning loud passages down more than 3 dB (--max-gr)
```

`mod2song.mjs` regenerates `song.js` and the samples, and keeps an existing
`synth.ts` (that is where the mix and master settings live).

### Sound

The engine reconstructs each voice from Paula's sample steps with an 8-tap windowed
sinc (`INTERP_SINC`), which is flat up to each sample's own Nyquist frequency without
the stepped hardware's images. `INTERP_LINEAR` is softer and `INTERP_HOLD` is the raw
Paula sound. The A500's fixed 4.4 kHz filter is off by default (`useLowpass`). Nothing
can restore what the 8-bit, 4–28 kHz samples never contained. The exciter adds
synthesised harmonics on top instead, so keep it modest.

To change a Faust effect: edit the `.dsp` in the app's Faust editor (it detects
stereo effects), or transpile it with
`node ../javascriptmusic/tools/faust2as/faust2asc.js faust/amigaair.dsp --effect --name Amigaair --for-editor --out faust/amigaair.ts`.
Don't name a parameter `freq`, because it is reserved for MIDI voices and gets renamed.

### Stereo, dynamics, endings

- **Stereo:** the voices keep the Amiga's hard L R R L panning, and `stereo.width = 0.25`
  narrows them as mid/side. Only the side signal is scaled, so the mono fold-down
  (phone, mono speaker, a car's summed channel) is unchanged; `render.mjs` reports it
  (`mono fold-down: -0.1 LU`). Bass below 120 Hz is mono in the master.
- **Dynamics:** gentle glue compression (1.5:1 from -12 dB, 25/250 ms) and the limiter.
  `--auto` raises the level only while the loud passages (95th percentile) are turned down
  by at most 3 dB, so peaky tracks (Shop, Title, Bonus Tune) sit at -15 to -17 LUFS
  instead of being squashed to -14.
- **Endings:** looping game tunes (`--fade`) play 2 s past their loop point and fade over
  6 s on the voices' channel volume, before the reverb, so the room still rings out.
  Songs with `F00` (ProTracker's stop command: Game Over, Hiscore, Level Completed,
  Mission Text) end on that row, followed by 3 s for the reverb tail.

### AI-upscaled samples (tried, not used)

`tools/upscale.py` (AudioSR) and the engine's hi-res path (`engine.setHires`) are kept,
but no track uses them. On `comp-test` the model added only about +2 dB above 6 kHz, and
it extended the samples' 8-bit hiss into audible high-frequency noise, which was most
noticeable on looped pads.

### Accuracy

`comp-test`, rendered raw (hard Amiga panning, no reverb or mastering), was compared
channel by channel with `openmpt123`. With the A500 filter off on both sides, the
loudness envelopes agree within 0.35–0.67 dB median over 2-second sections, and the
timing agrees within 35 ms over the whole song. The engine uses ProTracker's exact CIA
timer formula, so some of that drift may come from openmpt. The remaining differences
are on high-pitched samples, where linear interpolation (ours) and 8-tap sinc (openmpt)
handle the top end differently.

`gw-title` and `gw-hiscore` use the most effects (vibrato, tremolo, arpeggio,
portamento, retrigger, pattern delay). Compared per channel with the sinc engine, their
envelopes agree within 0.15–0.99 dB median, and their 100 ms spectra (60 Hz–4 kHz, so
pitch) correlate 1.000 at the median, with 97–100 % of windows above 0.9.

## License

The code is open source under the **MIT License**: the tools, the ProTracker replayer
(`faust/protracker/engine.ts`), the Faust effects, the mix and master code
(`tracks/*/synth.ts`), the runtime in each `song.js`.
Use them in your own projects.

The music is **not**: the compositions, the pattern data, the samples, the recordings and
the artwork are Copyright (c) 1993-2026 Peter Johan Salomonsen, all rights reserved.
The original modules in `modules/` may still be shared freely and unmodified in the
demoscene and module archives, in the spirit of Amiga Music Preservation. To use the
music in a production of your own, ask.

See [LICENSE](LICENSE) for the details, and [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md)
for pt2-clone (BSD-3), the Faust libraries and the fonts.
