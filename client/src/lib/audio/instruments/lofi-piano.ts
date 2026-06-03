import * as Tone from "tone";
import type { InstrumentInstance } from "../engine";

// ============================================================
// Lo-Fi Piano — Piano with bitcrusher, auto-filter, and warmth
// ============================================================

export function createLofiPiano(): InstrumentInstance {
  const reverb = new Tone.Reverb({
    decay: 3.5,
    wet: 0.35,
    preDelay: 0.05,
  }).toDestination();

  // Lo-fi character: bit crusher for that crunchy texture
  const bitCrusher = new Tone.BitCrusher({
    bits: 8,
  }).connect(reverb);
  bitCrusher.wet.value = 0.3;

  // Slow filter sweep for warmth
  const autoFilter = new Tone.AutoFilter({
    frequency: 0.08,
    baseFrequency: 400,
    octaves: 2.5,
    depth: 0.6,
    wet: 0.4,
  }).connect(bitCrusher);
  autoFilter.start();

  // EQ to cut highs and boost lows
  const eq = new Tone.EQ3({
    low: 3,
    mid: -1,
    high: -8,
    lowFrequency: 300,
    highFrequency: 3000,
  }).connect(autoFilter);

  const compressor = new Tone.Compressor({
    threshold: -22,
    ratio: 4,
    attack: 0.01,
    release: 0.3,
  }).connect(eq);

  const synth = new Tone.PolySynth(Tone.FMSynth, {
    volume: -12,
    harmonicity: 1,
    modulationIndex: 0.5,
    oscillator: {
      type: "sine",
    },
    envelope: {
      attack: 0.05,
      decay: 0.6,
      sustain: 0.25,
      release: 2.0,
    },
    modulation: {
      type: "triangle",
    },
    modulationEnvelope: {
      attack: 0.2,
      decay: 0.3,
      sustain: 0.4,
      release: 1.0,
    },
  }).connect(compressor);

  // Detune for warble
  synth.set({ detune: -8 });

  // Subtle vinyl noise
  const noise = new Tone.Noise({
    type: "brown",
    volume: -38,
  }).toDestination();
  noise.start();

  let activeTimeouts: number[] = [];

  return {
    triggerAttack(notes: string[], velocity: number = 0.6) {
      activeTimeouts.forEach(t => clearTimeout(t));
      activeTimeouts = [];

      notes.forEach((note, i) => {
        const delay = i * (5 + Math.random() * 10);
        const timeout = window.setTimeout(() => {
          const vel = velocity * (0.8 + Math.random() * 0.3);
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
      noise.stop();
      noise.dispose();
      synth.dispose();
      compressor.dispose();
      eq.dispose();
      autoFilter.dispose();
      bitCrusher.dispose();
      reverb.dispose();
    },
  };
}
