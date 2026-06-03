import * as Tone from "tone";
import type { InstrumentInstance } from "../engine";

// ============================================================
// Piano — PolySynth with AM synthesis for warm piano tone
// ============================================================

export function createPiano(): InstrumentInstance {
  const reverb = new Tone.Reverb({
    decay: 2.5,
    wet: 0.2,
    preDelay: 0.02,
  }).toDestination();

  const compressor = new Tone.Compressor({
    threshold: -18,
    ratio: 3,
    attack: 0.005,
    release: 0.2,
  }).connect(reverb);

  const synth = new Tone.PolySynth(Tone.AMSynth, {
    volume: -10,
    harmonicity: 2,
    oscillator: {
      type: "sine",
    },
    envelope: {
      attack: 0.01,
      decay: 0.4,
      sustain: 0.35,
      release: 1.5,
    },
    modulation: {
      type: "square",
    },
    modulationEnvelope: {
      attack: 0.5,
      decay: 0.2,
      sustain: 0.3,
      release: 0.5,
    },
  }).connect(compressor);

  // Slight detune for warmth
  synth.set({ detune: -3 });

  let activeTimeouts: number[] = [];

  return {
    triggerAttack(notes: string[], velocity: number = 0.7) {
      activeTimeouts.forEach(t => clearTimeout(t));
      activeTimeouts = [];

      // Piano: slight stagger (5-10ms) for more natural sound
      notes.forEach((note, i) => {
        const delay = i * (3 + Math.random() * 6);
        const timeout = window.setTimeout(() => {
          const vel = velocity * (0.9 + Math.random() * 0.2);
          synth.triggerAttack(note, Tone.now(), vel);
        }, delay);
        activeTimeouts.push(timeout);
      });
    },

    triggerRelease() {
      activeTimeouts.forEach(t => clearTimeout(t));
      activeTimeouts = [];
      synth.releaseAll(Tone.now());
    },

    dispose() {
      activeTimeouts.forEach(t => clearTimeout(t));
      activeTimeouts = [];
      synth.dispose();
      compressor.dispose();
      reverb.dispose();
    },
  };
}
