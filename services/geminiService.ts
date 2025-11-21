import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Uses Gemini to rewrite a prompt by intelligently blending the base text with selected modifiers.
 */
export const refinePromptWithAI = async (
  basePrompt: string,
  modifiers: string[]
): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key not configured");
  }

  const modifiersText = modifiers.join(', ');
  
  const prompt = `
    Act as an expert Midjourney Prompt Engineer specializing in Interior Design and the "Estepona Living" (Costa del Sol) aesthetic.

    I have a Base Prompt and a list of Modifiers. 
    Your task is to rewrite the Base Prompt to naturally incorporate the Modifiers.
    
    Rules:
    1. Keep the output language in Italian.
    2. Maintain the "Estepona Living" vibe (Meditteranean, luxurious, light, natural materials).
    3. Do not just append the modifiers; weave them into the sentences where they make sense grammatically and visually.
    4. Keep the technical parameters (like --ar, --v) at the very end of the prompt.
    5. Return ONLY the final prompt string. No markdown, no explanations.

    Base Prompt: "${basePrompt}"
    Modifiers to add: "${modifiersText}"
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    return response.text?.trim() || basePrompt;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};