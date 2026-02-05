
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { SYSTEM_PROMPT } from "../constants";

export class GeminiService {
  /**
   * Generates an empathetic response based on message history.
   * Following SDK guidelines: instantiate GoogleGenAI right before use.
   */
  async generateEmpatheticResponse(history: { role: 'user' | 'assistant', content: string }[]): Promise<string> {
    try {
      // Create fresh instance per request to ensure use of correct API key
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      
      const contents = history.map(h => ({
        role: h.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: h.content }]
      }));

      const response: GenerateContentResponse = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: contents,
        config: {
          systemInstruction: SYSTEM_PROMPT,
          temperature: 0.8,
          topP: 0.95,
        }
      });

      // Use .text property directly as per current SDK rules
      return response.text || "I'm here for you, but I'm having a little trouble finding the right words at the moment. Please tell me more.";
    } catch (error) {
      console.error("Gemini API Error:", error);
      return "I'm sorry, I'm feeling a bit disconnected right now. How can I support you otherwise?";
    }
  }
}

export const geminiService = new GeminiService();
