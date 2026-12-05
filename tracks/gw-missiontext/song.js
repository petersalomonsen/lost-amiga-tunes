// Gravity Warrior: Mission Text
// Peter J. Salomonsen, 1993. Converted from the ProTracker module mod.gw.missiontext.
//
// The patterns below are the original module data, one line per row and one
// cell per channel: note, sample (hex), effect (hex), as ProTracker shows them.
// Edit them like a tracker. The playback engine is faust/protracker/engine.ts,
// driven from synth.ts; the runtime at the bottom walks the order list.

setBPM(60); // one beat = one second: tempo comes from the Fxx commands in the patterns

const samples = {
    0x02: "    digitizum 1992",
    0x03: "",
    0x04: "                    p",
    0x05: "                   pu",
};

const patterns = [];

patterns[0] = `
B-1 02 C01 | D-2 02 C01 | --- 00 F06 | --- 00 F38
--- 00 A10 | --- 00 A10 | B-1 03 C01 | --- 05 C00
--- 00 A10 | --- 00 A10 | --- 00 EA1 | --- 00 000
--- 00 A10 | --- 00 A10 | --- 00 EA2 | --- 00 000
D-2 00 312 | F#2 00 312 | --- 00 EA3 | --- 00 000
--- 00 A10 | --- 00 A10 | --- 00 EA3 | --- 00 000
--- 00 A10 | --- 00 A20 | --- 00 EA2 | --- 00 000
--- 00 A10 | --- 00 A20 | --- 00 EA1 | --- 00 000
--- 00 000 | F-2 00 302 | --- 00 EA1 | --- 00 000
--- 00 A10 | --- 00 510 | --- 00 EA1 | --- 00 000
--- 00 A10 | --- 00 A10 | --- 00 EA1 | --- 00 000
--- 00 A01 | --- 00 A01 | --- 00 EA1 | --- 00 000
--- 00 A01 | --- 00 A01 | --- 00 EA1 | --- 00 000
--- 00 A01 | --- 00 A02 | --- 00 EB1 | --- 00 000
--- 00 A01 | --- 00 A02 | --- 00 EB1 | --- 00 000
--- 00 A02 | --- 00 A02 | --- 00 EB1 | --- 00 000
D-2 00 3F0 | F#2 00 3F0 | --- 00 EB1 | --- 00 000
--- 00 A20 | --- 00 A20 | --- 00 EB1 | --- 00 000
--- 00 A20 | --- 00 A20 | --- 00 EB1 | --- 00 000
--- 00 A10 | --- 00 A10 | --- 00 EB1 | --- 00 000
F#2 00 312 | B-2 00 312 | --- 00 EA2 | --- 00 000
--- 00 A10 | --- 00 A10 | --- 00 EA2 | --- 00 000
--- 00 A10 | --- 00 A20 | --- 00 EA2 | --- 00 000
--- 00 A10 | --- 00 A20 | --- 00 EA1 | --- 00 000
--- 00 000 | A#2 00 302 | C#2 00 EA1 | --- 00 000
--- 00 A10 | --- 00 510 | --- 00 EA1 | --- 00 000
--- 00 A10 | --- 00 A10 | --- 00 EB1 | --- 00 000
--- 00 A01 | --- 00 A01 | --- 00 EB1 | --- 00 000
--- 00 A01 | --- 00 A01 | --- 00 EB1 | --- 00 000
--- 00 A01 | --- 00 A02 | --- 00 EB1 | --- 00 000
--- 00 A01 | --- 00 A02 | --- 00 EB1 | --- 00 000
--- 00 A02 | --- 00 A02 | --- 00 EB1 | --- 00 000
E-2 00 3F0 | B-2 00 3F0 | D-2 00 EB1 | --- 00 000
--- 00 000 | --- 00 A10 | --- 00 EB1 | --- 00 000
D-2 00 300 | --- 00 A10 | --- 00 EB1 | --- 00 000
--- 00 000 | --- 00 A10 | --- 00 EB1 | --- 00 000
C#2 00 300 | A-2 00 300 | E-2 04 C05 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 EA1 | --- 00 000
--- 00 000 | E-2 00 000 | --- 00 EA1 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 EA1 | --- 00 000
D-2 00 300 | F#2 00 308 | A-2 00 3F0 | D-1 00 C02
--- 00 000 | --- 00 000 | --- 00 EA1 | --- 00 A20
C#2 00 300 | E-2 00 3F0 | --- 00 000 | --- 00 A10
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 EA1
B-1 00 300 | D-2 00 300 | --- 00 000 | G-1 00 EA1
--- 00 A10 | --- 00 A01 | --- 00 000 | --- 00 EA1
--- 00 A10 | --- 00 A01 | B-2 00 3F0 | --- 00 EA1
--- 00 A10 | --- 00 A01 | --- 00 000 | --- 00 EA1
A-1 00 300 | F#2 04 C0A | F#2 00 C18 | D-2 00 C10
--- 00 A01 | --- 00 EA3 | --- 00 A10 | --- 00 A10
--- 00 A01 | --- 00 EA3 | A-2 00 3F0 | --- 00 A10
--- 00 A01 | --- 00 EA3 | --- 00 A10 | --- 00 A10
--- 00 A01 | E-2 00 3F0 | --- 00 A10 | C#2 00 000
--- 00 A01 | --- 00 EA4 | --- 00 A10 | --- 00 000
D-3 05 C02 | --- 00 EA4 | B-2 00 502 | --- 00 000
--- 00 A20 | --- 00 EA4 | --- 00 A01 | --- 00 000
--- 00 A20 | --- 00 EA4 | --- 00 000 | B-1 00 000
--- 00 A20 | --- 00 EA4 | --- 00 A10 | --- 00 A10
--- 00 A10 | F#2 00 300 | --- 00 A10 | --- 00 A10
--- 00 A10 | --- 00 000 | --- 00 A20 | --- 00 A10
C#3 00 3F0 | --- 00 000 | A#2 00 300 | F#1 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 A01 | --- 00 A01 | --- 00 A01 | --- 00 A01
--- 00 A01 | --- 00 A01 | --- 00 A01 | --- 00 A01
`;

