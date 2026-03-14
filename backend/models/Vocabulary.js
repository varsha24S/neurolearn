const mongoose = require("mongoose");

const vocabSchema = new mongoose.Schema({
  sessionId:   { type: String, required: true, index: true },
  word:        { type: String, required: true, trim: true, lowercase: true },
  definition:  { type: String, required: true },
  partOfSpeech:{ type: String, default: "" },
  example:     { type: String, default: "" },
  synonyms:    [{ type: String }],
  lookupCount: { type: Number, default: 1 },
}, { timestamps: true });

vocabSchema.index({ sessionId: 1, word: 1 }, { unique: true });

module.exports = mongoose.model("Vocabulary", vocabSchema);
