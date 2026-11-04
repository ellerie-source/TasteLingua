export type SensoryCategory = 'taste' | 'texture' | 'flavor' | 'aroma' | 'finish';

export type DifficultyLevel = 'beginner' | 'intermediate' | 'advanced';

export interface DifficultyConfig {
  id: DifficultyLevel;
  nameZh: string;
  nameEn: string;
  cefrLevel: string;
  descriptionZh: string;
  pedagogicalMethod: string;
  targetVocabComplexity: string;
  questionStyle: string;
  hintScaffolding: string;
  passThreshold: number;
  methodDescription?: string;
  focusZh?: string;
}

export interface VocabWord {
  id: string;
  word: string;
  ipa: string;
  pos: string; // part of speech, e.g., 'adj.'
  meaningZh: string;
  definitionEn: string;
  category: SensoryCategory;
  categoryLabelZh: string;
  dontSay: string;
  dontSayZh?: string;
  sayInstead: string;
  sayInsteadZh?: string;
  collocations: string[];
  exampleSentenceEn: string;
  exampleSentenceZh: string;
  cuisineOrigin: string;
  sampleDish: string;
  audioSampleText: string;
  sensoryScores: {
    sweetness: number;
    saltiness: number;
    sourness: number;
    spiciness: number;
    richness: number;
    crunchiness: number;
  };
}

export interface SoulFoodDish {
  id: string;
  nameZh: string;
  nameEn: string;
  country: string;
  countryZh: string;
  flag: string;
  keyAdjectives: string[];
  taglineZh: string;
  taglineEn: string;
  vibe: string;
  sensoryProfile: {
    sweet: number;
    savory: number;
    tangy: number;
    spicy: number;
    rich: number;
  };
  descriptionZh: string;
  descriptionEn: string;
  hospitalityIntroEn: string;
  hospitalityIntroZh: string;
  quote: string;
  badgeName: string;
  colorTheme: string;
}

export interface QuizOption {
  text: string;
  labelZh?: string;
  isCorrect: boolean;
  explanation: string;
}

export interface QuizQuestion {
  id: string;
  scenario: string;
  scenarioZh?: string;
  targetWord: string;
  question: string;
  questionZh?: string;
  options: QuizOption[];
  hint: string;
  culturalNote: string;
  userAnswer?: string;
  isAnsweredCorrectly?: boolean;
  difficulty?: DifficultyLevel;
  source?: 'curated' | 'ai' | 'custom';
}

export interface CustomMaterial {
  id: string;
  title: string;
  rawText: string;
  summaryZh: string;
  difficulty?: DifficultyLevel;
  extractedWords: string[];
  generatedQuestions?: QuizQuestion[];
  questions?: QuizQuestion[];
  createdAt?: string;
  uploadedAt?: string;
  sourceType?: string;
}

export interface AssessmentSummary {
  totalQuestions: number;
  correctAnswers: number;
  score: number;
  timeSpentSeconds: number;
  timestamp: string;
  targetWordsTested: string[];
  incorrectQuestions: QuizQuestion[];
  difficultyUsed?: DifficultyLevel;
  adaptiveNote?: string;
}

export interface AICritiqueResult {
  score: number;
  cefrLevel: string;
  detectedSensoryWords: string[];
  feedbackZh: string;
  grammarCorrection: string;
  improvedSentence: string;
  chefPraise: string;
}

export interface PassportRecord {
  unlockedDishes: string[];
  completedQuizzesCount: number;
  highestQuizScore: number;
  collectedWords: string[];
  currentAdaptiveLevel?: DifficultyLevel;
  customMaterials?: CustomMaterial[];
  stamps: Array<{
    country: string;
    flag: string;
    dishName: string;
    date: string;
  }>;
  mistakeBank: Array<{
    question: QuizQuestion;
    wrongChoice: string;
    date: string;
    resolved: boolean;
  }>;
}
