// The mix and master for one track. The four Paula voices are MIDI channels
// 0-3, so the app's volume (CC7), pan (CC10), mute and solo work per voice.
import { midichannels, outputline, Mastering } from '../mixes/globalimports';
import { ProTrackerEngine, PaulaChannel, INTERP_LINEAR } from '../faust/protracker/engine';
import { SAMPLE_DATA, SAMPLE_INFO } from '../faust/protracker/samples/comptest';
import { Amigaroom } from '../faust/amigaroom';

const engine = new ProTrackerEngine(SAMPLE_DATA, SAMPLE_INFO);
const room = new Amigaroom();
const mastering = new Mastering();

// The Amiga pans its voices hard L R R L. 0 = left, 64 = centre, 127 = right:
// pulling them in blends the two sides like a gentle crossfeed.
const PAN: StaticArray<u8> = [34, 94, 94, 34];

export function initializeMidiSynth(): void {
    engine.interpolation = INTERP_LINEAR;   // INTERP_HOLD for the raw stepped Paula sound
    engine.useLowpass = true;               // the A500's fixed ~4.4 kHz output filter

    for (let c = 0; c < 4; c++) {
        const ch = new PaulaChannel(engine, c);
        midichannels[c] = ch;
        ch.controlchange(10, PAN[c]);
        ch.volume = 1.0;
        ch.reverb = 0.0;   // the room below replaces the app's built-in reverb send
    }

    room.wet = 0.12;
    room.decay = 1.6;

    // --- mastering: set by auto_master / the mastering specialist (probe_mix measures the result) ---
    mastering.gainDb = 4.6;
    mastering.lowMonoHz = 120;
    mastering.limiterCeilingDb = -1.5;
    // --- end mastering ---
}

export function postprocess(): void {
    room.processOutputline();
    mastering.processOutputline();
}
