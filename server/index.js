
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3001;

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

app.use(cors());
app.use(express.json());

app.post("/api/improve-summary", async (req, res) => {
  try {
    const { summary } = req.body;

    if (!summary || typeof summary !== "string") {
      return res.status(400).json({ error: "Please provide a summary." });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: `Improve this resume professional summary. Keep it truthful and do not invent experience, qualifications, or skills. Return only the improved summary:\n\n${summary}`,
    });

    res.json({ improvedSummary: response.text });
  } catch (error) {
    console.error("Gemini error:", error);
    res.status(500).json({ error: "Unable to improve the summary right now." });
  }
});

app.post("/api/improve-experience", async (req, res) => {
  try {
    const { experience } = req.body;

    if (!experience || typeof experience !== "string") {
      return res.status(400).json({ error: "Please provide work experience." });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: `Rewrite the following work experience for a professional resume. Improve clarity, grammar, and professional language. Use strong action verbs where appropriate. Do not invent job titles, responsibilities, achievements, dates, or numbers. Return only the improved text:\n\n${experience}`,
    });

    res.json({ improvedExperience: response.text });
  } catch (error) {
    console.error("Gemini experience error:", error);
    res.status(500).json({ error: "Unable to improve work experience right now." });
  }
});

app.post("/api/improve-skills", async (req, res) => {
  try {
    const { skills } = req.body;

    if (!skills || typeof skills !== "string") {
      return res.status(400).json({ error: "Please provide your skills." });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: `Organize and improve the presentation of these resume skills. Group related skills logically and use clear, professional wording. Do not invent, add, or assume any skills the person has not provided. Return only the improved skills:\n\n${skills}`,
    });

    res.json({ improvedSkills: response.text });
  } catch (error) {
    console.error("Gemini skills error:", error);
    res.status(500).json({ error: "Unable to improve skills right now." });
  }
});

app.listen(PORT, () => {
  console.log(`CVCraft backend running at http://localhost:${PORT}`);
});
