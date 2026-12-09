import "dotenv/config";
import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { GoogleGenAI, Type } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured on the server.");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

function formatApiError(err: unknown): { status: number; message: string } {
  const rawMessage = err instanceof Error ? err.message : String(err);
  if (rawMessage.includes("GEMINI_API_KEY is not configured")) {
    return {
      status: 500,
      message: "Gemini API key is missing. Please configure GEMINI_API_KEY in Settings > Secrets.",
    };
  }
  if (rawMessage.includes("403") || rawMessage.includes("PERMISSION_DENIED") || rawMessage.includes("API_KEY_INVALID")) {
    return {
      status: 403,
      message: "Gemini API key is invalid or unauthorized. Please check GEMINI_API_KEY in Settings > Secrets.",
    };
  }
  if (rawMessage.includes("429") || rawMessage.includes("RESOURCE_EXHAUSTED")) {
    return {
      status: 429,
      message: "Rate limit reached for Gemini API. Please wait a moment and try again.",
    };
  }
  return {
    status: 500,
    message: "Unable to process your request with the AI service right now. Please try again.",
  };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "1mb" }));

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true });
  });

  app.post("/api/generate-email", async (req, res) => {
    try {
      const {
        recipientName = "",
        recipientEmail = "",
        purpose = "Job Application",
        keyPoints = "",
        tone = "Professional",
        length = "Medium",
        language = "English (US)",
      } = req.body ?? {};

      if (typeof keyPoints !== "string" || !keyPoints.trim()) {
        res.status(400).json({
          error: "Please enter a few key points before generating an email.",
        });
        return;
      }

      const lengthGuidance =
        length === "Short"
          ? "Keep the email concise and direct (around 50-90 words, 2 short paragraphs)."
          : length === "Detailed"
            ? "Write a thorough, well-structured email (around 170-240 words, 3-4 clear paragraphs) expanding naturally on the key points."
            : "Write a balanced, well-paced email (around 100-150 words, 2-3 clear paragraphs).";

      const recipientContext = recipientName.trim()
        ? `Address the email to "${recipientName.trim()}"${recipientEmail.trim() ? ` (${recipientEmail.trim()})` : ""}.`
        : "Use an appropriate general salutation since no recipient name was provided.";

      const ai = getAiClient();
      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: [
          `Email Purpose: ${purpose}`,
          `Tone: ${tone}`,
          `Target Length: ${length} — ${lengthGuidance}`,
          `Language: ${language}`,
          `Recipient: ${recipientContext}`,
          `Key Points to include:\n${keyPoints.trim()}`,
        ].join("\n\n"),
        config: {
          systemInstruction:
            "You are mAIl.karo, an expert email writing assistant. Generate a natural, ready-to-send email with a compelling subject line and clean body text (plain text with standard paragraph breaks, no markdown formatting like asterisks or bold tags). Write entirely in the requested language and match the requested tone and length precisely. Include an appropriate sign-off (e.g., '[Your Name]' or a clean placeholder only if sender name is unknown, without inventing unrelated details).",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              subject: {
                type: Type.STRING,
                description: "A clear, relevant email subject line in the requested language.",
              },
              body: {
                type: Type.STRING,
                description: "The complete plain-text email body including salutation, paragraphs, and sign-off.",
              },
            },
            required: ["subject", "body"],
          },
        },
      });

      const raw = (response.text ?? "").trim();
      const parsed = JSON.parse(raw) as { subject?: string; body?: string };

      if (!parsed.subject || !parsed.body) {
        throw new Error("Incomplete response from Gemini API.");
      }

      res.json({
        subject: parsed.subject.trim(),
        body: parsed.body.trim(),
      });
    } catch (err) {
      const { status, message } = formatApiError(err);
      res.status(status).json({ error: message });
    }
  });

  app.post("/api/rewrite-email", async (req, res) => {
    try {
      const { originalEmail = "", mode = "Make Professional" } = req.body ?? {};

      if (typeof originalEmail !== "string" || !originalEmail.trim()) {
        res.status(400).json({
          error: "Please paste an email draft before clicking Rewrite.",
        });
        return;
      }

      const modeInstructions: Record<string, string> = {
        "Improve Writing":
          "Improve flow, clarity, sentence structure, and word choice while preserving the original intent and warmth.",
        "Fix Grammar":
          "Fix all spelling, grammar, capitalization, and punctuation errors while keeping the writer's original voice and phrasing as intact as possible.",
        "Make Professional":
          "Transform the draft into polished, respectful, workplace-appropriate communication without sounding robotic.",
        Shorten:
          "Condense the draft into a crisp, direct message that keeps every essential fact and action item in roughly half the words.",
        Expand:
          "Flesh out the draft with courteous transitions, clear context, and well-structured paragraphs while staying focused and natural.",
      };

      const instruction = modeInstructions[mode] ?? modeInstructions["Make Professional"];

      const ai = getAiClient();
      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: `Rewrite Goal: ${mode}\nGuidance: ${instruction}\n\nOriginal Email Draft:\n${originalEmail.trim()}`,
        config: {
          systemInstruction:
            "You are mAIl.karo, an expert email editor. Rewrite the provided email draft strictly according to the requested rewrite goal. Preserve all factual details, names, dates, and intent from the original email. Return plain text with clean paragraph spacing and no markdown syntax.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              rewrittenEmail: {
                type: Type.STRING,
                description: "The complete rewritten email body in plain text.",
              },
            },
            required: ["rewrittenEmail"],
          },
        },
      });

      const raw = (response.text ?? "").trim();
      const parsed = JSON.parse(raw) as { rewrittenEmail?: string };

      if (!parsed.rewrittenEmail) {
        throw new Error("Incomplete response from Gemini API.");
      }

      res.json({
        rewrittenEmail: parsed.rewrittenEmail.trim(),
      });
    } catch (err) {
      const { status, message } = formatApiError(err);
      res.status(status).json({ error: message });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`mAIl.karo server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
