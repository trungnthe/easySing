import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { songRouter } from "./routes/song.routes";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({
  origin: ["http://localhost:5173", "http://localhost:3000"],
  credentials: true,
}));
app.use(express.json());

// Routes
app.use("/api/songs", songRouter);

// Health check
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`🎹 Piano Đệm Hát API running on http://localhost:${PORT}`);
});
