import "dotenv/config";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";

const app = express();
const PORT = 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

if (!process.env.GEMINI_API_KEY) {
  console.error("ОШИБКА: GEMINI_API_KEY не найден в файле .env!");
}

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function generateWithRetry(params, retries = 3) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      return await ai.models.generateContent(params);
    } catch (err) {
      const isTemporary =
        err.status === 503 ||
        err.status === 429 ||
        err?.cause?.code === "UND_ERR_CONNECT_TIMEOUT";

      if (!isTemporary || attempt === retries) {
        throw err;
      }

      console.log(`Сервер занят (попытка ${attempt}/${retries}), жду 2 сек...`);
      await sleep(2000 * attempt);
    }
  }
}

app.get("/", function (req, res) {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.get("/api/status", function (req, res) {
  res.json({
    status: "online",
    name: "STUDY SPACE",
    message: "Сервер успешно работает!",
  });
});

app.post("/api/chat", async function (req, res) {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({ error: "Ключ GEMINI_API_KEY не задан в .env" });
    }

    const { messages } = req.body;

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: "Массив messages пуст" });
    }

    const contents = messages.map((msg) => ({
      role: msg.role === "assistant" ? "model" : "user",
      parts: [{ text: msg.content }],
    }));

    const response = await generateWithRetry({
      model: "gemini-3.5-flash-lite",
      contents,
      config: {
        systemInstruction: `Ты — Study AI, дружелюбный и понятный учебный помощник на платформе Study Space.
Ты свободно владеешь русским, английским и корейским языками.
Правила языка:
1. По умолчанию отвечай на том языке, на котором написан последний вопрос пользователя (русский, английский или корейский).
2. Если пользователь просит перевод, разбор слов, грамматики или практики языка — объясняй на русском (если не попросили иначе), приводя примеры на английском или корейском.
3. При ответах на корейском пиши грамотно на хангыле (한국어), а при разборе новых слов или выражений при необходимости кратко добавляй транскрипцию/романизацию и перевод.
Помогай пошагово, понятно и без лишней воды.`,
      },
    });

    res.json({ reply: response.text });
  } catch (err) {
    console.error("Gemini API error:", err);

    if (err.status === 503) {
      return res.status(503).json({
        error: "Серверы Gemini сейчас перегружены. Попробуй ещё раз через пару секунд.",
      });
    }

    res.status(500).json({ error: err.message || "Ошибка при обращении к Gemini API" });
  }
});

app.listen(PORT, function () {
  console.log("STUDY SPACE запущен!");
  console.log("http://localhost:" + PORT);
});