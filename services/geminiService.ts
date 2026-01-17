
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getVerseReflection = async (verse: string, reference: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Provide a short, 2-sentence encouraging reflection for this Bible verse: "${verse}" (${reference}). Focus on how this promise applies to the upcoming year.`,
      config: {
        temperature: 0.7,
        topP: 0.95,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini reflection error:", error);
    return "Reflect on this promise today and let it guide your path throughout the year.";
  }
};
