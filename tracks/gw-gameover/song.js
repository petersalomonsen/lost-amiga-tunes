// Gravity Warrior: Game Over
// Peter J. Salomonsen, 1993. Converted from the ProTracker module mod.gw.gameover.
//
// The patterns below are the original module data, one line per row and one
// cell per channel: note, sample (hex), effect (hex), as ProTracker shows them.
// Edit them like a tracker. The playback engine is faust/protracker/engine.ts,
// driven from synth.ts; the runtime at the bottom walks the order list.

setBPM(60); // one beat = one second: tempo comes from the Fxx commands in the patterns

const samples = {
    0x0E: "",
};

const patterns = [];

patterns[0] = `
C#2 0E C01 | D-2 0E C01 | --- 0E C00 | --- 0E F09
--- 00 A10 | --- 00 A10 | --- 00 F7D | --- 00 C00
--- 00 A10 | --- 00 A10 | D#2 00 A30 | --- 00 000
--- 00 A10 | --- 00 A10 | --- 00 A30 | --- 00 000
--- 00 A10 | --- 00 A10 | --- 00 000 | E-2 0E A40
--- 00 A10 | --- 00 A03 | --- 00 000 | --- 00 A40
--- 00 000 | F-2 0E A40 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 A40 | --- 00 A06 | --- 00 000
--- 00 000 | --- 00 000 | F#2 0E A50 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 A50 | --- 00 A08
--- 00 000 | --- 00 000 | --- 00 000 | G-2 0E A60
--- 00 000 | --- 00 A08 | --- 00 000 | --- 00 A60
--- 00 000 | G#2 0E AD0 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 A30 | --- 00 A30 | --- 00 A30 | --- 00 A30
F#1 00 3F0 | A-2 00 3F0 | C#2 00 3F0 | G#2 00 3F0
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | F#2 00 300 | --- 00 000 | F-2 00 300
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
A#1 00 300 | G#2 00 300 | C-2 00 300 | E-2 00 300
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 A01
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 A01
A-1 00 300 | F#2 00 300 | B-1 00 300 | F-2 00 501
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 A01
--- 00 000 | E-2 00 300 | --- 00 000 | --- 00 A01
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 A01
G#1 00 300 | D-2 00 300 | --- 00 000 | F#2 00 501
--- 00 EB2 | --- 00 EB2 | --- 00 EB2 | --- 00 EE3
--- 00 EB2 | --- 00 EB2 | --- 00 EB2 | --- 00 A10
--- 00 EB2 | --- 00 EB2 | --- 00 EB2 | --- 00 A10
--- 00 EB2 | --- 00 EB2 | --- 00 EB2 | --- 00 A10
G-1 00 300 | --- 00 000 | A#1 00 300 | --- 00 A10
--- 00 000 | --- 00 000 | --- 00 EE2 | --- 00 A10
--- 00 000 | --- 00 000 | --- 00 000 | F-2 00 300
--- 00 A01 | --- 00 A01 | --- 00 EE2 | --- 00 000
F#1 00 300 | C#2 00 300 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 000 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 EE1 | --- 00 A01
--- 00 000 | --- 00 000 | --- 00 000 | E-2 00 3F0
--- 00 000 | --- 00 000 | --- 00 EE2 | --- 00 000
G#1 00 300 | C-2 00 300 | G#1 00 300 | --- 00 000
--- 00 A01 | --- 00 000 | --- 00 EE5 | --- 00 000
--- 00 000 | --- 00 A01 | --- 00 EE4 | --- 00 000
--- 00 000 | --- 00 000 | --- 00 A01 | --- 00 EE4
--- 00 EE3 | --- 00 000 | --- 00 A01 | --- 00 A01
--- 00 EE2 | --- 00 000 | --- 00 000 | --- 00 A01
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
`;

const order = [0];

await playModule({ patterns, order, speed: 6, bpm: 125, outroSeconds: 2 });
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
// ---------------------------------------------------------------------------
async function playModule({ patterns, order, speed = 6, bpm = 125, outroSeconds = 0 }) {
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
    let pos = 0, row = 0, time = 0;
    while (pos < order.length && rows.length < 50000) {
        const key = pos * 64 + row;
        if (visited.has(key)) break;   // a jump back to a row already played: the song has ended
        visited.add(key);
        const cells = parsed[order[pos]][row];
        const startSpeed = speed, startBpm = bpm;
        let breakPos = 0, breakFlag = false, jump = false, nextPos = pos + 1, delay = 0, newBpm = 0;
        const jumpLoop = (c, x) => {
            if (x === 0) { loopRow[c] = row; return; }
            if (loopCount[c] === 0) loopCount[c] = x;
            else if (--loopCount[c] === 0) return;
            breakPos = loopRow[c];
            breakFlag = true;
            for (let r = breakPos; r <= row; r++) visited.delete(pos * 64 + r);
        };
        cells.forEach(({ cmd, param }, c) => {
            if (cmd === 0xF && param > 0) { if (param < 32) speed = param; else newBpm = param; }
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

        row++;
        if (breakFlag) { row = breakPos; breakPos = 0; }
        if (row >= 64 || jump) { row = breakPos; pos = nextPos; }
    }
    const endTime = time;

    // --- pass 2: send it
    const out = createTrack(0);
    const send = (msg) => out.output.sendMessage(msg);
    const sendRow = (i) => {
        const r = rows[i];
        if (i === 0 || r.patternStart) {
            send([0xb0, 116, r.bpm & 0x7f]);
            send([0xb0, 117, r.bpm >> 7]);
            send([0xb0, 118, r.speed]);
        }
        r.cells.forEach(({ note, sample, cmd, param }, c) => {
            const cc = 20 + c * 5;
            if (note) send([0xb0, cc, note]);
            if (sample) send([0xb0, cc + 1, sample]);
            if (cmd) send([0xb0, cc + 2, cmd]);
            if (param >> 4) send([0xb0, cc + 3, param >> 4]);
            if (param & 0xF) send([0xb0, cc + 4, param & 0xF]);
        });
        send([0xb0, 119, i & 0x7f]);
    };
    const shown = [0, 0, 0, 0];
    sendRow(0);
    for (let i = 0; i < rows.length; i++) {
        await waitForBeat(rows[i].time);
        rows[i].cells.forEach(({ note, cmd }, c) => {
            if (!note || cmd === 3 || cmd === 5) return;   // tone portamento slides, it does not retrigger
            if (shown[c]) send([0x80 + c, shown[c], 0]);
            shown[c] = 47 + note;
            send([0x90 + c, shown[c], 100]);
        });
        if (i + 1 < rows.length) sendRow(i + 1);
    }
    await waitForBeat(endTime + outroSeconds);
    shown.forEach((n, c) => { if (n) send([0x80 + c, n, 0]); });
}
