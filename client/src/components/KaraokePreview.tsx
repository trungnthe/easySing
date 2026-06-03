import { useMemo, useEffect, useRef } from "react";
import { usePianoStore } from "../store/usePianoStore";
import { transposeChord } from "../lib/audio/transpose-engine";
import { cn } from "../lib/utils";

// Regex to find chords in format [Chord]
const CHORD_REGEX = /\[(.*?)\]/g;

export function KaraokePreview() {
  const lyricsText = usePianoStore(state => state.lyricsText);
  const transpose = usePianoStore(state => state.transpose);
  const currentChordIndex = usePianoStore(state => state.currentChordIndex);
  const setCurrentChordIndex = usePianoStore(state => state.setCurrentChordIndex);
  const playChord = usePianoStore(state => state.playChord);
  
  const containerRef = useRef<HTMLDivElement>(null);

  // Parse lyrics into structural blocks and calculate global chord indices
  const parsedLines = useMemo(() => {
    const lines = lyricsText.split("\n");
    let globalChordCounter = 0;

    const parsed = lines.map((line) => {
      const parts = line.split(CHORD_REGEX);
      const blocks: { chord: string | null; text: string; globalChordIndex: number | null }[] = [];

      if (parts.length === 1) {
        blocks.push({ chord: null, text: parts[0], globalChordIndex: null });
      } else {
        if (parts[0] !== "") {
          blocks.push({ chord: null, text: parts[0], globalChordIndex: null });
        }
        
        for (let i = 1; i < parts.length; i += 2) {
          blocks.push({
            chord: parts[i],
            text: parts[i + 1] || "",
            globalChordIndex: globalChordCounter++
          });
        }
      }
      return blocks;
    });

    return parsed;
  }, [lyricsText]);

  // Auto-scroll when the current chord index changes
  useEffect(() => {
    if (currentChordIndex !== null && containerRef.current) {
      const activeEl = document.getElementById(`chord-block-${currentChordIndex}`);
      if (activeEl) {
        const container = containerRef.current;
        const containerRect = container.getBoundingClientRect();
        const activeRect = activeEl.getBoundingClientRect();
        
        // Calculate the relative top position of the active element inside the container
        const relativeTop = activeRect.top - containerRect.top + container.scrollTop;
        
        // Position the active chord block at 30% from the top of the container,
        // so that the current and upcoming lines are fully visible.
        const targetScrollTop = relativeTop - (containerRect.height * 0.3);
        
        container.scrollTo({
          top: targetScrollTop,
          behavior: "smooth"
        });
      }
    }
  }, [currentChordIndex]);

  return (
    <div 
      ref={containerRef}
      className="flex flex-col h-full bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur-sm overflow-y-auto custom-scrollbar relative"
    >
      {/* Legend / Status indicator */}
      <div className="sticky top-0 right-0 flex justify-end gap-3 text-xs mb-4 z-20 pointer-events-none">
        <div className="flex items-center gap-1.5 bg-black/40 px-2.5 py-1 rounded-full border border-white/5 backdrop-blur-md">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.8)] animate-pulse"></span>
          <span className="text-gray-300">Đang hát</span>
        </div>
        <div className="flex items-center gap-1.5 bg-black/40 px-2.5 py-1 rounded-full border border-white/5 backdrop-blur-md">
          <span className="w-2.5 h-2.5 rounded-full bg-cyan-500 shadow-[0_0_8px_rgba(6,182,212,0.8)] animate-pulse"></span>
          <span className="text-gray-300">Tiếp theo</span>
        </div>
      </div>

      <div className="flex flex-col gap-8 pb-32">
        {parsedLines.map((lineBlocks, lineIndex) => {
          // Check if this line contains the active chord to highlight the active line
          const hasActiveChord = lineBlocks.some(
            b => b.globalChordIndex !== null && b.globalChordIndex === currentChordIndex
          );

          return (
            <div 
              key={lineIndex} 
              className={cn(
                "flex flex-wrap items-end gap-y-6 transition-all duration-300 rounded-lg p-2 -mx-2 border border-transparent",
                hasActiveChord ? "bg-white/5 border-white/10 shadow-[0_0_15px_rgba(255,255,255,0.03)]" : "opacity-80"
              )}
            >
              {lineBlocks.map((block, blockIndex) => {
                const displayChord = block.chord ? transposeChord(block.chord, transpose) : null;
                const isCurrent = block.globalChordIndex !== null && block.globalChordIndex === currentChordIndex;
                const isNext = block.globalChordIndex !== null && block.globalChordIndex === currentChordIndex + 1;

                return (
                  <div 
                    key={blockIndex} 
                    id={block.globalChordIndex !== null ? `chord-block-${block.globalChordIndex}` : undefined}
                    className="flex flex-col group relative"
                  >
                    {/* Chord Row */}
                    <div className="h-7">
                      {displayChord && (
                        <button
                          onClick={() => {
                            if (block.globalChordIndex !== null) {
                              setCurrentChordIndex(block.globalChordIndex);
                              if (block.chord) {
                                playChord(block.chord);
                              }
                            }
                          }}
                          className={cn(
                            "font-bold px-2 py-0.5 rounded text-sm transition-all duration-200 cursor-pointer select-none",
                            isCurrent 
                              ? "bg-amber-500 text-slate-950 scale-110 shadow-[0_0_15px_rgba(245,158,11,0.9)] border border-amber-400 font-extrabold" 
                              : isNext 
                                ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 scale-105 shadow-[0_0_10px_rgba(6,182,212,0.4)] animate-pulse" 
                                : "text-indigo-400 hover:text-white hover:bg-white/10"
                          )}
                          title="Click để nhảy đến hợp âm này"
                        >
                          {displayChord}
                        </button>
                      )}
                    </div>
                    {/* Lyrics Row */}
                    <div 
                      className={cn(
                        "text-xl md:text-2xl text-gray-200 whitespace-pre transition-colors duration-300",
                        isCurrent ? "text-white font-medium" : "text-gray-400"
                      )}
                    >
                      {block.text}
                    </div>
                  </div>
                );
              })}
              
              {/* Handle empty lines to preserve spacing */}
              {lineBlocks.length === 1 && lineBlocks[0].text === "" && (
                <div className="h-6 w-full"></div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

