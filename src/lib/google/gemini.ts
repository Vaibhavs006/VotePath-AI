import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY;
const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;

/**
 * Service to provide AI-powered civic insights using Google Gemini.
 * If the API key is missing, it falls back to a graceful "Simulation Mode".
 */
export async function getCivicInsight(role: string, phase: string, goals: string[]) {
  if (!genAI) {
    return `[Simulation Mode] As a ${role}, focusing on ${phase} is critical because it ensures your goals of ${goals.join(", ")} are met within the legal election timeline.`;
  }

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
    const prompt = `You are a neutral election education assistant. 
    The user's role is: ${role}. 
    They are in the ${phase} phase of the election journey.
    Their goals are: ${goals.join(", ")}.
    Provide a concise (2-sentence) "Civic Insight" that explains why this phase matters for their specific role and goals. 
    Keep it neutral, educational, and procedural. Do not give legal advice or partisan recommendations.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text().trim();
  } catch (error) {
    console.error("Gemini Insight Error:", error);
    return "Ensure you follow official election authority guidelines for this phase.";
  }
}
