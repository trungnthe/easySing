import * as Tone from "tone";
import type { InstrumentInstance } from "../engine";

// ============================================================
// Acoustic Guitar — PluckSynth with reverb and chorus
// Simulates steel-string acoustic guitar strumming
// ============================================================

export function createAcousticGuitar(): InstrumentInstance {
  // Create multiple pluck synths for polyphony
  const synths: Tone.PluckSynth[] = [];
  const numVoices = 6; // 6 guitar strings

  const reverb = new Tone.Reverb({
    decay: 1.8,
    wet: 0.25,
    preDelay: 0.01,
  }).toDestination();

  const chorus = new Tone.Chorus({
    frequency: 0.5,
    delayTime: 3.5,
    depth: 0.15,
    wet: 0.15,
  }).connect(reverb);

  const compressor = new Tone.Compressor({
    threshold: -20,
    ratio: 4,
    attack: 0.003,
    release: 0.25,
  }).connect(chorus);

  for (let i = 0; i < numVoices; i++) {
    const synth = new Tone.PluckSynth({
      attackNoise: 1.0 + Math.random() * 0.4,
      dampening: 3000 + Math.random() * 500,
      resonance: 0.97 + Math.random() * 0.02,
      release: 1.2,
      volume: -8,
    }).connect(compressor);

    synths.push(synth);
  }

  let activeTimeouts: number[] = [];

  return {
    triggerAttack(notes: string[], velocity: number = 0.7) {
      // Clear previous timeouts
      activeTimeouts.forEach(t => clearTimeout(t));
      activeTimeouts = [];

      // Stagger notes to simulate strumming (15-30ms apart)
      notes.forEach((note, i) => {
        const delay = i * (15 + Math.random() * 20); // 15-35ms stagger
        const jitter = (Math.random() - 0.5) * 8;    // ±4ms jitter
        const synthIndex = i % numVoices;

        const timeout = window.setTimeout(() => {
          const vel = velocity * (0.85 + Math.random() * 0.3); // slight velocity variation
          synths[synthIndex].triggerAttack(note, Tone.now());
          void vel; // PluckSynth ignores velocity via triggerAttack directly
        }, delay + jitter);

        activeTimeouts.push(timeout);
      });
    },

    triggerRelease() {
      activeTimeouts.forEach(t => clearTimeout(t));
      activeTimeouts = [];
      // PluckSynth doesn't need explicit release — it decays naturally
    },

    dispose() {
      activeTimeouts.forEach(t => clearTimeout(t));
      activeTimeouts = [];
      synths.forEach(s => s.dispose());
      compressor.dispose();
      chorus.dispose();
      reverb.dispose();
    },
  };
}
