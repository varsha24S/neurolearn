const express = require("express");
const router = express.Router();
const Vocabulary = require("../models/Vocabulary");

// GET all vocab for a session
router.get("/:sessionId", async (req, res, next) => {
  try {
    const data = await Vocabulary.find({ sessionId: req.params.sessionId })
      .sort({ createdAt: -1 }).limit(300);
    res.json({ success: true, data, count: data.length });
  } catch (e) { next(e); }
});

// POST save/upsert a word
router.post("/", async (req, res, next) => {
  try {
    const { sessionId, word, definition, partOfSpeech, example, synonyms } = req.body;
    if (!sessionId || !word || !definition)
      return res.status(400).json({ error: "sessionId, word, definition required" });

    const doc = await Vocabulary.findOneAndUpdate(
      { sessionId, word: word.toLowerCase() },
      { $set: { definition, partOfSpeech, example, synonyms }, $inc: { lookupCount: 1 } },
      { upsert: true, new: true }
    );
    res.status(201).json({ success: true, data: doc });
  } catch (e) { next(e); }
});

// DELETE a word
router.delete("/:sessionId/:word", async (req, res, next) => {
  try {
    await Vocabulary.deleteOne({ sessionId: req.params.sessionId, word: req.params.word.toLowerCase() });
    res.json({ success: true });
  } catch (e) { next(e); }
});

module.exports = router;
