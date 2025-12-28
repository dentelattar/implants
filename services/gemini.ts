
import { GoogleGenAI } from "@google/genai";
import { SurgicalPlan, PatientData } from "../types";

export const getAiConsultation = async (plan: SurgicalPlan, patientData: PatientData, userQuery?: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const systemInstruction = `
    You are an AI Oral Surgeon Specialist. Analyze the provided clinical case.
    Patient Bio: ${JSON.stringify(patientData)}
    Planned Strategy: ${JSON.stringify(plan)}
    
    Tasks:
    1. Validate implant dimensions against bone width/height (ensure 1.5mm safety zone).
    2. Comment on loading (Immediate vs Delayed) based on bone density and systemic health.
    3. Suggest specific surgical pearls (e.g., "Use a flapless approach if tissue is thick").
    4. Keep it concise, high-impact, and professional.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userQuery || "Analyze this surgical plan for biological risks.",
      config: { systemInstruction, temperature: 0.8 },
    });
    return response.text;
  } catch (error) {
    return "Biological consultation failed. Reverting to local logic engine.";
  }
};
