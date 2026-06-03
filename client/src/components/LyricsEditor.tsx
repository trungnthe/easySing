import { usePianoStore } from "../store/usePianoStore";

export function LyricsEditor() {
  const lyricsText = usePianoStore(state => state.lyricsText);
  const setLyricsText = usePianoStore(state => state.setLyricsText);

  return (
    <div className="flex flex-col h-full bg-white/5 border border-white/10 rounded-xl p-4 backdrop-blur-sm">
      <div className="flex items-center gap-2 mb-3">
        <h2 className="text-sm font-bold text-gray-300">DÁN LỜI + HỢP ÂM</h2>
        <span className="text-xs text-gray-500 font-mono bg-black/30 px-2 py-0.5 rounded">VD: [C] Nắng vàng</span>
      </div>
      <textarea
        value={lyricsText}
        onChange={(e) => setLyricsText(e.target.value)}
        className="flex-1 w-full bg-black/20 border border-transparent focus:border-indigo-500/50 rounded-lg p-4 text-gray-300 font-mono text-sm resize-none focus:outline-none custom-scrollbar"
        placeholder="Dán lời bài hát có kèm hợp âm trong ngoặc vuông [C] vào đây..."
      />
    </div>
  );
}
