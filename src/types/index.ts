export type SensoryCategory = 'taste' | 'texture' | 'flavor' | 'aroma' | 'finish';

export type DifficultyLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1';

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
  imageUrl?: string;
}

export interface SoulFoodQuestOption {
  id: string;
  dishId: string;
  optionImage: string;
  personalityTagZh: string;
  textZh: string;
  textEn: string;
  traitKeyword: string;
  sensoryWeights: {
    sweet: number;
    savory: number;
    tangy: number;
    spicy: number;
    rich: number;
  };
}

export interface SoulFoodQuestQuestion {
  id: string;
  step: number;
  titleZh: string;
  titleEn: string;
  questionZh: string;
  questionEn: string;
  options: SoulFoodQuestOption[];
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
  source?: 'curated' | 'ai';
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

export type CriticGrade = 'A' | 'B' | 'C' | 'D';

export interface AICritiqueResult {
  passed?: boolean;
  grade: CriticGrade;
  gradeReasonZh: string;
  errorAnalysisZh: string;
  cefrLevel: string;
  cefrReasonZh?: string;
  detectedSensoryWords: string[];
  spellingCorrections?: Array<{
    wrong: string;
    correct: string;
  }>;
  feedbackZh: string;
  grammarCorrection: string;
  writingSuggestionZh?: string;
  betterSentenceEn?: string;
  improvedSentence?: string;
  chefPraise: string;
}

export interface PassportRecord {
  unlockedDishes: string[];
  completedQuizzesCount: number;
  highestQuizScore: number;
  collectedWords: string[];
  currentAdaptiveLevel?: DifficultyLevel;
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
