import { CAREER_DATASET, AVAILABLE_SKILLS } from '../data/careers';
import type { Career } from '../data/careers';

export interface RecommendationResult {
  career: Career;
  matchScore: number; // 0 to 100
}

export interface RecommendationAnalytics {
  totalSkillsSelected: number;
  bestMatchScore: number;
  recommendedCount: number;
  confidence: 'High' | 'Medium' | 'Low' | 'Insufficient Data';
}

// Calculate Document Frequency (DF) for each skill across the corpus (all careers)
const calculateDF = (): Record<string, number> => {
  const df: Record<string, number> = {};
  AVAILABLE_SKILLS.forEach(skill => {
    df[skill] = 0;
  });
  
  CAREER_DATASET.forEach(career => {
    career.skills.forEach(skill => {
      if (skill in df) {
        df[skill]++;
      }
    });
  });
  
  return df;
};

// Calculate Inverse Document Frequency (IDF) for each skill
const calculateIDF = (df: Record<string, number>, N: number): Record<string, number> => {
  const idf: Record<string, number> = {};
  AVAILABLE_SKILLS.forEach(skill => {
    // Smoothed IDF: ln(1 + N / (1 + DF)) + 1
    // This scales down common skills and scales up rare skills, preventing zero division.
    idf[skill] = Math.log(1 + N / (1 + df[skill])) + 1;
  });
  return idf;
};

/**
 * Computes recommendation scores using TF-IDF Vectorization and Cosine Similarity.
 * 
 * Mathematical steps:
 * 1. Build DF (Document Frequencies) from CAREER_DATASET.
 * 2. Build IDF (Inverse Document Frequencies) for all available skills.
 * 3. Construct TF-IDF vector for the user selected skills.
 * 4. Construct TF-IDF vector for each career's skill profile.
 * 5. Compute the Cosine Similarity (dot product of normalized vectors) between user vector and each career vector.
 * 6. Sort descending and return top 5 careers.
 */
export const getRecommendations = (
  selectedSkills: string[]
): { recommendations: RecommendationResult[]; analytics: RecommendationAnalytics } => {
  const N = CAREER_DATASET.length;
  const df = calculateDF();
  const idf = calculateIDF(df, N);

  // Filter skills to make sure they are valid
  const cleanSelected = selectedSkills.filter(s => AVAILABLE_SKILLS.includes(s as any));
  const totalSkillsSelected = cleanSelected.length;

  if (totalSkillsSelected === 0) {
    return {
      recommendations: [],
      analytics: {
        totalSkillsSelected: 0,
        bestMatchScore: 0,
        recommendedCount: 0,
        confidence: 'Insufficient Data'
      }
    };
  }

  // 1. Build User TF-IDF vector
  // Term Frequency (TF) for user is 1 for selected, 0 otherwise
  const userVector: Record<string, number> = {};
  let userMagnitudeSquared = 0;
  
  AVAILABLE_SKILLS.forEach(skill => {
    const tf = cleanSelected.includes(skill) ? 1 : 0;
    const tfidf = tf * idf[skill];
    userVector[skill] = tfidf;
    userMagnitudeSquared += tfidf * tfidf;
  });
  
  const userMagnitude = Math.sqrt(userMagnitudeSquared);

  // 2. Build Career TF-IDF vectors and calculate Cosine Similarity
  const results: RecommendationResult[] = CAREER_DATASET.map(career => {
    let dotProduct = 0;
    let careerMagnitudeSquared = 0;

    AVAILABLE_SKILLS.forEach(skill => {
      // TF for career is 1 if required, 0 otherwise
      const tf = career.skills.includes(skill) ? 1 : 0;
      const tfidf = tf * idf[skill];
      
      careerMagnitudeSquared += tfidf * tfidf;
      
      // Compute dot product with user vector on the fly
      dotProduct += userVector[skill] * tfidf;
    });

    const careerMagnitude = Math.sqrt(careerMagnitudeSquared);
    
    let similarity = 0;
    if (userMagnitude > 0 && careerMagnitude > 0) {
      similarity = dotProduct / (userMagnitude * careerMagnitude);
    }

    // Convert similarity to scale 0 - 100
    const matchScore = Math.round(similarity * 100);

    return {
      career,
      matchScore
    };
  });

  // Sort descending by score, resolve ties alphabetically
  results.sort((a, b) => {
    if (b.matchScore !== a.matchScore) {
      return b.matchScore - a.matchScore;
    }
    return a.career.career.localeCompare(b.career.career);
  });

  // Return Top 5 recommendations
  const topRecommendations = results.slice(0, 5);

  // Calculate analytics metrics
  const bestMatchScore = topRecommendations.length > 0 ? topRecommendations[0].matchScore : 0;
  const recommendedCount = topRecommendations.filter(r => r.matchScore > 0).length;

  // Determine recommendation confidence
  let confidence: 'High' | 'Medium' | 'Low' | 'Insufficient Data' = 'Low';
  if (totalSkillsSelected < 2) {
    confidence = 'Low';
  } else if (bestMatchScore >= 65 && totalSkillsSelected >= 3) {
    confidence = 'High';
  } else if (bestMatchScore >= 35) {
    confidence = 'Medium';
  }

  return {
    recommendations: topRecommendations,
    analytics: {
      totalSkillsSelected,
      bestMatchScore,
      recommendedCount,
      confidence
    }
  };
};
