# The Lost Amiga Tunes

Album project: ProTracker modules I made on the Amiga in the early 1990s,
most of them written for *Gravity Warrior*, a game we worked on in
Pure Metal Coders (PMC) that was never released.

## Source modules (`modules/`)

| # | Module | Length | Notes |
|---|---|---|---|
| 1 | `mod.comp.test` | 1:47 | Also saved as "Bølger mot klippen". Favourite. |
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

The original modules are kept unchanged. The full archive of my Amiga work
is in the `amigastuff` repo.

## Remaster project (WebAssembly Music)

This repo is also a [WebAssembly Music](https://webassemblymusic.pages.dev/)
project. Each track is the original module data as code, played by a
ProTracker 2.3D engine compiled to WebAssembly, then mixed and mastered:

| Path | What it is |
|---|---|
| `tracks/<id>/song.js` | the patterns as ProTracker rows (`C-2 05 A04`), the order list, and the runtime that walks it like ProTracker (Bxx, Dxx, E6x, EEx, Fxx) |
| `tracks/<id>/synth.ts` | the mix: the 4 Paula voices on MIDI channels 0–3 (pan, volume, mute/solo per voice), then Faust exciter → Faust room reverb → the app's `Mastering` chain |
| `faust/protracker/engine.ts` | the replayer + Paula emulation, a port of [pt2-clone](https://github.com/8bitbubsy/pt2-clone) (BSD-3) |
| `faust/protracker/samples/<id>.ts` | the 8-bit samples (generated) |
| `faust/amigaair.dsp` | harmonic exciter: synthesised top end for the 8-bit samples (transpiled to `amigaair.ts`) |
| `faust/amigaroom.dsp` | Zita room reverb (transpiled to `amigaroom.ts`) |
| `wasmmusic.config.json` | the track list for the app's song switcher |

Tools (need a checkout of the app at `../javascriptmusic`, or set `JAVASCRIPTMUSIC`):

```sh
node tools/mod2song.mjs modules/mod.comp.test comp-test "Bølger mot klippen"   # convert a module
node tools/render.mjs comp-test       # render renders/comp-test.wav + the app's loudness report
node tools/render.mjs comp-test --auto   # also set mastering.gainDb / limiterCeilingDb in synth.ts for -14 LUFS, -1 dBTP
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
