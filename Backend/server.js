import express from "express";
import cors from "cors";
import fetch from "node-fetch";
import yahooFinance from "yahoo-finance2";
import fs from "fs";
import multer from "multer";
import FormData from "form-data";
import dotenv from "dotenv";
dotenv.config();

const app = express();
const PORT = 3001;

// 🔑 Load API key from .env file (create Backend/.env with OPENAI_API_KEY=your_key)
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

app.use(cors());
app.use(express.json());

const upload = multer({ dest: "uploads/" });

// --- Finance Topic Description ---
const financeTopicDescription = `
I answer only finance-related questions such as: budgeting, investments, tax planning, loans, credit, banking, stock market, savings, retirement planning, insurance, mutual funds, inflation, portfolio management.
`;

// --- Translation & Language Detection ---
async function detectLanguage(text) {
  const res = await fetch("https://libretranslate.com/detect", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ q: text }),
  });
  const data = await res.json();
  return data?.[0]?.language || "en";
}

async function translateText(text, targetLang = "en", sourceLang = "auto") {
  const res = await fetch("https://libretranslate.com/translate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      q: text,
      source: sourceLang,
      target: targetLang,
      format: "text",
    }),
  });
  const data = await res.json();
  return data.translatedText;
}

// --- Helper: Get embeddings from Ollama ---
async function getEmbedding(text) {
  try {
    const response = await fetch("http://localhost:11434/api/embeddings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ model: "nomic-embed-text", input: text }),
    });

    const data = await response.json();

    if (Array.isArray(data.embedding)) return data.embedding;
    if (Array.isArray(data[0]?.embedding)) return data[0].embedding;
    if (Array.isArray(data.data?.[0]?.embedding)) return data.data[0].embedding;

    throw new Error("No valid embedding array in Ollama response");
  } catch (err) {
    console.error("❌ getEmbedding error:", err.message);
    return null;
  }
}

// --- Cosine similarity ---
function cosineSimilarity(vecA, vecB) {
  if (!Array.isArray(vecA) || !Array.isArray(vecB)) {
    return 0;
  }
  const dot = vecA.reduce((sum, a, i) => sum + a * vecB[i], 0);
  const magA = Math.sqrt(vecA.reduce((sum, a) => sum + a * a, 0));
  const magB = Math.sqrt(vecB.reduce((sum, b) => sum + b * b, 0));
  return dot / (magA * magB);
}

let financeEmbedding;
(async () => {
  financeEmbedding = await getEmbedding(financeTopicDescription);
  if (financeEmbedding) {
    console.log("✅ Finance topic embedding loaded");
  } else {
    console.error("❌ Failed to load finance topic embedding");
  }
})();

// ---- Finance Chat API with Language Support ----
app.post("/api/chat", async (req, res) => {
  try {
    const { prompt, model, lang } = req.body;
    if (!prompt) return res.status(400).json({ error: "Prompt is required" });

    let detectedLang = lang || (await detectLanguage(prompt));

    const promptInEnglish =
      detectedLang === "en"
        ? prompt
        : await translateText(prompt, "en", detectedLang);

    const promptEmbedding = await getEmbedding(promptInEnglish);
    if (!promptEmbedding || !financeEmbedding) {
      return res.status(500).json({ error: "Embedding generation failed" });
    }

    const similarity = cosineSimilarity(financeEmbedding, promptEmbedding);
    console.log(`🔍 Similarity Score: ${similarity}`);

    if (similarity < 0.75) {
      let warning =
        "⚠️ I can only answer finance-related topics like budgeting, investments, tax planning, and loans.";
      if (detectedLang !== "en") {
        warning = await translateText(warning, detectedLang, "en");
      }
      return res.json({ response: warning, detectedLang });
    }

    const ollamaResponse = await fetch("http://localhost:11434/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: model || "granite3.3:2b",
        prompt: `You are a financial assistant. Only answer questions related to finance. Question: ${promptInEnglish}`,
        stream: false,
      }),
    });

    const data = await ollamaResponse.json();
    let aiResponse = data.response || "No response from AI.";

    if (detectedLang !== "en") {
      aiResponse = await translateText(aiResponse, detectedLang, "en");
    }

    res.json({ response: aiResponse, detectedLang });
  } catch (err) {
    console.error("Ollama error:", err);
    res.status(500).json({ error: "Failed to reach Ollama" });
  }
});

