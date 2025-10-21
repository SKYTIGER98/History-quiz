
import { GoogleGenAI, Type } from "@google/genai";
import { Question } from '../types';
import { TOTAL_QUESTIONS } from '../constants';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const quizSchema = {
  type: Type.OBJECT,
  properties: {
    questions: {
      type: Type.ARRAY,
      description: `An array of ${TOTAL_QUESTIONS} quiz questions.`,
      items: {
        type: Type.OBJECT,
        properties: {
          question: {
            type: Type.STRING,
            description: 'The question text.',
          },
          options: {
            type: Type.ARRAY,
            description: 'An array of 4 possible answers.',
            items: {
              type: Type.STRING,
            },
          },
          correctAnswer: {
            type: Type.STRING,
            description: 'The correct answer, which must be one of the provided options.',
          },
        },
        required: ['question', 'options', 'correctAnswer'],
      },
    },
  },
  required: ['questions'],
};

export async function fetchQuizQuestions(): Promise<Question[]> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Generate ${TOTAL_QUESTIONS} hard multiple-choice questions about British history. Each question should have 4 options. The questions should cover a wide range of topics from the Roman era to the 20th century.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: quizSchema,
      },
    });

    const jsonText = response.text.trim();
    const parsedData = JSON.parse(jsonText);
    
    if (parsedData.questions && Array.isArray(parsedData.questions) && parsedData.questions.length > 0) {
      return parsedData.questions;
    } else {
      throw new Error("Invalid data structure received from API.");
    }
  } catch (error) {
    console.error("Error fetching quiz questions:", error);
    throw new Error("Failed to generate quiz questions. Please try again later.");
  }
}
