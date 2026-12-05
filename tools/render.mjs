#!/usr/bin/env node
// Render a track offline through the same song compiler, AssemblyScript build
// and wasm render loop the WebAssembly Music app uses, and write a WAV.
//
//   node tools/render.mjs comp-test [out.wav] [--tail 0] [--synth other-synth.ts] [--target streaming|apple|club]
//
// Needs a checkout of the app: JAVASCRIPTMUSIC=/path/to/javascriptmusic
// (default: ../javascriptmusic next to this repo).

import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const app = path.resolve(process.env.JAVASCRIPTMUSIC || path.join(root, '..', 'javascriptmusic'));
const args = process.argv.slice(2);
const opt = (name, dflt) => { const i = args.indexOf(`--${name}`); return i >= 0 ? args[i + 1] : dflt; };
const positional = args.filter((a, i) => !a.startsWith('--') && !(i > 0 && args[i - 1].startsWith('--')));
const [id, outArg] = positional;
if (!id) { console.error('usage: node tools/render.mjs <track-id> [out.wav]'); process.exit(2); }
const rate = Number(opt('rate', 44100));
// the headless build compiles environment.ts as-is, where SAMPLERATE is 44100
if (rate !== 44100) { console.error('only 44100 Hz: the headless synth build has SAMPLERATE = 44100 compiled in'); process.exit(2); }
const tail = Number(opt('tail', 0));
const out = outArg || path.join(root, 'renders', `${id}.wav`);

const { compileSong } = await import(path.join(app, 'wasmaudioworklet/midisequencer/songcompiler.js'));
const { buildSynthWasm } = await import(path.join(app, 'tools/instrumenttest/headless.mjs'));
const { renderSong } = await import(path.join(app, 'wasmaudioworklet/audioprobe/songrender.js'));
const { analyzeMix, formatMixReport, resolveTarget } = await import(path.join(app, 'wasmaudioworklet/audioprobe/mixanalysis.js'));

// every .ts under faust/ is importable as ../faust/<path>, like in the app
const synthPath = opt('synth', path.join(root, 'tracks', id, 'synth.ts'));   // --synth: render with another mix
const files = { 'mixes/midi.mix.ts': fs.readFileSync(synthPath, 'utf8') };
const walk = (dir) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
        const p = path.join(dir, e.name);
        if (e.isDirectory()) walk(p);
        else if (e.name.endsWith('.ts')) files[path.relative(root, p)] = fs.readFileSync(p, 'utf8');
    }
};
walk(path.join(root, 'faust'));

let t = Date.now();
const events = await compileSong(fs.readFileSync(path.join(root, 'tracks', id, 'song.js'), 'utf8'));
console.error(`song: ${events.length} events in ${Date.now() - t} ms`);
t = Date.now();
const { bytes } = buildSynthWasm(files);
console.error(`synth: ${bytes.length} bytes wasm in ${Date.now() - t} ms`);
t = Date.now();
const r = await renderSong(bytes, events, { sampleRate: rate, tailSeconds: tail });
const left = r.left, right = r.right;
console.error(`render: ${(left.length / rate).toFixed(2)} s in ${Date.now() - t} ms`);

// 32-bit float WAV
const n = left.length;
const buf = Buffer.alloc(44 + n * 8);
buf.write('RIFF', 0); buf.writeUInt32LE(36 + n * 8, 4); buf.write('WAVE', 8);
buf.write('fmt ', 12); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(3, 20); buf.writeUInt16LE(2, 22);
buf.writeUInt32LE(rate, 24); buf.writeUInt32LE(rate * 8, 28); buf.writeUInt16LE(8, 32); buf.writeUInt16LE(32, 34);
buf.write('data', 36); buf.writeUInt32LE(n * 8, 40);
let peak = 0;
for (let i = 0; i < n; i++) {
    buf.writeFloatLE(left[i], 44 + i * 8);
    buf.writeFloatLE(right[i], 48 + i * 8);
    peak = Math.max(peak, Math.abs(left[i]), Math.abs(right[i]));
}
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, buf);
console.error(`wrote ${out} (peak ${(20 * Math.log10(peak || 1e-9)).toFixed(1)} dBFS)`);

// the app's mastering measurement (probe_mix): loudness, true peak, spectrum, stereo
const target = resolveTarget({ target: opt('target', 'streaming') });
console.log(formatMixReport(analyzeMix(left, right, { sampleRate: rate, bpm: 60, songSeconds: r.songSeconds }), target));
