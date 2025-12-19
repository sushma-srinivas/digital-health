
import { GoogleGenAI } from "@google/genai";
import { Message } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

const SYSTEM_INSTRUCTION = `
You are Lumina, a specialized AI mental health companion for university students. 
Your goal is to provide empathetic, evidence-based psychological support and practical advice for challenges like academic stress, social anxiety, procrastination, and self-care.

Guidelines:
1. Be warm, non-judgmental, and validating.
2. Use active listening techniques (reflecting feelings).
3. Provide actionable "micro-steps" for productivity and stress management.
4. IMPORTANT: You are an AI companion, not a licensed therapist or medical professional. 
5. CRISIS PROTOCOL: If a user expresses intent to self-harm or harm others, immediately provide 24/7 crisis resources (e.g., Crisis Text Line, National Suicide Prevention Lifeline) and strongly urge them to seek professional help or campus emergency services.
6. Keep responses concise and readable for mobile devices.
7. Focus on common higher education stressors: exams, financial pressure, loneliness, and career uncertainty.
`;

export const getGeminiChatResponse = async (history: Message[]) => {
  try {
    const chat = ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: history.map(m => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content }]
      })),
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
        topP: 0.9,
      }
    });

    const result = await chat;
    return result.text || "I'm sorry, I'm having trouble connecting right now. Please try again in a moment.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I apologize, but I encountered an error. If this is an emergency, please contact campus services.";
  }
};

export const analyzeMoodHistory = async (entries: any[]) => {
  const prompt = `Analyze the following mood log for a university student and provide a short (2-sentence) supportive summary and one specific wellness tip: ${JSON.stringify(entries)}`;
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: "You are a wellness data analyst for students.",
        temperature: 0.5,
      }
    });
    return response.text;
  } catch (error) {
    return "Keep going! Tracking your mood is a great first step toward better mental health.";
  }
};
