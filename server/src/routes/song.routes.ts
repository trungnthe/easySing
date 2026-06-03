import { Router } from "express";
import * as songController from "../controllers/song.controller";

export const songRouter = Router();

songRouter.get("/", songController.getSongs);
songRouter.get("/:id", songController.getSongById);
songRouter.post("/", songController.createSong);
songRouter.put("/:id", songController.updateSong);
songRouter.delete("/:id", songController.deleteSong);
