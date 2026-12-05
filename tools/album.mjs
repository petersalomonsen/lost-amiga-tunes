#!/usr/bin/env node
// Render the album for distribution: every track in album.json, in order,
// trimmed after its reverb tail, as 24-bit / 44.1 kHz WAV in album/ (git-ignored).
//
//   node tools/album.mjs            # all tracks
//   node tools/album.mjs gw-shop    # just one
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const album = JSON.parse(fs.readFileSync(path.join(root, 'album.json'), 'utf8'));
const only = process.argv[2];
const outDir = path.join(root, 'album');
fs.mkdirSync(outDir, { recursive: true });
const TAIL_DB = -70;      // cut where the tail has decayed below this (dBFS, 10 ms windows)
const KEEP_S = 0.25;      // and keep this much after it

function readFloatWav(file) {
    const b = fs.readFileSync(file);
    let p = 12, rate = 0, data = null;
    while (p < b.length - 8) {
        const id = b.toString('ascii', p, p + 4), n = b.readUInt32LE(p + 4);
        if (id === 'fmt ') rate = b.readUInt32LE(p + 12);
        if (id === 'data') data = b.subarray(p + 8, p + 8 + n);
        p += 8 + n + (n & 1);
    }
    const frames = data.length / 8, L = new Float32Array(frames), R = new Float32Array(frames);
    for (let i = 0; i < frames; i++) { L[i] = data.readFloatLE(i * 8); R[i] = data.readFloatLE(i * 8 + 4); }
    return { rate, L, R };
}

function write24(file, rate, L, R) {
    const n = L.length, b = Buffer.alloc(44 + n * 6);
    b.write('RIFF', 0); b.writeUInt32LE(36 + n * 6, 4); b.write('WAVE', 8);
    b.write('fmt ', 12); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(2, 22);
    b.writeUInt32LE(rate, 24); b.writeUInt32LE(rate * 6, 28); b.writeUInt16LE(6, 32); b.writeUInt16LE(24, 34);
    b.write('data', 36); b.writeUInt32LE(n * 6, 40);
    for (let i = 0; i < n; i++) {
        for (const [k, x] of [[0, L[i]], [1, R[i]]]) {
            const v = Math.max(-8388608, Math.min(8388607, Math.round(x * 8388607)));
            b.writeIntLE(v, 44 + i * 6 + k * 3, 3);
        }
    }
    fs.writeFileSync(file, b);
}

album.tracks.forEach((t, i) => {
    if (only && t.id !== only) return;
    const tmp = path.join(root, 'renders', `${t.id}.wav`);
    execFileSync('node', [path.join(root, 'tools', 'render.mjs'), t.id, tmp], { stdio: ['ignore', 'ignore', 'inherit'] });
    const { rate, L, R } = readFloatWav(tmp);
    const w = Math.round(rate * 0.01), thr = 10 ** (TAIL_DB / 20);
    let last = 0;
    for (let s = 0; s + w <= L.length; s += w) {
        let peak = 0;
        for (let j = s; j < s + w; j++) peak = Math.max(peak, Math.abs(L[j]), Math.abs(R[j]));
        if (peak > thr) last = s + w;
    }
    const end = Math.min(L.length, last + Math.round(KEEP_S * rate));
    const name = `${String(i + 1).padStart(2, '0')} - ${t.title.replace(/[\/\\:*?"<>|]/g, '-')}.wav`;
    write24(path.join(outDir, name), rate, L.subarray(0, end), R.subarray(0, end));
    const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;
    console.log(`${name}  ${mmss(end / rate)}  (trimmed ${((L.length - end) / rate).toFixed(1)} s of silence)`);
});
