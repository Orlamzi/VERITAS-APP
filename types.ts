
export enum BiasType {
  NEUTRAL = 'Neutral',
  POLITICAL = 'Political',
  EMOTIONAL = 'Emotional',
  SENSATIONAL = 'Sensational'
}

export enum ClaimStatus {
  VERIFIED = 'Verified',
  UNCERTAIN = 'Uncertain',
  FALSE = 'False'
}

export interface FactClaim {
  claim: string;
  status: ClaimStatus;
  source?: string;
  explanation: string;
}

export interface TrustBreakdown {
  sourceReliability: number;
  factualAccuracy: number;
  linguisticObjectivity: number;
}

export interface NLPMetrics {
  readabilityScore: number; // Flesch-Kincaid
  readingLevel: string;
  sentimentScore: number; // -1 to 1
  subjectivityScore: number; // 0 to 1
  wordCount: number;
  complexWords: number;
}

export interface AnalysisResult {
  id: string;
  timestamp: number;
  originalQuery: string;
  credibilityScore: number; // 0-100
  bias: BiasType;
  summary: string;
  flags: string[];
  claims: FactClaim[];
  trustScoreBreakdown: TrustBreakdown;
  nlpMetrics: NLPMetrics;
  publishedDate?: string;
  author?: string;
  analysisSource: 'python-ml' | 'browser-sim'; // Track which engine processed the NLP
}

export interface UserFeedback {
  id: string;
  articleId: string;
  agreement: boolean;
  comments: string;
  timestamp: number;
}
