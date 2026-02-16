import { ai_response } from "./ai.js";
import { config } from "./config.js";

const sessions = {};

export async function getBotReply(from, text) {
  const body = text.trim().toLowerCase();

  if (!sessions[from]) {
    sessions[from] = { step: "main" };
  }

  switch (body) {
    case value:
      
      break;
  
    default:
      break;
  }

  const s = sessions[from];

  if (body === "menu" || body === "msaada") {
    s.step = "main";
    return `🤖 *${config.botName}*
    | \n1️⃣ Price / Bei
    | \n2️⃣ Service / Huduma
    | \n3️⃣ Contact / Mawasiliano
    | \n\nWrite number / Andika namba:`;
  }

  if (s.step === "main") {
    if (body === "1") {
      s.step = "bei";
      return "💰 Bei:\nWebsite: 150,000 TZS\nApp: 300,000 TZS\n\nWrite *menu* to go back / Andika *menu* kurudi.";
    }
    if (body === "2") {
      s.step = "Service / huduma";
      return "🛠 Service / Huduma:\nWeb, Mobile Apps, Bots\n\nWrite *menu* to go back / Andika *menu* kurudi.";
    }
    if (body === "3") {
      s.step = "contact / mawasiliano";
      return "📞 Contact / Wasiliana:\n+2557XXXXXXXX\n\nWrite *menu* to go back / Andika *menu* kurudi.";
    }
    return "❌ Wrong choice. Write *menu* to go back / Chaguo sio sahihi. Andika *menu*.";
  }

  if (body === "menu") {
    s.step = "main";
    return "🔙 Menu\n1️⃣ Bei\n2️⃣ Huduma\n3️⃣ Mawasiliano";
  }
  
  return await ai_response(from, body);
}
