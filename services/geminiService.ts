import { GoogleGenAI } from "@google/genai";
import { FetchResponse, NewsItem, Source } from "../types";

const apiKey = process.env.API_KEY;

// Helper to generate IDs
const generateId = () => Math.random().toString(36).substr(2, 9);

export const fetchStrangeNews = async (): Promise<FetchResponse> => {
  if (!apiKey) {
    throw new Error("API Key is missing. Please check your environment configuration.");
  }

  const ai = new GoogleGenAI({ apiKey });

  const prompt = `
    Find the latest, strangest, and most bizarre news stories related to Artificial Intelligence from the last 7 days.
    
    Look for:
    1. AI Hallucinations going viral.
    2. Weird research papers or experiments.
    3. Unexpected AI behaviors in chatbots or robots.
    4. Uncanny valley moments or "glitch in the matrix" style AI events.
    
    Output strictly a JSON array (inside a markdown code block) containing 4 to 6 items. 
    Each item must have:
    - "headline": A catchy, slightly mysterious headline.
    - "summary": A short description of the event (max 2 sentences).
    - "date": The approximate date of the event (e.g., "Oct 24, 2023").
    - "weirdnessFactor": A number from 1 to 10 rating how strange it is.
    - "tags": An array of 1-3 short keywords (e.g. "Hallucination", "Robotics", "Glitch").
    
    Ensure the content is based on real recent web search results.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        // Note: responseMimeType: 'application/json' is NOT supported with googleSearch
        // We must rely on the prompt to format as JSON and parse manually.
        temperature: 0.8, 
      },
    });

    const textResponse = response.text || "";
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];

    // Extract Sources from Grounding Metadata
    const sources: Source[] = [];
    groundingChunks.forEach((chunk) => {
      if (chunk.web?.uri && chunk.web?.title) {
        sources.push({
          title: chunk.web.title,
          uri: chunk.web.uri,
        });
      }
    });

    // Remove duplicates from sources
    const uniqueSources = Array.from(new Map(sources.map(item => [item.uri, item])).values());

    // Parse JSON from Markdown Code Block
    let newsItems: NewsItem[] = [];
    
    // Regex to find JSON block
    const jsonMatch = textResponse.match(/```json\n([\s\S]*?)\n```/) || textResponse.match(/```\n([\s\S]*?)\n```/);
    
    if (jsonMatch && jsonMatch[1]) {
      try {
        const rawItems = JSON.parse(jsonMatch[1]);
        newsItems = rawItems.map((item: any) => ({
          ...item,
          id: generateId(),
        }));
      } catch (e) {
        console.error("Failed to parse JSON from model response", e);
        // Fallback or throw? Let's return empty news but keep sources so user sees something happened
      }
    } else {
      // Attempt to parse raw text if no code blocks found (rare with 2.5 flash if prompted correctly)
       try {
        const rawItems = JSON.parse(textResponse);
        newsItems = rawItems.map((item: any) => ({
          ...item,
          id: generateId(),
        }));
      } catch(e) {
         console.warn("Could not parse JSON structure.");
      }
    }

    return {
      news: newsItems,
      sources: uniqueSources,
    };

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};