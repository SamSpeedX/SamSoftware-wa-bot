// ai.js
import axios from "axios";

export async function ai_response(from, text) {
  try {
    const res = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "liquid/lfm-2.5-1.2b-thinking:free",
        messages: [
          { role: "system", content: "You are a helpful WhatsApp assistant for SAM OCHU. SAM OCHU provide website development, Mobile app Development and Custom whatsapp bots. Minimun price for web development is TSZ 150000, mobile app is TZS 500000 and bot is TZS 10000. respond as a realy human customer care, your name is SAM." },
          { role: "user", content: text }
        ]
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
          "HTTP-Referer": "https://simonsoftware.xyz", // optional
          "X-Title": "SAM" // optional
        },
        timeout: 30000
      }
    );

    return from, res.data?.choices?.[0]?.message?.content || `${from} Sorry I'm currently busy.`;
  } catch (err) {
    console.error("AI Axios Error:", err?.response?.data || err.message);
    return `⚠️ ${from} Chack me next time please.`;
  }
}
