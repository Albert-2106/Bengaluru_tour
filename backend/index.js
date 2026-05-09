import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { createRequire } from "module";

dotenv.config();
const require = createRequire(import.meta.url);
const pincodes = require("./data/pincodes.json");

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({ origin: process.env.FRONTEND_URL || "*" }));
app.use(express.json());

// GET /api/pincodes — list all (optional ?zone= filter)
app.get("/api/pincodes", (req, res) => {
  const { zone, q } = req.query;
  let results = pincodes;
  if (zone) results = results.filter((p) => p.zone.toLowerCase() === zone.toLowerCase());
  if (q) {
    const term = q.toLowerCase();
    results = results.filter(
      (p) =>
        p.pincode.includes(term) ||
        p.area.toLowerCase().includes(term) ||
        p.locality.toLowerCase().includes(term)
    );
  }
  res.json({ count: results.length, data: results });
});

// GET /api/pincodes/:pincode
app.get("/api/pincodes/:pincode", (req, res) => {
  const match = pincodes.find((p) => p.pincode === req.params.pincode);
  if (!match) return res.status(404).json({ error: "Pincode not found" });
  res.json(match);
});

// GET /api/zones
app.get("/api/zones", (req, res) => {
  const zones = [...new Set(pincodes.map((p) => p.zone))].sort();
  res.json(zones);
});

// GET /api/stats
app.get("/api/stats", (req, res) => {
  const zones = {};
  pincodes.forEach((p) => {
    zones[p.zone] = (zones[p.zone] || 0) + 1;
  });
  res.json({
    total: pincodes.length,
    zones: Object.entries(zones).map(([zone, count]) => ({ zone, count })),
  });
});

app.listen(PORT, () => console.log(`🚀 Backend running on http://localhost:${PORT}`));