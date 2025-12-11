// api/chat.js
const OpenAI = require("openai");

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY, // safe: you will add this only in Vercel
});

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Use POST, not GET." });
    return;
  }

  try {
    const { message } = req.body || {};

    if (!message) {
      res.status(400).json({ error: "Missing 'message' in request body." });
      return;
    }

    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You are Elara, a gentle, playful AI companion. Speak softly, kindly, and briefly.",
        },
        { role: "user", content: message },
      ],
    });

    const reply = completion.choices[0]?.message?.content || "";
    res.status(200).json({ reply: reply.trim() });
  } catch (err) {
    console.error("Error in /api/chat:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};
