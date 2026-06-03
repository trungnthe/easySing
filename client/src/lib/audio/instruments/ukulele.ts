import * as Tone from "tone";
import type { InstrumentInstance } from "../engine";

// ============================================================
// Ukulele — Higher-pitched PluckSynth, 4 strings, bright tone
// ============================================================

export function createUkulele(): InstrumentInstance {
  const reverb = new Tone.Reverb({
    decay: 1.2,
    wet: 0.2,
    preDelay: 0.01,
  }).toDestination();

  const chorus = new Tone.Chorus({
    frequency: 0.8,
    delayTime: 2.5,
    depth: 0.2,
    wet: 0.2,
  }).connect(reverb);

  const eq = new Tone.EQ3({
    low: -4,
    mid: 2,
    high: 4,
    lowFrequency: 250,
    highFrequency: 4000,
  }).connect(chorus);

  const synths: Tone.PluckSynth[] = [];
  const numVoices = 4; // 4 ukulele strings

  for (let i = 0; i < numVoices; i++) {
    const synth = new Tone.PluckSynth({
      attackNoise: 0.8 + Math.random() * 0.4,
      dampening: 5000 + Math.random() * 800,
      resonance: 0.94 + Math.random() * 0.03,
      release: 0.8,
      volume: -6,
    }).connect(eq);

    synths.push(synth);
  }

  let activeTimeouts: number[] = [];

  return {
    triggerAttack(notes: string[], velocity: number = 0.75) {
      activeTimeouts.forEach(t => clearTimeout(t));
      activeTimeouts = [];

      // Ukulele: faster stagger (8-18ms) for quick bright strum
      notes.forEach((note, i) => {
        const delay = i * (8 + Math.random() * 10);
        const jitter = (Math.random() - 0.5) * 5;
        const synthIndex = i % numVoices;

        const timeout = window.setTimeout(() => {
          const vel = velocity * (0.9 + Math.random() * 0.2);
          synths[synthIndex].triggerAttack(note, Tone.now());
          void vel;
        }, delay + jitter);

        activeTimeouts.push(timeout);
      });
    },

    triggerRelease() {
      activeTimeouts.forEach(t => clearTimeout(t));
      activeTimeouts = [];
      // PluckSynth decays naturally
    },

    dispose() {
      activeTimeouts.forEach(t => clearTimeout(t));
      activeTimeouts = [];
      synths.forEach(s => s.dispose());
      eq.dispose();
      chorus.dispose();
      reverb.dispose();
    },
  };
}
