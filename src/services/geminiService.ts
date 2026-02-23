import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = import.meta.env.VITE_GOOGLE_API_KEY;
const genAI = new GoogleGenerativeAI(API_KEY);

export const exorciseLog = async (corruptedLog: string) => {
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
  const prompt = `
    You are the VOID_WEAVER System Exorcist. 
    Analyze this corrupted terminal log: "${corruptedLog}"
    1. Identify the root cause of the crash/error.
    2. Provide a raw terminal command to fix it.
    3. Be blunt and technical.
    Return JSON format: { "analysis": "...", "solution": "...", "confidence": 0.95 }
  `;

  const result = await model.generateContent(prompt);
  const response = await result.response;
  return JSON.parse(response.text()) as { analysis: string; solution: string; confidence: number };
};