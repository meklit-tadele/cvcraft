import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed." });
  }

  try {
    const { summary } = req.body;

    if (!summary || typeof summary !== "string") {
      return res.status(400).json({
        error: "Please provide a summary.",
      });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: `Improve this resume professional summary. Keep it truthful and do not invent experience, qualifications, or skills. Return only the improved summary:\n\n${summary}`,
    });

    return res.status(200).json({
      improvedSummary: response.text,
    });
  } catch (error) {
    console.error("Gemini error:", error);

    return res.status(500).json({
      error: "Unable to improve the summary right now.",
    });
  }
}