patterns[1] = `
--- 00 EB2 | --- 00 EB2 | --- 00 EB2 | --- 00 EB2
--- 00 EB2 | --- 00 EB2 | --- 00 EB2 | --- 00 EB2
--- 00 EB3 | --- 00 EB3 | --- 00 EB3 | --- 00 EB3
--- 00 EB4 | --- 00 EB4 | --- 00 EB4 | --- 00 EB4
--- 00 EB4 | --- 00 EB4 | --- 00 EB4 | --- 00 EB4
--- 00 EB4 | --- 00 EB4 | --- 00 EB5 | --- 00 EB4
--- 00 EB4 | --- 00 EB4 | --- 00 EB5 | --- 00 EB4
--- 00 EB3 | --- 00 EB2 | --- 00 EB4 | --- 00 EB4
--- 00 EB2 | --- 00 EB1 | --- 00 EB3 | --- 00 EB3
--- 00 EB1 | --- 00 EB1 | --- 00 EB2 | --- 00 EB2
--- 00 EB1 | --- 00 EB1 | --- 00 EB1 | --- 00 EB1
--- 02 C00 | --- 02 C00 | --- 00 000 | --- 00 D00
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
`;

patterns[2] = `
B-1 00 C03 | D-2 00 C03 | B-2 00 C03 | --- 00 A01
--- 00 A10 | --- 00 A10 | --- 00 EA4 | --- 00 A01
--- 00 A10 | --- 00 A10 | --- 00 EA4 | --- 00 A01
--- 00 A10 | --- 00 A10 | --- 00 000 | --- 00 A01
D-2 00 312 | F#2 00 312 | --- 00 000 | B-1 00 C02
--- 00 A10 | --- 00 A10 | --- 00 EA2 | --- 00 A10
--- 00 A10 | --- 00 A20 | --- 00 EA2 | --- 00 000
--- 00 A10 | --- 00 A20 | --- 00 EA2 | --- 00 000
--- 00 000 | F-2 00 302 | A#2 00 3F0 | --- 00 000
--- 00 A10 | --- 00 510 | --- 00 EA2 | --- 00 EA1
--- 00 A10 | --- 00 A10 | --- 00 EA2 | --- 00 000
--- 00 A01 | --- 00 A01 | --- 00 A01 | --- 00 EA1
--- 00 A01 | --- 00 A01 | --- 00 A01 | A-1 00 000
--- 00 A01 | --- 00 A02 | --- 00 A01 | --- 00 EA1
--- 00 A01 | --- 00 A02 | --- 00 000 | --- 00 000
--- 00 A02 | --- 00 A02 | --- 00 000 | --- 00 EA1
D-2 00 3F0 | F#2 00 3F0 | B-2 00 000 | G-1 00 000
--- 00 A10 | --- 00 A10 | --- 00 EA2 | --- 00 EA1
--- 00 A10 | --- 00 A10 | --- 00 EA2 | --- 00 000
--- 00 A10 | --- 00 A10 | --- 00 EA1 | --- 00 EA1
F#2 00 312 | B-2 00 312 | --- 00 EA2 | --- 00 000
--- 00 EB2 | --- 00 A10 | --- 00 EA2 | --- 00 EA1
--- 00 EB2 | --- 00 A10 | --- 00 EA1 | --- 00 000
--- 00 EB2 | --- 00 A20 | --- 00 EA2 | --- 00 EA1
D-3 00 3F0 | A-2 00 304 | A-2 00 3F0 | F#1 00 000
--- 00 EB2 | --- 00 510 | --- 00 EB1 | --- 00 EB1
--- 00 EB2 | --- 00 A10 | --- 00 EB1 | --- 00 000
--- 00 EB3 | --- 00 A01 | --- 00 EB1 | --- 00 EB1
--- 00 EB3 | --- 00 A01 | --- 00 EB1 | --- 00 000
--- 00 EB3 | --- 00 A02 | --- 00 EB1 | --- 00 EB1
--- 00 EB3 | --- 00 A02 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 101 | --- 00 101 | --- 00 000
D-3 05 C02 | B-2 00 A10 | B-2 00 A10 | G-1 00 000
--- 00 EA3 | --- 00 A10 | --- 00 A10 | --- 00 EA2
--- 00 EA3 | --- 00 A10 | --- 00 A10 | --- 00 EA2
--- 00 EA3 | --- 00 A10 | --- 00 A10 | --- 00 EA3
--- 00 EA3 | G-3 00 000 | G-3 00 000 | --- 00 EA3
--- 00 EA2 | --- 00 000 | --- 00 000 | --- 00 EA2
--- 00 EA1 | F#3 00 3F0 | F#3 00 3F0 | --- 00 EA1
--- 00 EA1 | --- 00 000 | --- 00 000 | --- 00 EA1
C#3 00 3F0 | --- 00 000 | --- 00 000 | A#1 00 000
--- 00 EA1 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 EA1 | E-3 00 000 | E-3 00 300 | --- 00 000
--- 00 EA1 | --- 00 000 | --- 00 000 | --- 00 000
F#3 00 EA1 | D-3 00 000 | D-3 00 000 | B-1 00 000
--- 00 EA1 | --- 00 A01 | --- 00 A01 | --- 00 000
--- 00 EA1 | --- 00 A01 | --- 00 A01 | --- 00 000
--- 00 EA1 | --- 00 A01 | --- 00 A01 | --- 00 000
B-2 00 EB2 | E-3 00 000 | E-3 00 000 | G#1 00 000
--- 00 EB2 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 EB2 | D-3 00 300 | D-3 00 300 | --- 00 000
--- 00 EB2 | --- 00 000 | --- 00 000 | --- 00 000
E-3 00 300 | C#3 00 300 | C#3 00 300 | A-1 00 000
--- 00 000 | --- 00 EB1 | --- 00 A10 | --- 00 000
--- 00 EA1 | --- 00 EB1 | --- 00 A10 | --- 00 000
--- 00 EA1 | --- 00 EB1 | --- 00 A10 | --- 00 000
A-2 00 EA1 | D-3 00 EB1 | D-3 00 300 | D-1 00 000
--- 00 EA1 | --- 00 EB1 | --- 00 000 | --- 00 000
--- 00 F36 | C#3 00 300 | C#3 00 300 | --- 00 000
--- 00 F34 | --- 00 000 | --- 00 A01 | --- 00 EA1
A#2 00 F32 | B-2 00 510 | B-2 00 A10 | F#1 00 EA1
--- 00 F30 | --- 00 A10 | --- 00 A10 | --- 00 EA1
C#3 00 3F0 | E-3 00 510 | A#2 00 510 | --- 00 F2E
--- 00 F2C | --- 00 A10 | --- 00 000 | --- 00 EE1
`;

