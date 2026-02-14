
import { GoogleGenAI } from "@google/genai";
import { BusinessData } from "../types";

export const generateInsights = async (data: BusinessData, customPrompt?: string): Promise<string> => {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

  console.log("🤖 AI Analysis Triggered");
  console.log("🔑 API Key present:", !!apiKey, "(Length:", apiKey?.length, ")");

  if (!apiKey || apiKey === 'PLACEHOLDER_API_KEY' || apiKey.length < 10) {
    return "Please configure a valid Gemini API key in .env.local as VITE_GEMINI_API_KEY";
  }

  const prompt = customPrompt || `
    As a Senior BI & Performance Analytics AI, review this omni-channel performance data.
    
    Data Summary:
    - Call Center Agents: ${data.agents.length} agents records
    - Social Media Moderators: ${data.moderators.length} moderator records
    
    Task:
    Provide a concise, strategic performance verdict.
    Focus on:
    1. Winning channel/employee.
    2. Primary bottleneck.
    3. One high-impact management recommendation.

    Tone: Sharp, professional, and data-driven.
  `;

  const models = ['gemini-2.0-flash', 'gemini-1.5-flash', 'gemini-1.5-flash-latest', 'gemini-pro'];
  let lastError = "";

  const ai = new GoogleGenAI({ apiKey });

  for (const modelName of models) {
    try {
      console.log(`🎯 Attempting with model: ${modelName}`);

      const response = await ai.models.generateContent({
        model: modelName,
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        config: {
          temperature: 0.7,
          topP: 0.9,
        }
      });

      if (!response.text) {
        console.warn(`⚠️ Model ${modelName} returned empty response`);
        continue;
      }

      console.log(`✅ AI Analysis generated successfully using ${modelName}`);
      return response.text;
    } catch (error: any) {
      console.error(`❌ Model ${modelName} failed:`, error.message);
      lastError = error.message;

      // If it's a quota or key issue, don't bother retrying other models
      if (lastError.includes("API key not valid") || lastError.includes("quota") || lastError.includes("blocked")) {
        break;
      }
    }
  }

  // If we reach here, all models failed
  console.error("🚨 All AI models failed");
  let finalError = lastError || "Unknown connection error";

  if (finalError.includes("API key not valid")) {
    finalError = "The API key in .env.local is invalid. Please get a new one from Google AI Studio.";
  } else if (finalError.includes("quota")) {
    finalError = "AI rate limit reached. Please wait a minute and try again.";
  } else if (finalError.includes("404")) {
    finalError = "The AI models were not found or are not available in your region/project. Current error: " + finalError;
  }

  return `Error connecting to AI Analysis engine: ${finalError}`;
};
