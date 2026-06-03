import { Play, Square, Save, Loader2 } from "lucide-react";
import { usePianoStore } from "../store/usePianoStore";
import { cn } from "../lib/utils";

export function Toolbar() {
  const isPlaying = usePianoStore(state => state.isPlaying);
  const togglePlay = usePianoStore(state => state.togglePlay);
  const bpm = usePianoStore(state => state.bpm);
  const setBpm = usePianoStore(state => state.setBpm);
  const transpose = usePianoStore(state => state.transpose);
  const setTranspose = usePianoStore(state => state.setTranspose);
  const pattern = usePianoStore(state => state.pattern);
  const setPattern = usePianoStore(state => state.setPattern);
  const isLoadingAudio = usePianoStore(state => state.isLoadingAudio);
  const initAudio = usePianoStore(state => state.initAudio);
  const isSaving = usePianoStore(state => state.isSaving);
  const saveCurrentSong = usePianoStore(state => state.saveCurrentSong);
  const title = usePianoStore(state => state.title);
  const setTitle = usePianoStore(state => state.setTitle);

  return (
    <div className="flex flex-col md:flex-row items-start md:items-center justify-between p-4 bg-white/5 backdrop-blur-md border-b border-white/10 gap-4">
      
      {/* Title & Init */}
      <div className="flex items-center gap-4 w-full md:w-auto">
        <input 
          type="text" 
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="bg-transparent border-none text-xl font-bold text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded px-2 w-full md:w-48"
        />
        
        {isLoadingAudio ? (
          <div className="flex items-center gap-2 text-indigo-400 text-sm font-mono animate-pulse">
            <Loader2 size={16} className="animate-spin" />
            Đang tải Piano...
          </div>
        ) : (
          <button 
            onClick={initAudio}
            className="px-3 py-1 bg-indigo-500/20 text-indigo-300 rounded text-xs font-bold hover:bg-indigo-500/40 transition-colors"
          >
            BẬT PIANO
          </button>
        )}
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center gap-4 w-full md:w-auto">
        
        {/* Play/Stop */}
        <button 
          onClick={togglePlay}
          className={cn(
            "flex items-center gap-2 px-4 py-2 rounded font-bold transition-all",
            isPlaying ? "bg-red-500/20 text-red-400 hover:bg-red-500/30" : "bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30"
          )}
        >
          {isPlaying ? <Square size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
          {isPlaying ? "DỪNG" : "CHƠI"}
        </button>

        {/* BPM */}
        <div className="flex items-center gap-2 bg-black/20 px-3 py-2 rounded">
          <label className="text-xs text-gray-400 font-mono">BPM</label>
          <input 
            type="number" 
            value={bpm}
            onChange={(e) => setBpm(Number(e.target.value))}
            className="w-16 bg-transparent text-white border-b border-white/20 focus:outline-none focus:border-indigo-400 text-center"
          />
        </div>

        {/* Transpose */}
        <div className="flex items-center gap-2 bg-black/20 px-3 py-2 rounded">
          <label className="text-xs text-gray-400 font-mono">DỊCH GIỌNG</label>
          <button onClick={() => setTranspose(transpose - 1)} className="px-2 text-gray-400 hover:text-white">-</button>
          <span className="w-6 text-center text-white">{transpose > 0 ? `+${transpose}` : transpose}</span>
          <button onClick={() => setTranspose(transpose + 1)} className="px-2 text-gray-400 hover:text-white">+</button>
        </div>

        {/* Pattern */}
        <select 
          value={pattern}
          onChange={(e) => setPattern(e.target.value)}
          className="bg-black/20 text-white border border-white/10 rounded px-3 py-2 text-sm focus:outline-none focus:border-indigo-400"
        >
          <option value="ballad">Ballad</option>
          <option value="arpeggio">Arpeggio</option>
          <option value="simple">Simple</option>
        </select>

        {/* Save */}
        <button 
          onClick={saveCurrentSong}
          disabled={isSaving}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded font-bold transition-colors disabled:opacity-50"
        >
          {isSaving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
          LƯU
        </button>

      </div>
    </div>
  );
}
