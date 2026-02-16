import makeWASocket, {
  useMultiFileAuthState,
  DisconnectReason
} from "@whiskeysockets/baileys";
import Pino from "pino";
import qrcode from "qrcode-terminal";
import dotenv from 'dotenv';
dotenv.config();

import { getBotReply } from "./bot.js";

async function startBot() {
  const { state, saveCreds } = await useMultiFileAuthState("auth_info");

  const sam = makeWASocket({
    logger: Pino({ level: "silent" }),
    auth: state,
    browser: ["SAM ASSISTANT", "Chrome", "1.0"]
  });

  sam.ev.on("creds.update", saveCreds);

  sam.ev.on("connection.update", (update) => {
    const { connection, lastDisconnect, qr } = update;

    if (qr) {
      console.log("📲 Scan QR kwa WhatsApp yako:");
      qrcode.generate(qr, { small: true });
    }

    if (connection === "close") {
      const shouldReconnect =
        lastDisconnect?.error?.output?.statusCode !== DisconnectReason.loggedOut;
      console.log("Connection closed. Reconnect?", shouldReconnect);
      if (shouldReconnect) startBot();
    } else if (connection === "open") {
      console.log("🤖 Bot Connected!");
    }
  });

  sam.ev.on("messages.upsert", async ({ messages, type }) => {
    if (type !== "notify") return;
    const msg = messages[0];
    if (!msg.message || msg.key.fromMe) return;

    const from = msg.key.remoteJid;
    const text =
      msg.message.conversation ||
      msg.message.extendedTextMessage?.text ||
      "";

    const body = text.toLowerCase();
    // const reply = await getBotReply(from, body);
    
    // await sam.sendMessage(from, { 
    //   text: String(reply || "🤖 Sam Bot: Sijapata jibu, jaribu tena.")
    // });

  });
}

startBot();
