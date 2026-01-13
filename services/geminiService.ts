
import { GoogleGenAI, Type } from "@google/genai";
import { Category, Priority, Task } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getSmartBreakdown = async (taskTitle: string, taskDescription: string) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Break down the following task into 3-5 actionable sub-tasks. Task: "${taskTitle}". Description: "${taskDescription}"`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: 'Short actionable sub-task title' }
          },
          required: ['title']
        }
      }
    }
  });

  try {
    const data = JSON.parse(response.text || '[]');
    return data.map((item: any, index: number) => ({
      id: `sub-${Date.now()}-${index}`,
      title: item.title,
      completed: false
    }));
  } catch (e) {
    console.error("Failed to parse AI response", e);
    return [];
  }
};

export const categorizeTask = async (taskTitle: string): Promise<{ category: Category; priority: Priority }> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Analyze this task title and suggest a category and priority level. Task: "${taskTitle}"`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          category: { 
            type: Type.STRING, 
            enum: Object.values(Category),
            description: 'The most suitable category'
          },
          priority: { 
            type: Type.STRING, 
            enum: Object.values(Priority),
            description: 'The estimated priority level'
          }
        },
        required: ['category', 'priority']
      }
    }
  });

  try {
    return JSON.parse(response.text || '{"category":"Other","priority":"MEDIUM"}');
  } catch {
    return { category: Category.OTHER, priority: Priority.MEDIUM };
  }
};
