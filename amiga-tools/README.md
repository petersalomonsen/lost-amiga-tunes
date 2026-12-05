# Amiga sample tools (1993)

68000 assembly (ASM-One) I wrote for recording and processing the samples used in these
modules. The sounds were recorded from sample cassettes into the Amiga with a sampler on
the parallel port, then processed for clean, smooth loops. The files are kept byte for
byte as they were on the Amiga (Latin-1 text).

| File | What it is |
|---|---|
| `SampleLooper.S` | "Smooth Sample Loop Generator, Copyright © 1993 Peter Johan Salomonsen". Only the header has survived; the routine itself is lost. |
| `exciter.s` | Real-time effect under the "Digitizum Projects" name: reads the sampler, processes the signal with a delay line and plays it through Paula. The header says "ReverbV1.0". |
| `filter.s` | Real-time filter on the sampler input, the same structure as `exciter.s`. |
| `pitchshift.S` | Real-time pitch shift on the sampler input ("Pitchshiftv1.1"). |

Copies are also kept in the Amiga archive (`amigastuff`: `gravity-warrior/dev-disk/Editor/`
and `code/digitizum/`).
