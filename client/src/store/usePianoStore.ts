import { create } from "zustand";
import { saveSong, type SongData } from "../api/songsApi";
import { pianoEngine } from "../lib/audio/piano-engine";
import { transposeChord } from "../lib/audio/transpose-engine";
import { getChordNotes, getBassNote } from "../lib/audio/chord-engine";

const DEFAULT_LYRICS = ` 
Kìa màn [B]đêm hiu hắt [F#], 
Mang tên [G#]em quay về trong ký [C#m]ức , 
Của [F#]anh qua [B]thời gian 
Chiều lặng [B]im nghe [F#]gió  
Đung đưa [G#]cây , 
Như là bao nỗi [C#m]nhớ  cuốn [F#]anh trôi [B]về đâu ? 
Này [E]gió đừng [F#]hát , 
Và [D#]mang  nỗi nhớ [G#m]chạ̣y đi [E]quên âu lo, 
Quên [F#]hết  suy tư [B]một  đời. [B] 
[E]Mưa trong anh sẽ [F#]vơi , 
Nhưng [D#]đôi  môi đang vấn [G#m]vương , 
[E]Chỉ tình cờ nhìn em rồi mang theo [F#]những  cơn đau thét gào.
 
Lạ lùng em [B]tới….[D#]ới , tới [G#m]bên anh  trong chiều đông xa vắng…
mà [E]sao
Giờ đây nhìn [F#]lại chẳng còn thấy [B] em. [B]
Lạ lùng em [B]với....[D#]gió hát [G#m]lên câu ca  làm anh thao thức, 
Mà [E]bao say mê nồng [F#]nàn giờ đã phai [B]mau 
Kìa [E]nắng ngập [F#]tràn , những  giấc [D#m]mơ lại vừa bay [G#]đi , 
Gạt [E]hết cuộc đời lẻ loi. Thôi mình [F#]anh, lại ngồi nhớ [B]em! `;

const parseChordsFromLyrics = (text: string): string[] => {
  const matches = [...text.matchAll(/\[(.*?)\]/g)];
  return matches.map(m => m[1].trim());
};

interface PianoState {
  // Song data
  id: string | null;
  title: string;
  lyricsText: string;
  lyricsChords: string[];
  currentChordIndex: number;
  bpm: number;
  transpose: number;
  pattern: string;

  // UI / Playback state
  isPlaying: boolean;
  activeChord: string | null;
  isLoadingAudio: boolean;
  isSaving: boolean;

  // Actions
  setTitle: (t: string) => void;
  setLyricsText: (t: string) => void;
  setBpm: (bpm: number) => void;
  setTranspose: (t: number) => void;
  setPattern: (p: string) => void;
  togglePlay: () => void;
  playChord: (chord: string) => void;
  stopChord: () => void;
  setCurrentChordIndex: (idx: number) => void;
  saveCurrentSong: () => Promise<void>;
  loadSong: (song: SongData) => void;
  initAudio: () => Promise<void>;
}

export const usePianoStore = create<PianoState>((set, get) => ({
  id: null,
  title: "Bài hát mới",
  lyricsText: DEFAULT_LYRICS,
  lyricsChords: parseChordsFromLyrics(DEFAULT_LYRICS),
  currentChordIndex: 0,
  bpm: 80,
  transpose: 0,
  pattern: "ballad",

  isPlaying: false,
  activeChord: null,
  isLoadingAudio: false,
  isSaving: false,

  setTitle: (title) => set({ title }),
  setLyricsText: (lyricsText) => {
    set({
      lyricsText,
      lyricsChords: parseChordsFromLyrics(lyricsText),
      currentChordIndex: 0
    });
  },

  setBpm: (bpm) => {
    set({ bpm });
  },

  setTranspose: (transpose) => set({ transpose }),

  setPattern: (pattern) => {
    set({ pattern });
  },

  togglePlay: () => {
    // Play/Stop button does nothing now since it is manual hit only
  },

  playChord: (baseChord: string) => {
    const state = get();
    // Transpose chord before playing
    const transposed = transposeChord(baseChord, state.transpose);

    // Get note list for the chord
    const bass = getBassNote(transposed, 2);
    const triad = getChordNotes(transposed, 3);

    // Play a single high-quality acoustic chord hit with a natural decay!
    pianoEngine.playNotes([bass, ...triad], 95, 2.5);

    // Check if there is an expected chord in our progression, and if played correctly, advance!
    const expectedChord = state.lyricsChords[state.currentChordIndex];
    if (expectedChord && baseChord.toLowerCase() === expectedChord.toLowerCase()) {
      set({
        currentChordIndex: (state.currentChordIndex + 1) % state.lyricsChords.length,
        activeChord: baseChord
      });
    } else {
      set({ activeChord: baseChord });
    }
  },

  stopChord: () => {
    set({ activeChord: null });
  },

  setCurrentChordIndex: (currentChordIndex: number) => {
    set({ currentChordIndex });
  },

  saveCurrentSong: async () => {
    const state = get();
    set({ isSaving: true });
    try {
      const saved = await saveSong({
        id: state.id || undefined,
        title: state.title,
        lyricsText: state.lyricsText,
        bpm: state.bpm,
        transpose: state.transpose,
        pattern: state.pattern
      });
      set({ id: saved.id, isSaving: false });
    } catch (e) {
      console.error(e);
      set({ isSaving: false });
    }
  },

  loadSong: (song) => {
    set({
      id: song.id,
      title: song.title,
      lyricsText: song.lyricsText,
      lyricsChords: parseChordsFromLyrics(song.lyricsText),
      currentChordIndex: 0,
      bpm: song.bpm,
      transpose: song.transpose,
      pattern: song.pattern,
      isPlaying: false,
      activeChord: null
    });
  },

  initAudio: async () => {
    set({ isLoadingAudio: true });
    await pianoEngine.init();
    set({ isLoadingAudio: false });
  }
}));
