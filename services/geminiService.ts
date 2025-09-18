
import { GoogleGenAI, Type } from "@google/genai";
import type { AppConcept, UserInputs } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const appConceptSchema = {
  type: Type.OBJECT,
  properties: {
    appName: { 
      type: Type.STRING, 
      description: 'A catchy and memorable name for the mobile app, 2-4 words long.' 
    },
    keyFeatures: {
      type: Type.ARRAY,
      description: 'A list of 3-4 key features that directly address the customer\'s pain points.',
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING, description: 'The concise name of the feature.' },
          description: { type: Type.STRING, description: 'A brief, compelling description of what the feature does and why it helps the user.' }
        },
        required: ['name', 'description']
      }
    },
    loyaltyProgram: {
      type: Type.OBJECT,
      description: 'Details of a creative customer loyalty program integrated into the app.',
      properties: {
        name: { type: Type.STRING, description: 'An engaging name for the loyalty program.' },
        description: { type: Type.STRING, description: 'A summary of how the loyalty program works and what rewards customers can earn.' }
      },
      required: ['name', 'description']
    },
    engagementStrategy: {
      type: Type.STRING,
      description: 'A strategy explaining how the app will improve customer engagement and drive repeat business, in 2-3 sentences.'
    },
    pushNotifications: {
      type: Type.ARRAY,
      description: 'A list of 2-3 creative and value-added push notification ideas that are not generic or spammy.',
      items: {
        type: Type.OBJECT,
        properties: {
          idea: { type: Type.STRING, description: 'A short title for the notification idea.' },
          description: { type: Type.STRING, description: 'An explanation of the notification\'s purpose and the value it provides to the user.' }
        },
        required: ['idea', 'description']
      }
    }
  },
  required: ['appName', 'keyFeatures', 'loyaltyProgram', 'engagementStrategy', 'pushNotifications']
};

export const generateAppConcept = async (inputs: UserInputs): Promise<AppConcept> => {
  const { businessType, customerProblem, businessGoal } = inputs;

  const prompt = `
    You are a world-class user experience (UX) designer and business strategist for mobile applications.

    A small business owner has come to you for a mobile app concept. Here are their details:
    - Business Type: "${businessType}"
    - Main Customer Problem: "${customerProblem}"
    - Primary Business Goal: "${businessGoal}"

    Based on these details, generate a detailed mobile app concept. The concept must be creative, practical, and tailored to the specific business.
    The tone should be professional, innovative, and encouraging.

    Provide the output in a JSON format that strictly adheres to the provided schema.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: appConceptSchema,
      },
    });

    const responseText = response.text.trim();
    const conceptData: AppConcept = JSON.parse(responseText);
    
    return conceptData;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to generate content from Gemini API.");
  }
};
