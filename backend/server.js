require("dotenv").config();
const express  = require("express");
const cors     = require("cors");
const helmet   = require("helmet");
const morgan   = require("morgan");
const mongoose = require("mongoose");
const rateLimit = require("express-rate-limit");
const path     = require("path");

const app = express();

// ── Middleware ─────────────────────────────────────────────────────────────────
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors({ origin: "*", credentials: true }));
app.use(morgan("dev"));
app.use(express.json({ limit: "10mb" }));

// ── Rate Limiting ──────────────────────────────────────────────────────────────
app.use("/api/", rateLimit({ windowMs: 15 * 60 * 1000, max: 200 }));
app.use("/api/ai/", rateLimit({ windowMs: 60 * 1000, max: 15,
  message: { error: "AI rate limit reached. Wait a moment." }
}));

// ── API Routes ─────────────────────────────────────────────────────────────────
app.use("/api/auth",       require("./routes/auth"));
app.use("/api/ai",         require("./routes/ai"));
app.use("/api/vocabulary", require("./routes/vocabulary"));
app.use("/api/history",    require("./routes/history"));
app.use("/api/export",     require("./routes/export"));

app.get("/api/health", (req, res) => res.json({
  status: "ok",
  mongodb: mongoose.connection.readyState === 1 ? "connected" : "disconnected",
  time: new Date().toISOString()
}));

// ── Serve React Frontend ───────────────────────────────────────────────────────
const frontendBuild = path.join(__dirname, "../frontend/build");
app.use(express.static(frontendBuild));

// All non-API routes go to React
app.get("*", (req, res) => {
  res.sendFile(path.join(frontendBuild, "index.html"));
});

// ── Error Handler ──────────────────────────────────────────────────────────────
app.use((err, req, res, _next) => {
  console.error("❌", err.message);
  res.status(err.status || 500).json({ error: err.message || "Server error" });
});

// ── MongoDB + Start ────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((e) => console.warn("⚠️  MongoDB unavailable:", e.message));

app.listen(PORT, () => {
  console.log(`\n🚀 NeuroLearn → http://localhost:${PORT}`);
  console.log(`🔑 Gemini key → ${process.env.GEMINI_API_KEY?.slice(0,8)}...`);
  console.log(`📁 Frontend   → ${frontendBuild}\n`);
});