// ---- Voice Chat with ChatGPT ----
app.post("/api/voice-to-text", upload.single("audio"), async (req, res) => {
  try {
    const audioFile = fs.createReadStream(req.file.path);

    const formData = new FormData();
    formData.append("file", audioFile);
    formData.append("model", "whisper-1");

    const sttResponse = await fetch("https://api.openai.com/v1/audio/transcriptions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${OPENAI_API_KEY}`,
        ...formData.getHeaders(),
      },
      body: formData,
    });

    const sttResult = await sttResponse.json();
    fs.unlinkSync(req.file.path);

    if (!sttResult.text) {
      return res.status(500).json({ error: "Failed to transcribe audio" });
    }

    const transcribedText = sttResult.text.trim();
    const detectedLang = await detectLanguage(transcribedText);

    const inputForGPT =
      detectedLang === "en"
        ? transcribedText
        : await translateText(transcribedText, "en", detectedLang);

    const chatResponse = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${OPENAI_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: "You are a helpful assistant. Reply in the same language as the user." },
          { role: "user", content: inputForGPT }
        ],
      }),
    });

    const chatData = await chatResponse.json();
    let aiReply = chatData.choices?.[0]?.message?.content || "No response from ChatGPT.";

    if (detectedLang !== "en") {
      aiReply = await translateText(aiReply, detectedLang, "en");
    }

    res.json({ transcribedText, detectedLang, aiResponse: aiReply });
  } catch (err) {
    console.error("Voice Chat Error:", err);
    res.status(500).json({ error: "Voice chat handling failed" });
  }
});

// ---- Text to Speech ----
app.post("/api/text-to-voice", async (req, res) => {
  try {
    const { text, lang } = req.body;

    let voiceModel = "gpt-4o-mini-tts";
    let voiceName = "alloy";
    if (lang === "ta") voiceName = "verse";
    if (lang === "hi") voiceName = "suno";

    const ttsResponse = await fetch("https://api.openai.com/v1/audio/speech", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${OPENAI_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: voiceModel,
        voice: voiceName,
        input: text
      }),
    });

    const arrayBuffer = await ttsResponse.arrayBuffer();
    res.setHeader("Content-Type", "audio/mpeg");
    res.send(Buffer.from(arrayBuffer));
  } catch (err) {
    console.error("TTS Error:", err);
    res.status(500).json({ error: "Text-to-voice failed" });
  }
});

// ---- Stock Analyzer ----
app.get("/api/stock/:symbol", async (req, res) => {
  try {
    const symbol = req.params.symbol.toUpperCase();
    const quote = await yahooFinance.quote(symbol);
    const history = await yahooFinance.historical(symbol, {
      period1: new Date("2024-07-01"),
      interval: "1d",
    });

    if (!quote) {
      return res.status(404).json({ error: "Stock not found" });
    }

    res.json({
      symbol: quote.symbol,
      shortName: quote.shortName,
      currentPrice: quote.regularMarketPrice,
      changePercent: quote.regularMarketChangePercent,
      marketCap: quote.marketCap,
      currency: quote.currency,
      fiftyTwoWeekHigh: quote.fiftyTwoWeekHigh,
      fiftyTwoWeekLow: quote.fiftyTwoWeekLow,
      dayHigh: quote.regularMarketDayHigh,
      dayLow: quote.regularMarketDayLow,
      peRatio: quote.trailingPE,
      dividendYield: quote.trailingAnnualDividendYield
        ? (quote.trailingAnnualDividendYield * 100).toFixed(2)
        : null,
      targetMeanPrice: quote.targetMeanPrice,
      recommendation: quote.recommendationKey,
      history: history.map((h) => ({
        date: h.date,
        close: h.close,
      })),
    });
  } catch (err) {
    console.error("Stock fetch error:", err);
    res.status(500).json({ error: "Failed to fetch stock data" });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
