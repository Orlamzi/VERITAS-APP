

import { NLPMetrics } from '../types';

// Heuristics to simulate Python's TextBlob/NLTK analysis in the browser

export const countSyllables = (word: string): number => {
  word = word.toLowerCase();
  if (word.length <= 3) return 1;
  word = word.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '');
  word = word.replace(/^y/, '');
  const matches = word.match(/[aeiouy]{1,2}/g);
  return matches ? matches.length : 1;
};

export const calculateReadability = (text: string): { score: number, level: string, complex: number } => {
  const words: string[] = text.match(/\b\w+\b/g) || [];
  const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
  
  if (words.length === 0 || sentences.length === 0) {
    return { score: 0, level: 'N/A', complex: 0 };
  }

  const totalSyllables = words.reduce((acc: number, word: string) => acc + countSyllables(word), 0);
  const complexWords = words.filter(w => countSyllables(w) >= 3).length;

  // Flesch-Kincaid Grade Level Formula
  // 0.39 * (total words / total sentences) + 11.8 * (total syllables / total words) - 15.59
  const grade = 0.39 * (words.length / sentences.length) + 11.8 * (totalSyllables / words.length) - 15.59;
  
  let level = 'Readable';
  if (grade > 16) level = 'Graduate Level (Very Complex)';
  else if (grade > 12) level = 'University Level (Complex)';
  else if (grade > 10) level = 'High School Level';
  else if (grade > 8) level = 'Middle School Level';
  else level = 'Elementary Level (Simple)';

  return { score: parseFloat(grade.toFixed(1)), level, complex: complexWords };
};

// Simple dictionary-based sentiment approximation
// In a real Python backend, this would use a trained classifier
const positiveWords = new Set(['good', 'great', 'excellent', 'amazing', 'positive', 'fortunate', 'correct', 'superior', 'credible', 'verified', 'true', 'honest']);
const negativeWords = new Set(['bad', 'terrible', 'poor', 'negative', 'unfortunate', 'wrong', 'inferior', 'fake', 'false', 'lie', 'misleading', 'propaganda', 'danger', 'crisis']);

export const analyzeNLP = (text: string): NLPMetrics => {
  const words: string[] = text.toLowerCase().match(/\b\w+\b/g) || [];
  const wordCount = words.length;

  const { score: readabilityScore, level: readingLevel, complex: complexWords } = calculateReadability(text);

  let posCount = 0;
  let negCount = 0;

  words.forEach(w => {
    if (positiveWords.has(w)) posCount++;
    if (negativeWords.has(w)) negCount++;
  });

  const totalEmotionalWords = posCount + negCount;
  const sentimentScore = totalEmotionalWords === 0 ? 0 : (posCount - negCount) / totalEmotionalWords;
  
  // Subjectivity approximation: density of emotional words + complex words vs total words
  // This is a rough heuristic
  const subjectivityScore = Math.min(1, (totalEmotionalWords + (complexWords * 0.5)) / (wordCount * 0.2 || 1));

  return {
    readabilityScore,
    readingLevel,
    sentimentScore: parseFloat(sentimentScore.toFixed(2)),
    subjectivityScore: parseFloat(subjectivityScore.toFixed(2)),
    wordCount,
    complexWords
  };
};