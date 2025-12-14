const express = require("express");
const router = express.Router();
require("dotenv").config();

const OpenAI = require("openai");

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

router.post("/chat", async (req, res) => {
  console.log("🔥 Chat route triggered!");

  const { message } = req.body;
  if (!message) {
    return res.status(400).json({ error: "Δεν δόθηκε μήνυμα" });
  }

  try {
    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: message }],
    });

    const reply = completion.choices[0].message.content;
    res.json({ reply });

  } catch (error) {
    console.error("OPENAI ERROR:", error.message);
    res.status(500).json({ error: "Σφάλμα επικοινωνίας με OpenAI" });
  }
});

module.exports = router;
