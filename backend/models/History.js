const mongoose = require("mongoose");

const historySchema = new mongoose.Schema({
  sessionId:    { type: String, required: true, index: true },
  subject:      { type: String, default: "Unknown" },
  summary:      { type: String, required: true },
  keywords:     [String],
  actionItems:  [String],
  difficulty:   { type: String, enum: ["beginner", "intermediate", "advanced"], default: "intermediate" },
  wordCount:    { type: Number, default: 0 },
  originalText: { type: String },
  profile:      { type: String, default: "default" },
  quizScores:   [{ score: Number, total: Number, takenAt: Date }],
}, { timestamps: true });

module.exports = mongoose.model("History", historySchema);
