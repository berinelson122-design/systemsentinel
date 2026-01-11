import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { LogAnalysisResponse } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

// Gemini 3 Flash is ideal for fast text analysis tasks
const MODEL_NAME = 'gemini-3-flash-preview';

export const exorciseLog = async (logContent: string): Promise<LogAnalysisResponse> => {
  if (!apiKey) {
    throw new Error("API Key not found. Please check environment configuration.");
  }

  const prompt = `
    You are a Linux System Administrator Expert (SystemSentinel).
    Analyze the following terminal log error. 
    Identify the core issue and provide the exact Bash command to fix it.
    Be concise.
    
    Log content:
    """
    ${logContent}
    """
  `;

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        systemInstruction: "You are a brutalist, efficient AI system debugger.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            errorDescription: {
              type: Type.STRING,
              description: "A short, one-sentence explanation of what went wrong.",
            },
            fixCommand: {
              type: Type.STRING,
              description: "The exact bash command to resolve the error.",
            },
            confidence: {
              type: Type.NUMBER,
              description: "Confidence level between 0 and 100.",
            },
          },
          required: ["errorDescription", "fixCommand", "confidence"],
        },
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response from Sentinel AI.");
    }

    return JSON.parse(text) as LogAnalysisResponse;
  } catch (error) {
    console.error("Gemini Exorcism Failed:", error);
    throw error;
  }
};
