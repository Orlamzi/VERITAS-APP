
import { GoogleGenAI, Type, Schema } from "@google/genai";
import { AnalysisResult, BiasType, ClaimStatus, NLPMetrics } from "../types";
import { analyzeNLP as analyzeBrowserNLP } from "./nlpService";

const apiKey = process.env.API_KEY || '';

const ai = new GoogleGenAI({ apiKey });

// Configuration for the Python backend
const PYTHON_BACKEND_URL = 'http://localhost:5000/api/analyze';

const responseSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    credibilityScore: {
      type: Type.NUMBER,
      description: "A score from 0 to 100 indicating how credible the news is.",
    },
    bias: {
      type: Type.STRING,
      enum: [BiasType.NEUTRAL, BiasType.POLITICAL, BiasType.EMOTIONAL, BiasType.SENSATIONAL],
      description: "The primary bias detected in the text.",
    },
    summary: {
      type: Type.STRING,
      description: "A short AI explanation summarizing the findings and authenticity.",
    },
    flags: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "List of warning flags (e.g., 'Manipulative wording', 'Lack of sources').",
    },
    claims: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          claim: { type: Type.STRING },
          status: { 
            type: Type.STRING,
            enum: [ClaimStatus.VERIFIED, ClaimStatus.UNCERTAIN, ClaimStatus.FALSE]
          },
          source: { type: Type.STRING, description: "A potential source or 'Unknown' if not found." },
          explanation: { type: Type.STRING, description: "Brief explanation of why this status was assigned." }
        },
        required: ["claim", "status", "explanation"]
      },
      description: "List of factual claims extracted and verified."
    },
    trustScoreBreakdown: {
      type: Type.OBJECT,
      properties: {
        sourceReliability: { type: Type.NUMBER, description: "0-100 score" },
        factualAccuracy: { type: Type.NUMBER, description: "0-100 score" },
        linguisticObjectivity: { type: Type.NUMBER, description: "0-100 score" }
      },
      required: ["sourceReliability", "factualAccuracy", "linguisticObjectivity"]
    },
    publishedDate: { type: Type.STRING, description: "Extracted or estimated publication date." },
    author: { type: Type.STRING, description: "Extracted author name if available." }
  },
  required: ["credibilityScore", "bias", "summary", "flags", "claims", "trustScoreBreakdown"]
};

// Function to fetch NLP metrics from the Python backend
const fetchPythonAnalysis = async (text: string): Promise<NLPMetrics | null> => {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 2000); // 2 second timeout for local check

    const response = await fetch(PYTHON_BACKEND_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
      signal: controller.signal
    });
    
    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error('Backend response not ok');
    }

    const data = await response.json();
    return data as NLPMetrics;
  } catch (error) {
    // Silently fail to fallback
    return null;
  }
};

export const analyzeContent = async (text: string, isUrl: boolean): Promise<AnalysisResult> => {
  if (!apiKey) {
    throw new Error("API Key is missing. Please check your environment configuration.");
  }

  // 1. Parallel Execution: Run Gemini AND (Python Backend OR Browser Fallback)
  
  // Start Gemini Task
  const geminiPrompt = isUrl 
    ? `Analyze the credibility of the content at this URL (or infer from the text provided if URL scraping is restricted): "${text}". Perform a deep fact-check, identify biases, and evaluate the source.`
    : `Analyze the following news text for authenticity, credibility, and factual accuracy: "${text}". Detect fake news patterns, check claims, and assess bias.`;

  const geminiTask = ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: geminiPrompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: responseSchema,
      systemInstruction: "You are an expert investigative journalist and fact-checker AI. Your job is to analyze news content for misinformation, bias, and factual errors. Be critical and objective.",
    },
  });

  // Start NLP Task (Hybrid: Try Python, Fallback to Browser)
  let nlpMetrics: NLPMetrics;
  let source: 'python-ml' | 'browser-sim' = 'browser-sim';

  try {
    const pythonResult = await fetchPythonAnalysis(text);
    if (pythonResult) {
      nlpMetrics = pythonResult;
      source = 'python-ml';
      console.log("Using Python Backend NLP");
    } else {
      nlpMetrics = analyzeBrowserNLP(text);
      console.log("Fallback to Browser Simulation NLP");
    }
  } catch (e) {
    nlpMetrics = analyzeBrowserNLP(text);
  }

  // 2. Await Gemini
  try {
    const response = await geminiTask;
    const jsonText = response.text;
    
    if (!jsonText) {
      throw new Error("No response received from AI.");
    }

    const result = JSON.parse(jsonText) as Omit<AnalysisResult, 'id' | 'timestamp' | 'originalQuery' | 'nlpMetrics' | 'analysisSource'>;
    
    // 3. Merge Results
    return {
      ...result,
      id: crypto.randomUUID(),
      timestamp: Date.now(),
      originalQuery: text.length > 80 ? text.substring(0, 80) + '...' : text,
      nlpMetrics: nlpMetrics,
      analysisSource: source
    };

  } catch (error) {
    console.error("Gemini Analysis Failed", error);
    throw new Error("Failed to analyze content. Please try again.");
  }
};
