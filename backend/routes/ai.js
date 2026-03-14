const express = require("express");
const router = express.Router();

async function openrouter(prompt) {
    const apiKey = process.env.OPENROUTER_API_KEY;

    if (!apiKey) {
        throw new Error("OPENROUTER_API_KEY missing");
    }

    const response = await fetch(
        "https://openrouter.ai/api/v1/chat/completions",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + apiKey,
            },
            body: JSON.stringify({
                model: "openrouter/auto",
                messages: [
                    {
                        role: "user",
                        content: prompt,
                    }
                ],
                temperature: 0.3
            }),
        }
    );

    const data = await response.json();

    if (data.error) {
        throw new Error(data.error.message);
    }

    return data.choices[0].message.content;
}

function safeJSON(text) {
    try {
        return JSON.parse(text);
    } catch {
        return {
            summary: text,
            keywords: [],
            actionItems: [],
            chunks: [],
            difficulty: "medium",
            subject: "General"
        };
    }
}

router.post("/process", async (req, res) => {

    try {

        const text = req.body.text;

        const prompt =
        "Analyze this text and return JSON with summary, keywords, actionItems, chunks, difficulty, subject. " +
        "Format: {summary:'',keywords:[],actionItems:[],chunks:[{title:'',content:''}],difficulty:'',subject:''}. " +
        "Text: " + text;

        const raw = await openrouter(prompt);

        let data;

        try {

            data = JSON.parse(raw);

        } catch {

            const match = raw.match(/\{[\s\S]*\}/);

            if (match) {
                data = JSON.parse(match[0]);
            } else {
                data = {
                    summary: raw,
                    keywords: [],
                    actionItems: [],
                    chunks: [],
                    difficulty: "medium",
                    subject: "General"
                };
            }

        }

        res.json({
            success: true,
            data: data
        });

    } catch (err) {

        console.log(err.message);

        res.status(500).json({
            error: err.message
        });

    }

});
router.post("/quiz", async (req, res) => {

    try {

        const summary = req.body.summary;

        const prompt =
        "Create 5 multiple choice questions from this text. " +
        "Return ONLY JSON array like this: " +
        "[{question:'',options:['','','',''],correct:0,explanation:''}]. " +
        "Text: " + summary;

        const raw = await openrouter(prompt);

        let quiz;

        try {
            quiz = JSON.parse(raw);
        } catch {
            const match = raw.match(/\[.*\]/s);
            quiz = match ? JSON.parse(match[0]) : [];
        }

        res.json({
            success: true,
            data: quiz
        });

    } catch (err) {

        console.log(err.message);

        res.status(500).json({
            error: err.message
        });

    }

});

router.post("/define", async (req, res) => {

    try {

        const word = req.body.word;

        const prompt =
        "Give dictionary meaning of word: " + word +
        ". Return JSON exactly like this: " +
        "{word:'',definition:'',example:'',partOfSpeech:'noun',synonyms:['a','b']}";

        const raw = await openrouter(prompt);

        let data;

        try {

            data = JSON.parse(raw);

        } catch {

            const match = raw.match(/\{[\s\S]*\}/);

            if (match) {

                data = JSON.parse(match[0]);

            } else {

                data = {
                    word: word,
                    definition: raw,
                    example: "",
                    partOfSpeech: "unknown",
                    synonyms: []
                };

            }

        }

        res.json({
            success: true,
            data: data
        });

    } catch (err) {

        console.log(err.message);

        res.status(500).json({
            error: err.message
        });

    }

});
module.exports = router;