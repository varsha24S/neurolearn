const express = require("express");
const router = express.Router();
const History = require("../models/History");

router.get("/:sessionId", async (req, res, next) => {
  try {
    const data = await History.find({ sessionId: req.params.sessionId })
      .sort({ createdAt: -1 }).limit(50).select("-originalText");
    res.json({ success: true, data });
  } catch (e) { next(e); }
});

router.post("/", async (req, res, next) => {
  try {
    const { sessionId, subject, summary, keywords, actionItems, difficulty, wordCount, originalText, profile } = req.body;
    if (!sessionId || !summary) return res.status(400).json({ error: "sessionId + summary required" });
    const doc = await History.create({ sessionId, subject, summary, keywords, actionItems, difficulty, wordCount, originalText, profile });
    res.status(201).json({ success: true, data: doc });
  } catch (e) { next(e); }
});

router.patch("/:id/quiz", async (req, res, next) => {
  try {
    const { score, total } = req.body;
    const doc = await History.findByIdAndUpdate(
      req.params.id,
      { $push: { quizScores: { score, total, takenAt: new Date() } } },
      { new: true }
    );
    res.json({ success: true, data: doc });
  } catch (e) { next(e); }
});

router.delete("/:sessionId/:id", async (req, res, next) => {
  try {
    await History.deleteOne({ _id: req.params.id, sessionId: req.params.sessionId });
    res.json({ success: true });
  } catch (e) { next(e); }
});

module.exports = router;
