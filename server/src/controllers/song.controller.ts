import { Request, Response } from "express";
import { prisma } from "../lib/prisma";

export const getSongs = async (_req: Request, res: Response) => {
  try {
    const songs = await prisma.song.findMany({ orderBy: { updatedAt: "desc" } });
    res.json(songs);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch songs" });
  }
};

export const getSongById = async (req: Request, res: Response) => {
  try {
    const song = await prisma.song.findUnique({ where: { id: req.params.id as string } });
    if (!song) return res.status(404).json({ error: "Song not found" });
    res.json(song);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch song" });
  }
};

export const createSong = async (req: Request, res: Response) => {
  try {
    const { title, lyricsText, bpm, transpose, pattern } = req.body;
    const song = await prisma.song.create({
      data: { title, lyricsText, bpm, transpose, pattern },
    });
    res.status(201).json(song);
  } catch (error) {
    res.status(500).json({ error: "Failed to create song" });
  }
};

export const updateSong = async (req: Request, res: Response) => {
  try {
    const { title, lyricsText, bpm, transpose, pattern } = req.body;
    const song = await prisma.song.update({
      where: { id: req.params.id as string },
      data: { title, lyricsText, bpm, transpose, pattern },
    });
    res.json(song);
  } catch (error) {
    res.status(500).json({ error: "Failed to update song" });
  }
};

export const deleteSong = async (req: Request, res: Response) => {
  try {
    await prisma.song.delete({ where: { id: req.params.id as string } });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete song" });
  }
};
