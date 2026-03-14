const express = require("express");
const router = express.Router();
const PDFDocument = require("pdfkit");
const Vocabulary = require("../models/Vocabulary");

router.post("/pdf", async (req, res, next) => {
  try {
    const { sessionId, subject, summary, keywords, actionItems, difficulty, chunks } = req.body;

    let vocab = [];
    try { vocab = await Vocabulary.find({ sessionId }).sort({ word: 1 }).limit(200); } catch {}

    const doc = new PDFDocument({ margin: 50, size: "A4" });
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", `attachment; filename="neurolearn-${Date.now()}.pdf"`);
    doc.pipe(res);

    // ── Header band ──────────────────────────────────────────────────────────
    doc.rect(0, 0, doc.page.width, 72).fill("#1a0a3e");
    doc.fill("#a78bfa").fontSize(24).font("Helvetica-Bold").text("🧠 NeuroLearn", 50, 18);
    doc.fill("#7c3aed").fontSize(11).font("Helvetica").text("Adaptive Learning Summary", 50, 48);
    doc.fill("#6366f1").text(new Date().toLocaleDateString("en-US", { year:"numeric", month:"long", day:"numeric" }), 0, 52, { align: "right", width: doc.page.width - 50 });

    let y = 90;

    // ── Subject ──────────────────────────────────────────────────────────────
    doc.fill("#1e1b4b").fontSize(20).font("Helvetica-Bold").text(subject || "Learning Summary", 50, y);
    y += 30;

    if (difficulty) {
      const colors = { beginner: "#059669", intermediate: "#d97706", advanced: "#dc2626" };
      doc.roundedRect(50, y, 100, 20, 5).fill(colors[difficulty] || "#6366f1");
      doc.fill("#fff").fontSize(10).font("Helvetica-Bold").text(difficulty.toUpperCase(), 55, y + 5, { width: 90, align: "center" });
      y += 32;
    }

    doc.moveTo(50, y).lineTo(545, y).strokeColor("#e2e8f0").lineWidth(1).stroke();
    y += 14;

    // ── Summary ──────────────────────────────────────────────────────────────
    doc.fill("#6366f1").fontSize(11).font("Helvetica-Bold").text("SUMMARY", 50, y);
    y += 16;
    doc.fill("#374151").fontSize(11).font("Helvetica").text(summary || "", 50, y, { width: 495, lineGap: 4 });
    y = doc.y + 18;

    // ── Keywords ─────────────────────────────────────────────────────────────
    if (keywords?.length) {
      doc.fill("#8b5cf6").fontSize(11).font("Helvetica-Bold").text("KEY TERMS", 50, y);
      y += 16;
      let x = 50;
      keywords.forEach((kw) => {
        const w = Math.min(doc.widthOfString(kw) + 20, 200);
        if (x + w > 530) { x = 50; y += 22; }
        doc.roundedRect(x, y, w, 18, 5).fill("#ede9fe");
        doc.fill("#5b21b6").fontSize(9).font("Helvetica").text(kw, x + 6, y + 5, { width: w - 12 });
        x += w + 6;
      });
      y = doc.y + 24;
    }

    // ── Action Items ─────────────────────────────────────────────────────────
    if (actionItems?.length) {
      doc.fill("#059669").fontSize(11).font("Helvetica-Bold").text("KEY TAKEAWAYS", 50, y);
      y += 16;
      actionItems.forEach((item) => {
        doc.circle(60, y + 5, 4).fill("#10b981");
        doc.fill("#374151").fontSize(11).font("Helvetica").text(item, 72, y, { width: 473, lineGap: 3 });
        y = doc.y + 4;
      });
      y += 10;
    }

    // ── Sections ─────────────────────────────────────────────────────────────
    if (chunks?.length) {
      doc.addPage();
      doc.rect(0, 0, doc.page.width, 44).fill("#1a0a3e");
      doc.fill("#a78bfa").fontSize(14).font("Helvetica-Bold").text("Simplified Sections", 50, 14);
      y = 60;
      chunks.forEach((chunk, i) => {
        if (y > 680) { doc.addPage(); y = 40; }
        doc.fill("#6366f1").fontSize(12).font("Helvetica-Bold").text(`${i + 1}. ${chunk.title}`, 50, y);
        y = doc.y + 4;
        doc.fill("#374151").fontSize(10).font("Helvetica").text(chunk.content, 50, y, { width: 495, lineGap: 4 });
        y = doc.y + 16;
      });
    }

    // ── Vocabulary ────────────────────────────────────────────────────────────
    if (vocab.length) {
      doc.addPage();
      doc.rect(0, 0, doc.page.width, 44).fill("#1a0a3e");
      doc.fill("#a78bfa").fontSize(14).font("Helvetica-Bold").text(`Vocabulary (${vocab.length} words)`, 50, 14);
      y = 60;
      vocab.forEach((v) => {
        if (y > 700) { doc.addPage(); y = 40; }
        doc.fill("#4f46e5").fontSize(12).font("Helvetica-Bold").text(v.word, 50, y);
        if (v.partOfSpeech) {
          const wx = 52 + doc.widthOfString(v.word);
          doc.fill("#9ca3af").fontSize(9).font("Helvetica").text(`(${v.partOfSpeech})`, wx, y + 3);
        }
        y = doc.y + 2;
        doc.fill("#374151").fontSize(10).font("Helvetica").text(v.definition, 50, y, { width: 495, lineGap: 2 });
        if (v.example) {
          y = doc.y + 2;
          doc.fill("#6b7280").fontSize(9).font("Helvetica-Oblique").text(`"${v.example}"`, 50, y, { width: 495 });
        }
        y = doc.y + 14;
      });
    }

    // ── Footer ────────────────────────────────────────────────────────────────
    doc.fill("#9ca3af").fontSize(9).font("Helvetica")
      .text("Generated by NeuroLearn • Adaptive Learning Platform", 50, doc.page.height - 36, { align: "center", width: doc.page.width - 100 });

    doc.end();
  } catch (e) { next(e); }
});

module.exports = router;