patterns[3] = `
B-2 00 F38 | D#3 00 3F0 | B-2 00 3F0 | B-1 00 000
--- 00 EB1 | --- 00 EB4 | --- 00 EB3 | --- 00 EB1
--- 00 EB2 | --- 00 EB4 | --- 00 EB3 | --- 00 EB2
--- 00 EB1 | --- 00 EB3 | --- 00 EB3 | --- 00 EB1
--- 00 EB2 | --- 00 EB4 | --- 00 EB3 | --- 00 EB2
--- 00 EB1 | --- 00 EB3 | --- 00 EB3 | --- 00 EB1
--- 00 EB2 | --- 00 EB4 | --- 00 EB3 | --- 00 EB2
--- 00 EB1 | --- 00 EB3 | --- 00 EB3 | --- 00 EB1
--- 00 EB2 | --- 00 EB4 | --- 00 EB3 | --- 00 EB2
--- 00 EB1 | --- 00 EB4 | --- 00 EB3 | --- 00 EB1
--- 00 EB2 | --- 00 EB4 | --- 00 EB2 | --- 00 EB2
--- 00 EB2 | --- 00 EB4 | --- 00 EB2 | --- 00 EB2
--- 00 EB3 | --- 00 EB4 | --- 00 EB3 | --- 00 EB3
--- 00 EB2 | --- 00 EB2 | --- 00 EB2 | --- 00 EB2
--- 00 EB2 | --- 00 EB2 | --- 00 EB2 | --- 00 EB2
--- 00 EB1 | --- 00 EB1 | --- 00 EB1 | --- 00 EB1
--- 00 EB1 | --- 00 EB1 | --- 00 EB1 | --- 00 EB1
--- 00 EB1 | --- 00 EB1 | --- 00 EB1 | --- 00 EB1
--- 00 EB1 | --- 00 EB1 | --- 00 EB1 | --- 00 EB1
--- 00 EB1 | --- 00 EB1 | --- 00 EB1 | --- 00 EB1
--- 00 EB1 | --- 00 EB1 | --- 00 EB1 | --- 00 EB1
--- 00 EB1 | --- 00 EB1 | --- 00 EB1 | --- 00 EB1
--- 00 EB1 | --- 00 EB1 | --- 00 EB1 | --- 00 EB1
--- 00 EB1 | --- 00 EB1 | --- 00 EB1 | --- 00 EB1
--- 00 EB1 | --- 00 EB1 | --- 00 EB1 | --- 00 EB1
--- 00 EB1 | --- 00 EB1 | --- 00 EB1 | --- 00 EB1
--- 00 EB1 | --- 00 EB1 | --- 00 EB1 | --- 00 EB1
--- 00 EB1 | --- 00 EB1 | --- 00 EB1 | --- 00 EB1
--- 00 EB1 | --- 00 EB1 | --- 00 EB1 | --- 00 EB1
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 F00
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
`;

