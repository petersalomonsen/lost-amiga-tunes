#!/usr/bin/env python3
"""Upscale a module's samples with AudioSR, for the engine's hi-res path.

    python tools/upscale.py "modules/mod.bolger mot klippen" comptest [--samples 1,3,4] [--steps 50]

Writes faust/protracker/samples/<stem>_hires.ts (HIRES_INFO + HIRES_DATA).
Needs: audiosr (pip install audiosr; "setuptools<70" for its librosa), numpy, scipy.

Per sample:
  nominal rate = the highest Paula rate the sample is played at in the song,
                 so the engine never reads the hi-res data faster than real time
  hi-res       = the original upsampled exactly to 48 kHz at that rate
                 + only the band AudioSR adds ABOVE the original's Nyquist
The original content is kept as it is; the model only fills in the top that
8-bit samples at 4-28 kHz never had. Looped samples are upsampled with the loop
unrolled, so the loop stays seamless and the engine can read past its end.
"""
import argparse, math, os, sys, tempfile
import numpy as np
from scipy.io import wavfile
from scipy.signal import resample_poly, butter, sosfiltfilt
from fractions import Fraction

PAULA = 3546895.0
OUT_RATE = 48000
PERIODS = [856, 808, 762, 720, 678, 640, 604, 570, 538, 508, 480, 453,
           428, 404, 381, 360, 339, 320, 302, 285, 269, 254, 240, 226,
           214, 202, 190, 180, 170, 160, 151, 143, 135, 127, 120, 113]

ap = argparse.ArgumentParser()
ap.add_argument('module'); ap.add_argument('stem')
ap.add_argument('--samples', default='')
ap.add_argument('--steps', type=int, default=50)
ap.add_argument('--guidance', type=float, default=3.5)
args = ap.parse_args()
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
d = open(args.module, 'rb').read()

# ---- samples, with the same loader fixes as tools/mod2song.mjs
samples = []
for i in range(31):
    o = 20 + i * 30
    s = dict(name=d[o:o+22].split(b'\0')[0].decode('latin1').rstrip(),
             length=int.from_bytes(d[o+22:o+24], 'big') * 2, finetune=d[o+24] & 15,
             loopStart=int.from_bytes(d[o+26:o+28], 'big') * 2, loopLength=int.from_bytes(d[o+28:o+30], 'big') * 2)
    if s['loopLength'] < 2: s['loopLength'] = 2
    if s['length'] > 0 and s['loopLength'] > 2 and s['loopStart'] + s['loopLength'] > s['length']:
        over = s['loopStart'] + s['loopLength'] - s['length']
        if s['loopStart'] - over >= 0: s['loopStart'] -= over
        else: s['loopStart'], s['loopLength'] = 0, 2
    samples.append(s)
order = list(d[952:952 + d[950]])
npat = max(d[952:1080]) + 1
p = 1084 + npat * 1024
for s in samples:
    data = np.frombuffer(d[p:p + s['length']], dtype=np.int8).astype(np.float64)
    if len(data) < s['length']: data = np.concatenate([data, np.zeros(s['length'] - len(data))])
    if s['length'] >= 2 and s['loopStart'] + s['loopLength'] <= 2: data[:2] = 0
    s['data'] = data
    p += s['length']

# ---- highest playback rate per sample, walking the order list
maxrate = [0.0] * 31
last = [0] * 4
for pat in order:
    for row in range(64):
        for ch in range(4):
            o = 1084 + pat * 1024 + row * 16 + ch * 4
            b = d[o:o+4]
            period = ((b[0] & 15) << 8) | b[1]
            smp = (b[0] & 0xF0) | (b[2] >> 4)
            if smp: last[ch] = smp
            if period and last[ch]:
                ft = samples[last[ch] - 1]['finetune']
                ft = ft - 16 if ft > 7 else ft
                rate = PAULA / (period * 2 ** (-ft / 96))
                maxrate[last[ch] - 1] = max(maxrate[last[ch] - 1], rate)
wanted = {int(x) for x in args.samples.split(',') if x} or None

for _alias, _type in (('float', float), ('int', int), ('complex', complex), ('bool', bool), ('object', object)):
    if not hasattr(np, _alias): setattr(np, _alias, _type)   # AudioSR's pinned librosa uses removed NumPy aliases
