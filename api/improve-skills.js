import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed." });
  }

  try {
    const { skills } = req.body;

    if (!skills || typeof skills !== "string") {
      return res.status(400).json({
        error: "Please provide your skills.",
      });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: `Organize and improve the presentation of these resume skills. Group related skills logically and use clear, professional wording. Do not invent, add, or assume any skills the person has not provided. Return only the improved skills:\n\n${skills}`,
    });

    return res.status(200).json({
      improvedSkills: response.text,
    });
  } catch (error) {
    console.error("Gemini skills error:", error);

    return res.status(500).json({
      error: "Unable to improve skills right now.",
    });
  }
}