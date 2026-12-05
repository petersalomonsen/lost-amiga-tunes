// The mix and master for one track. The four Paula voices are MIDI channels
// 0-3, so the app's volume (CC7), pan (CC10), mute and solo work per voice.
import { midichannels, outputline, Mastering } from '../mixes/globalimports';
import { ProTrackerEngine, PaulaChannel, INTERP_SINC } from '../faust/protracker/engine';
import { SAMPLE_DATA, SAMPLE_INFO } from '../faust/protracker/samples/gwlevelcompleted';
import { Amigaair } from '../faust/amigaair';
import { Amigaroom } from '../faust/amigaroom';

const engine = new ProTrackerEngine(SAMPLE_DATA, SAMPLE_INFO);
const air = new Amigaair();
const room = new Amigaroom();
const mastering = new Mastering();

// The Amiga pans its voices hard L R R L. 0 = left, 64 = centre, 127 = right:
// pulling them in blends the two sides like a gentle crossfeed.
const PAN: StaticArray<u8> = [34, 94, 94, 34];

export function initializeMidiSynth(): void {
    engine.interpolation = INTERP_SINC;     // INTERP_LINEAR softer, INTERP_HOLD the raw stepped Paula sound
    engine.useLowpass = false;              // true = the A500's fixed ~4.4 kHz output filter (authentic, darker)

    for (let c = 0; c < 4; c++) {
        const ch = new PaulaChannel(engine, c);
        midichannels[c] = ch;
        ch.controlchange(10, PAN[c]);
        ch.volume = 1.0;
        ch.reverb = 0.0;   // the room below replaces the app's built-in reverb send
    }

    air.amount = 0.5;      // harmonic exciter: synthesised top end for the 8-bit samples
    air.band = 2500;
    air.drive = 12;
    air.top = 5000;

    room.wet = 0.12;
    room.decay = 1.6;

    // --- mastering: set by auto_master / the mastering specialist (probe_mix measures the result) ---
    mastering.gainDb = 0.0;
    mastering.lowMonoHz = 120;
    mastering.limiterCeilingDb = -2.2;
    // --- end mastering ---
}

export function postprocess(): void {
    air.processOutputline();
    room.processOutputline();
    mastering.processOutputline();
}