import torch, torchaudio
def _load_wav(path, *a, **k):   # newer torchaudio wants torchcodec just to read a WAV
    rate, x = wavfile.read(path)
    x = np.asarray(x, dtype=np.float32)
    return torch.from_numpy(x[None, :] if x.ndim == 1 else x.T.copy()), rate
torchaudio.load = _load_wav

import audiosr
model = audiosr.build_model(model_name='basic', device='auto')

info = []      # per sample: hi-res offset, length, factor (hi-res samples per original byte)
hires = []
tmp = tempfile.mkdtemp()
for i, s in enumerate(samples):
    n = i + 1
    nominal = maxrate[i]
    if s['length'] < 64 or nominal <= 0 or (wanted and n not in wanted):
        info.append((0, 0, 0.0)); continue
    looped = s['loopLength'] > 2
    x = s['data']
    if looped:   # unroll the loop twice: continuity across the end, for upsampling and for the engine's look-ahead
        loop = x[s['loopStart']:s['loopStart'] + s['loopLength']]
        x = np.concatenate([x[:s['loopStart'] + s['loopLength']], loop, loop])
    else:
        x = np.concatenate([x, np.zeros(64)])
    # exact upsampling of the original: nominal -> 48 kHz
    frac = Fraction(OUT_RATE / nominal).limit_denominator(2000)
    base = resample_poly(x, frac.numerator, frac.denominator, window=('kaiser', 10.0))
    factor = frac.numerator / frac.denominator
    # AudioSR on the original at its nominal rate
    src = os.path.join(tmp, f's{n}.wav')
    wavfile.write(src, int(round(nominal)), (x / 128.0).astype(np.float32))
    print(f'{n:2d} {s["name"]:22s} {nominal:7.0f} Hz x{factor:.3f} ({len(x) / nominal:.2f} s)', flush=True)
    out = audiosr.super_resolution(model, src, seed=42, guidance_scale=args.guidance, ddim_steps=args.steps)
    sr = np.asarray(out, dtype=np.float64).reshape(-1)[:len(base)] * 128.0
    if len(sr) < len(base): sr = np.concatenate([sr, np.zeros(len(base) - len(sr))])
    # keep only what AudioSR adds above the original Nyquist (with a little margin)
    cut = min(0.95 * nominal / 2, 0.45 * OUT_RATE)
    top = sosfiltfilt(butter(8, cut, 'highpass', fs=OUT_RATE, output='sos'), sr)
    top = sosfiltfilt(butter(8, 20000, 'lowpass', fs=OUT_RATE, output='sos'), top)
    y = base + top
    keep = int(math.ceil((s['length'] + (s['loopLength'] if looped else 0)) * factor)) + 16
    y = y[:keep]
    print(f'   added top: {20 * math.log10(np.sqrt(np.mean(top ** 2)) / (np.sqrt(np.mean(base ** 2)) + 1e-9) + 1e-12):.1f} dB under the sample', flush=True)
    info.append((sum(len(h) for h in hires), len(y), factor))
    hires.append(np.clip(np.round(y * 256), -32768, 32767).astype(np.int16))

data = np.concatenate(hires) if hires else np.zeros(0, dtype=np.int16)
path = os.path.join(root, 'faust', 'protracker', 'samples', f'{args.stem}_hires.ts')
with open(path, 'w') as f:
    f.write(f'// Hi-res samples for {os.path.basename(args.module)}, made by tools/upscale.py (AudioSR, {args.steps} steps). Do not edit.\n')
    f.write('// The original upsampled to 48 kHz at its highest playback rate, plus the AudioSR top band.\n\n')
    f.write('// Per sample 1..31: offset, length (hi-res samples), factor (hi-res samples per original byte; 0 = not upscaled)\n')
    f.write('export const HIRES_INFO: StaticArray<f64> = [\n')
    for i, (o, l, fct) in enumerate(info):
        f.write(f'    {o}, {l}, {fct!r}, // {i + 1:02X} {samples[i]["name"]}\n')
    f.write('];\n\n// 16-bit, in units of the 8-bit sample x 256\nexport const HIRES_DATA: StaticArray<i16> = [\n')
    for k in range(0, len(data), 64):
        f.write(','.join(str(v) for v in data[k:k + 64]) + ',\n')
    f.write('];\n')
print(f'wrote {path}: {len(data)} hi-res samples ({len(data) * 2 / 1e6:.2f} MB as 16-bit)')
