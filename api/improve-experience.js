import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed." });
  }

  try {
    const { experience } = req.body;

    if (!experience || typeof experience !== "string") {
      return res.status(400).json({
        error: "Please provide work experience.",
      });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: `Rewrite the following work experience for a professional resume. Improve clarity, grammar, and professional language. Use strong action verbs where appropriate. Do not invent job titles, responsibilities, achievements, dates, or numbers. Return only the improved text:\n\n${experience}`,
    });

    return res.status(200).json({
      improvedExperience: response.text,
    });
  } catch (error) {
    console.error("Gemini experience error:", error);

    return res.status(500).json({
      error: "Unable to improve work experience right now.",
    });
  }
}