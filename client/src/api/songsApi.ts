const API_URL = `${import.meta.env.VITE_API_URL || "http://localhost:3001/api"}/songs`;

export interface SongData {
  id?: string;
  title: string;
  lyricsText: string;
  bpm: number;
  transpose: number;
  pattern: string;
}

export const fetchSongs = async () => {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error("Failed to fetch songs");
  return res.json();
};

export const fetchSongById = async (id: string) => {
  const res = await fetch(`${API_URL}/${id}`);
  if (!res.ok) throw new Error("Failed to fetch song");
  return res.json();
};

export const saveSong = async (song: SongData) => {
  const isNew = !song.id;
  const url = isNew ? API_URL : `${API_URL}/${song.id}`;
  const method = isNew ? "POST" : "PUT";
  
  const res = await fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(song),
  });
  
  if (!res.ok) throw new Error("Failed to save song");
  return res.json();
};
