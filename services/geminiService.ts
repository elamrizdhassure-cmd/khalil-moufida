
import { GoogleGenAI, Type } from "@google/genai";

export const solveMathProblem = async (query: string, imageData?: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const model = 'gemini-3-flash-preview';
  
  const systemInstruction = `
    You are an expert math tutor. 
    Analyze the math problem provided (either as text or in an image).
    Solve the problem accurately and provide a clear, step-by-step explanation.
    Format your response in structured JSON.
  `;

  const responseSchema = {
    type: Type.OBJECT,
    properties: {
      solution: {
        type: Type.STRING,
        description: "The final numerical or algebraic answer.",
      },
      explanation: {
        type: Type.STRING,
        description: "A brief overall summary of the solution approach.",
      },
      steps: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
        description: "An array of logical steps taken to reach the solution.",
      },
    },
    required: ["solution", "explanation", "steps"],
  };

  const parts: any[] = [{ text: query }];
  
  if (imageData) {
    parts.push({
      inlineData: {
        mimeType: "image/jpeg",
        data: imageData.split(',')[1] || imageData
      }
    });
  }

  const result = await ai.models.generateContent({
    model,
    contents: { parts },
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema,
    },
  });

  try {
    return JSON.parse(result.text || "{}");
  } catch (error) {
    console.error("Failed to parse AI response:", error);
    return {
      solution: "Error",
      explanation: "Could not analyze this problem.",
      steps: ["Please try rephrasing or using a clearer image."]
    };
  }
};
