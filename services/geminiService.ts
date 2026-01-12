
import { GoogleGenAI, Type } from "@google/genai";

const API_KEY = process.env.API_KEY || '';

export const getDailyEncouragement = async (streak: number) => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `User has a ${streak} day check-in streak on a safety app named 'Are You Alive?'. Generate a short, warm, and encouraging 1-sentence message in Chinese to cheer them up and keep them safe.`,
      config: {
        temperature: 0.7,
        maxOutputTokens: 100,
      }
    });
    return response.text || "每一天都是新的希望，很高兴看到你还在坚持！";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "平安是福，愿你今天也充满活力。";
  }
};

export const getSafetyAdvice = async () => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: "Generate one practical safety tip for someone living alone. Return in Chinese, professional and concise.",
      config: {
        temperature: 0.5,
        maxOutputTokens: 100,
      }
    });
    return response.text || "定期检查门锁安全，是独居生活的第一步。";
  } catch (error) {
    return "保持手机电量充足，确保紧急时刻能联系他人。";
  }
};
