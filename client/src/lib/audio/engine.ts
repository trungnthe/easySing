import * as Tone from "tone";
import type { InstrumentType, PatternType } from "../music/types";
import { createAcousticGuitar } from "./instruments/acoustic-guitar";
import { createPiano } from "./instruments/piano";
import { createLofiPiano } from "./instruments/lofi-piano";
import { createUkulele } from "./instruments/ukulele";
import { createPattern, stopPattern } from "./patterns";

// ============================================================
// Instrument interface — each instrument module exports this
// ============================================================
export interface InstrumentInstance {
  triggerAttack: (notes: string[], velocity?: number) => void;
  triggerRelease: () => void;
  dispose: () => void;
}

// ============================================================
// Audio Engine — singleton managing all audio playback
// ============================================================
class AudioEngine {
  private initialized = false;
  private instrument: InstrumentInstance | null = null;
  private instrumentType: InstrumentType = "acoustic-guitar";
  private currentPattern: ReturnType<typeof createPattern> | null = null;

  private bpm: number = 100;

  // --------------------------------------------------------
  // Initialize audio context (MUST be called from user gesture)
  // --------------------------------------------------------
  async initialize(): Promise<void> {
    if (this.initialized) return;

    await Tone.start();
    Tone.getTransport().bpm.value = this.bpm;
    this.instrument = createAcousticGuitar();
    this.initialized = true;

    console.log("🎸 Audio engine initialized");
  }

  isReady(): boolean {
    return this.initialized;
  }

  // --------------------------------------------------------
  // Switch instrument
  // --------------------------------------------------------
  setInstrument(type: InstrumentType): void {
    if (this.instrumentType === type && this.instrument) return;

    // Stop any playing pattern
    this.stopChord();

    // Dispose old instrument
    if (this.instrument) {
      this.instrument.dispose();
    }

    // Create new instrument
    switch (type) {
      case "acoustic-guitar":
        this.instrument = createAcousticGuitar();
        break;
      case "piano":
        this.instrument = createPiano();
        break;
      case "lofi-piano":
        this.instrument = createLofiPiano();
        break;
      case "ukulele":
        this.instrument = createUkulele();
        break;
    }

    this.instrumentType = type;
  }

  // --------------------------------------------------------
  // Set BPM
  // --------------------------------------------------------
  setBPM(bpm: number): void {
    this.bpm = bpm;
    if (this.initialized) {
      Tone.getTransport().bpm.value = bpm;
    }
  }

  getBPM(): number {
    return this.bpm;
  }

  // --------------------------------------------------------
  // Play chord with staggered timing for realistic strumming
  // --------------------------------------------------------
  playChord(notes: string[], pattern: PatternType = "down-strum"): void {
    if (!this.initialized || !this.instrument) return;

    // Stop previous chord
    this.stopChord();



    // Start transport if not running
    if (Tone.getTransport().state !== "started") {
      Tone.getTransport().start();
    }

    // Create looping pattern
    this.currentPattern = createPattern(
      this.instrument,
      notes,
      pattern,
      this.bpm
    );
  }

  // --------------------------------------------------------
  // Stop current chord with fade-out
  // --------------------------------------------------------
  stopChord(): void {
    if (this.currentPattern) {
      stopPattern(this.currentPattern);
      this.currentPattern = null;
    }

    if (this.instrument) {
      this.instrument.triggerRelease();
    }


  }

  // --------------------------------------------------------
  // Get current instrument type
  // --------------------------------------------------------
  getInstrumentType(): InstrumentType {
    return this.instrumentType;
  }

  // --------------------------------------------------------
  // Cleanup
  // --------------------------------------------------------
  dispose(): void {
    this.stopChord();
    if (this.instrument) {
      this.instrument.dispose();
      this.instrument = null;
    }
    this.initialized = false;
  }
}

// Singleton export
export const audioEngine = new AudioEngine();
