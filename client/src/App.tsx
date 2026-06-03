import { useEffect, useMemo } from 'react';
import { usePianoStore } from './store/usePianoStore';
import { Toolbar } from './components/Toolbar';
import { LyricsEditor } from './components/LyricsEditor';
import { KaraokePreview } from './components/KaraokePreview';
import { ChordPads } from './components/ChordPads';

const SHORTCUT_KEYS = ['a', 's', 'd', 'f', 'j', 'k', 'l'];
const DEFAULT_CHORDS = ['C', 'G', 'Am', 'F', 'Dm', 'Em', 'E7'];

export default function App() {
  const playChord = usePianoStore(state => state.playChord);
  const togglePlay = usePianoStore(state => state.togglePlay);
  const lyricsChords = usePianoStore(state => state.lyricsChords);

  // Get unique chords from the current lyrics in order of appearance
  const uniqueChords = useMemo(() => {
    if (!lyricsChords || lyricsChords.length === 0) {
      return DEFAULT_CHORDS;
    }
    const seen = new Set<string>();
    const unique: string[] = [];
    for (const c of lyricsChords) {
      const clean = c.trim();
      if (clean && !seen.has(clean)) {
        seen.add(clean);
        unique.push(clean);
      }
    }
    return unique.length > 0 ? unique : DEFAULT_CHORDS;
  }, [lyricsChords]);

  // Dynamically map shortcut keys to unique chords
  const keyToChordMap = useMemo(() => {
    const map: Record<string, string> = {};
    uniqueChords.forEach((chord, index) => {
      if (index < SHORTCUT_KEYS.length) {
        map[SHORTCUT_KEYS[index]] = chord;
      }
    });
    return map;
  }, [uniqueChords]);

  useEffect(() => {
    // Keep track of currently pressed keys to prevent auto-repeat spam
    const pressedKeys = new Set<string>();

    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if typing in an input/textarea
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      
      if (e.repeat) {
        return; // Prevent OS key-repeat from triggering keydown multiple times
      }
      
      if (e.code === 'Space') {
        e.preventDefault();
        togglePlay();
        return;
      }

      if (e.key === 'Enter') {
        e.preventDefault();
        const state = usePianoStore.getState();
        const expectedChord = state.lyricsChords[state.currentChordIndex];
        if (expectedChord) {
          state.playChord(expectedChord);
        }
        return;
      }
      
      const key = e.key.toLowerCase();
      const chordToPlay = keyToChordMap[key];
      if (chordToPlay) {
        // If key is already pressed/held down, do not trigger again!
        if (pressedKeys.has(key)) {
          return;
        }
        pressedKeys.add(key);
        playChord(chordToPlay);
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      pressedKeys.delete(key);
    };
    
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [playChord, togglePlay, keyToChordMap]);

  return (
    <div className="flex flex-col h-screen bg-slate-950 text-white font-sans overflow-hidden">
      {/* Background gradients for dark glassmorphism */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-900/20 via-slate-950 to-slate-950 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-blue-900/20 via-transparent to-transparent pointer-events-none" />
      
      <div className="relative z-10 flex flex-col h-full">
        <Toolbar />
        
        <div className="flex-1 flex flex-col md:flex-row gap-6 p-4 md:p-6 overflow-hidden">
          <div className="flex-1 flex flex-col min-w-0">
            <LyricsEditor />
          </div>
          
          <div className="flex-[2] flex flex-col min-w-0">
            <KaraokePreview />
          </div>
        </div>
        
        <ChordPads />
      </div>
    </div>
  );
}
