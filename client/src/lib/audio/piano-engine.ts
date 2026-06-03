import * as Tone from "tone";

class PianoEngine {
  private sampler: Tone.Sampler | null = null;
  private isLoaded = false;

  // Reverb for premium acoustic tail
  private reverb: Tone.Reverb | null = null;

  async init() {
    if (this.isLoaded) return;

    await Tone.start();

    // Optimize Tone.js lookAhead for latency while keeping audio scheduled smoothly without stuttering
    Tone.getContext().lookAhead = 0.05;

    this.reverb = new Tone.Reverb({
      decay: 2.2,
      wet: 0.35
    }).toDestination();

    // Set up standard high-quality Salamander Grand Piano sampler (official Tone.js audio assets)
    this.sampler = new Tone.Sampler({
      urls: {
        "A0": "A0.mp3",
        "C1": "C1.mp3",
        "D#1": "Ds1.mp3",
        "F#1": "Fs1.mp3",
        "A1": "A1.mp3",
        "C2": "C2.mp3",
        "D#2": "Ds2.mp3",
        "F#2": "Fs2.mp3",
        "A2": "A2.mp3",
        "C3": "C3.mp3",
        "D#3": "Ds3.mp3",
        "F#3": "Fs3.mp3",
        "A3": "A3.mp3",
        "C4": "C4.mp3",
        "D#4": "Ds4.mp3",
        "F#4": "Fs4.mp3",
        "A4": "A4.mp3",
        "C5": "C5.mp3",
        "D#5": "Ds5.mp3",
        "F#5": "Fs5.mp3",
        "A5": "A5.mp3",
        "C6": "C6.mp3",
        "D#6": "Ds6.mp3",
        "F#6": "Fs6.mp3",
        "A6": "A6.mp3",
        "C7": "C7.mp3",
        "D#7": "Ds7.mp3",
        "F#7": "Fs7.mp3",
        "A7": "A7.mp3",
        "C8": "C8.mp3"
      },
      baseUrl: "https://tonejs.github.io/audio/salamander/",
      onload: () => {
        console.log("🎹 Realistic Grand Piano samples loaded successfully!");
      }
    }).connect(this.reverb);

    this.sampler.volume.value = -2; // Perfect balance

    // Wait for the samples to load
    await Tone.loaded();

    this.isLoaded = true;
    console.log("🎹 Piano engine fully ready");
  }

  playNotes(notes: string[], velocity: number = 80, duration: number = 0, time?: number) {
    if (!this.isLoaded || !this.sampler) return;

    const playTime = time || Tone.now();
    const vel = velocity / 100; // Normalise to 0-1

    if (duration > 0) {
      this.sampler.triggerAttackRelease(notes, duration, playTime, vel);
    } else {
      this.sampler.triggerAttack(notes, playTime, vel);
    }
  }

  releaseNotes(notes: string[], time?: number) {
    if (!this.isLoaded || !this.sampler) return;
    const releaseTime = time || Tone.now();
    this.sampler.triggerRelease(notes, releaseTime);
  }

  releaseAll() {
    if (!this.isLoaded || !this.sampler) return;
    this.sampler.releaseAll();
  }
}

export const pianoEngine = new PianoEngine();