const order = [0, 1, 2, 3];

await playModule({ patterns, order, speed: 6, bpm: 125, outroSeconds: 3 });
loopHere();

// ---------------------------------------------------------------------------
// ProTracker runtime (copied in by tools/mod2song.mjs; the same in every track)
//
// Walks the order list the way ProTracker 2.3D does (Bxx position jump, Dxx
// pattern break, E6x pattern loop, EEx pattern delay, Fxx speed/BPM with the
// CIA timer and its one-tick delay) and sends each row to the engine in
// synth.ts as control changes, one row ahead of time. The engine starts every
// row on its own sample-accurate clock. A note-on per tracker note is sent on
// MIDI channels 0-3 too, so the app's note display follows the music.
//
// fade: { after, seconds } for songs that loop: play on past the loop point
// and fade the four voices out (channel volume, before the reverb) starting
// `after` seconds into the repeat. outroSeconds: time left for the reverb tail.
// ---------------------------------------------------------------------------
async function playModule({ patterns, order, speed = 6, bpm = 125, outroSeconds = 0, fade = null }) {
    const NOTE_NAMES = ['C-', 'C#', 'D-', 'D#', 'E-', 'F-', 'F#', 'G-', 'G#', 'A-', 'A#', 'B-'];
    const parsed = patterns.map((text, p) => text.trim().split('\n').map((line, r) => {
        const cells = line.trim().split('|').map((cell) => {
            const [n, s, e] = cell.trim().split(/\s+/);
            const note = n === '---' ? 0 : NOTE_NAMES.indexOf(n.slice(0, 2)) + (parseInt(n[2], 10) - 1) * 12 + 1;
            if (note < 0 || note > 36 || !s || !e) throw new Error(`pattern ${p} row ${r}: cannot read "${cell.trim()}"`);
            return { note, sample: parseInt(s, 16), cmd: parseInt(e[0], 16), param: parseInt(e.slice(1), 16) };
        });
        if (cells.length !== 4) throw new Error(`pattern ${p} row ${r}: expected 4 cells, got ${cells.length}`);
        return cells;
    }));
    parsed.forEach((rows, p) => { if (rows.length !== 64) throw new Error(`pattern ${p}: ${rows.length} rows, expected 64`); });

    // --- pass 1: the linear row stream, with start times in seconds
    const tickSeconds = (b) => (Math.floor(1773447 / b) + 1) / 709379;
    const rows = [];
    const visited = new Set();
    const loopRow = [0, 0, 0, 0], loopCount = [0, 0, 0, 0];
    let pos = 0, row = 0, time = 0, loopTime = null;
    while (rows.length < 50000 && (loopTime === null || time < loopTime + fade.after + fade.seconds)) {
        if (pos >= order.length) { pos = 0; }   // past the last position ProTracker wraps to the first
        const key = pos * 64 + row;
        if (visited.has(key) || (pos === 0 && row === 0 && rows.length > 0)) {
            // back at a row already played: the song has ended (or loops, when fading)
            if (!fade || loopTime !== null) break;
            loopTime = time;
            visited.clear();
        }
        visited.add(key);
        const cells = parsed[order[pos]][row];
        const startSpeed = speed, startBpm = bpm;
        let breakPos = 0, breakFlag = false, jump = false, nextPos = pos + 1, delay = 0, newBpm = 0, stop = false;
        const jumpLoop = (c, x) => {
            if (x === 0) { loopRow[c] = row; return; }
            if (loopCount[c] === 0) loopCount[c] = x;
            else if (--loopCount[c] === 0) return;
            breakPos = loopRow[c];
            breakFlag = true;
            for (let r = breakPos; r <= row; r++) visited.delete(pos * 64 + r);
        };
        cells.forEach(({ cmd, param }, c) => {
            if (cmd === 0xF && param === 0) stop = true;   // F00: ProTracker stops the song after this row
            else if (cmd === 0xF && param > 0) { if (param < 32) speed = param; else newBpm = param; }
            else if (cmd === 0xB) { nextPos = param; breakPos = 0; jump = true; }
            else if (cmd === 0xD) { breakPos = (param >> 4) * 10 + (param & 0xF); if (breakPos > 63) breakPos = 0; jump = true; }
            else if (cmd === 0xE && (param >> 4) === 0x6) jumpLoop(c, param & 0xF);
            else if (cmd === 0xE && (param >> 4) === 0xE) delay = (param & 0xF) + 1;
        });
        // during a pattern delay ProTracker re-runs E6x on every repeated row
        for (let rep = 1; rep < delay; rep++) {
            cells.forEach(({ cmd, param }, c) => { if (cmd === 0xE && (param >> 4) === 0x6) jumpLoop(c, param & 0xF); });
        }
        if (newBpm) bpm = newBpm;
        const ticks = speed * Math.max(1, delay);
        rows.push({ cells, time, speed: startSpeed, bpm: startBpm, patternStart: row === 0, pos, row });
        time += tickSeconds(startBpm) + (ticks - 1) * tickSeconds(bpm);   // a new BPM starts on tick 1

        if (stop) break;
        row++;
        if (breakFlag) { row = breakPos; breakPos = 0; }
        if (row >= 64 || jump) { row = breakPos; pos = nextPos; }
    }
    const fadeStart = loopTime === null ? null : loopTime + fade.after;
    const endTime = loopTime === null ? time : fadeStart + fade.seconds;

    // --- pass 2: every message with its time, then send them in time order
    const events = [];
    const at = (t, msg) => events.push({ t, msg, n: events.length });
    for (let c = 0; c < 4; c++) at(0, [0xb0 + c, 7, 127]);   // full volume (a fade from an earlier loop must not stick)
    rows.forEach((r, i) => {
        const ahead = i === 0 ? 0 : rows[i - 1].time;          // row data goes out one row early
        if (i === 0 || r.patternStart) {
            at(ahead, [0xb0, 116, r.bpm & 0x7f]);
            at(ahead, [0xb0, 117, r.bpm >> 7]);
            at(ahead, [0xb0, 118, r.speed]);
        }
        r.cells.forEach(({ note, sample, cmd, param }, c) => {
            const cc = 20 + c * 5;
            if (note) at(ahead, [0xb0, cc, note]);
            if (sample) at(ahead, [0xb0, cc + 1, sample]);
            if (cmd) at(ahead, [0xb0, cc + 2, cmd]);
            if (param >> 4) at(ahead, [0xb0, cc + 3, param >> 4]);
            if (param & 0xF) at(ahead, [0xb0, cc + 4, param & 0xF]);
        });
        at(ahead, [0xb0, 119, i & 0x7f]);
    });
    const shown = [0, 0, 0, 0];
    rows.forEach((r) => r.cells.forEach(({ note, cmd }, c) => {
        if (!note || cmd === 3 || cmd === 5) return;   // tone portamento slides, it does not retrigger
        if (shown[c]) at(r.time, [0x80 + c, shown[c], 0]);
        shown[c] = 47 + note;
        at(r.time, [0x90 + c, shown[c], 100]);
    }));
    if (fadeStart !== null) {
        const steps = Math.max(1, Math.round(fade.seconds * 20));
        for (let k = 1; k <= steps; k++) {
            const v = Math.round(127 * (1 - k / steps));   // CC7 is a dB curve: this fades smoothly to silence
            for (let c = 0; c < 4; c++) at(fadeStart + fade.seconds * k / steps, [0xb0 + c, 7, v]);
        }
    }
    shown.forEach((n, c) => { if (n) at(endTime + outroSeconds, [0x80 + c, n, 0]); });
    events.sort((a, b) => a.t - b.t || a.n - b.n);

    const out = createTrack(0);
    let now = 0;
    for (const e of events) {
        if (e.t > now) { await waitForBeat(e.t); now = e.t; }
        out.output.sendMessage(e.msg);
    }
    await waitForBeat(endTime + outroSeconds);
}
