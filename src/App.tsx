import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { SoulFoodQuest } from './components/SoulFoodQuest';
import { VocabVault } from './components/VocabVault';
import { FormativeAssessment } from './components/FormativeAssessment';
import { AICritiqueStudio } from './components/AICritiqueStudio';
import { CustomMaterialUpload } from './components/CustomMaterialUpload';
import { PassportPortfolio } from './components/PassportPortfolio';
import { SoulFoodDish, AssessmentSummary, QuizQuestion, PassportRecord, DifficultyLevel, CustomMaterial } from './types';
import { SOUL_FOODS } from './data/foodData';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('quest');
  const [speechRate, setSpeechRate] = useState<number>(0.8);
  const [highlightWord, setHighlightWord] = useState<string | undefined>(undefined);
  const [quizPresetWords, setQuizPresetWords] = useState<string[] | undefined>(undefined);
  const [customQuizQuestions, setCustomQuizQuestions] = useState<QuizQuestion[] | undefined>(undefined);
  const [customMaterialTitle, setCustomMaterialTitle] = useState<string | undefined>(undefined);
  const [currentDifficulty, setCurrentDifficulty] = useState<DifficultyLevel>('intermediate');

  // Persistent Passport Record
  const [passport, setPassport] = useState<PassportRecord>(() => {
    try {
      const saved = localStorage.getItem('tastelingua_passport_v1');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      // ignore
    }
    return {
      unlockedDishes: ['pepper-bun', 'lemon-tart'], // initial friendly starters
      completedQuizzesCount: 0,
      highestQuizScore: 0,
      collectedWords: ['oily', 'crispy', 'juicy', 'sweet', 'sour', 'salty', 'bitter', 'spicy'],
      currentAdaptiveLevel: 'intermediate',
      customMaterials: [],
      stamps: [
        { country: 'Taiwan', flag: '🇹🇼', dishName: '台灣炭火酥脆胡椒餅', date: new Date().toISOString() },
        { country: 'France', flag: '🇫🇷', dishName: '法式經典酥皮檸檬塔', date: new Date().toISOString() }
      ],
      mistakeBank: []
    };
  });

  useEffect(() => {
    try {
      localStorage.setItem('tastelingua_passport_v1', JSON.stringify(passport));
    } catch (e) {
      // ignore
    }
  }, [passport]);

  // Handlers for TBLT workflow transitions
  const handleUnlockDish = (dish: SoulFoodDish) => {
    setPassport((prev) => {
      const alreadyUnlocked = prev.unlockedDishes.includes(dish.id);
      const updatedDishes = alreadyUnlocked ? prev.unlockedDishes : [...prev.unlockedDishes, dish.id];
      const updatedStamps = alreadyUnlocked
        ? prev.stamps
        : [...prev.stamps, { country: dish.country, flag: dish.flag, dishName: dish.nameZh, date: new Date().toISOString() }];

      return {
        ...prev,
        unlockedDishes: updatedDishes,
        stamps: updatedStamps
      };
    });
  };

  const handleNavigateToVocab = (word?: string) => {
    setHighlightWord(word);
    setActiveTab('vocab');
  };

  const handleNavigateToQuiz = (words?: string[]) => {
    setQuizPresetWords(words);
    setCustomQuizQuestions(undefined);
    setCustomMaterialTitle(undefined);
    setActiveTab('quiz');
  };

  const handleLaunchCustomQuiz = (questions: QuizQuestion[], materialTitle: string) => {
    setCustomQuizQuestions(questions);
    setCustomMaterialTitle(materialTitle);
    setQuizPresetWords(undefined);
    setActiveTab('quiz');
  };

  const handleMaterialCreated = (material: CustomMaterial) => {
    setPassport((prev) => ({
      ...prev,
      customMaterials: [...(prev.customMaterials || []), material]
    }));
  };

  const handleCompleteAssessment = (summary: AssessmentSummary) => {
    setPassport((prev) => {
      // Add incorrect items to mistake bank (avoiding duplicate IDs)
      const newMistakes = summary.incorrectQuestions.map((q) => ({
        question: q,
        wrongChoice: q.userAnswer || '',
        date: new Date().toISOString(),
        resolved: false
      }));

      const existingIds = new Set(prev.mistakeBank.map((m) => m.question.id));
      const filteredNew = newMistakes.filter((m) => !existingIds.has(m.question.id));

      return {
        ...prev,
        completedQuizzesCount: prev.completedQuizzesCount + 1,
        highestQuizScore: Math.max(prev.highestQuizScore, summary.score),
        currentAdaptiveLevel: summary.difficultyUsed || prev.currentAdaptiveLevel || currentDifficulty,
        mistakeBank: [...prev.mistakeBank, ...filteredNew]
      };
    });
  };

  const handleRetestMistakes = (questions: QuizQuestion[]) => {
    setQuizPresetWords(questions.map((q) => q.targetWord));
    setCustomQuizQuestions(undefined);
    setCustomMaterialTitle(undefined);
    setActiveTab('quiz');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fcfbf7] text-stone-900 selection:bg-amber-200">
      {/* Header Navigation */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        speechRate={speechRate}
        setSpeechRate={setSpeechRate}
        unlockedCount={passport.unlockedDishes.length}
        totalSoulFoods={SOUL_FOODS.length}
        currentDifficulty={currentDifficulty}
        onDifficultyChange={setCurrentDifficulty}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {activeTab === 'quest' && (
          <SoulFoodQuest
            onUnlockDish={handleUnlockDish}
            onNavigateToVocab={handleNavigateToVocab}
            onNavigateToQuiz={handleNavigateToQuiz}
            speechRate={speechRate}
          />
        )}

        {activeTab === 'vocab' && (
          <VocabVault
            initialHighlightWord={highlightWord}
            onNavigateToQuiz={handleNavigateToQuiz}
            speechRate={speechRate}
          />
        )}

        {activeTab === 'quiz' && (
          <FormativeAssessment
            presetTargetWords={quizPresetWords}
            customQuestions={customQuizQuestions}
            customMaterialTitle={customMaterialTitle}
            currentDifficulty={currentDifficulty}
            onDifficultyChange={setCurrentDifficulty}
            onCompleteAssessment={handleCompleteAssessment}
            onNavigateToPortfolio={() => setActiveTab('passport')}
            speechRate={speechRate}
          />
        )}

        {activeTab === 'critic' && (
          <AICritiqueStudio speechRate={speechRate} />
        )}

        {activeTab === 'upload' && (
          <CustomMaterialUpload
            onMaterialCreated={handleMaterialCreated}
            onLaunchAssessmentWithQuestions={handleLaunchCustomQuiz}
            currentDifficulty={currentDifficulty}
            onDifficultyChange={setCurrentDifficulty}
          />
        )}

        {activeTab === 'passport' && (
          <PassportPortfolio
            passport={passport}
            onRetestMistakes={handleRetestMistakes}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-stone-200 bg-white/60 py-6 text-xs text-stone-500 print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div>
            <strong className="text-stone-800 font-semibold">TasteLingua</strong> · 結合生成式AI與即時形成性評量之世界美食英語學習平台
          </div>
          <div className="flex items-center gap-4 text-stone-400">
            <span>情境教學法 (SLT)</span>
            <span>·</span>
            <span>任務型語言教學 (TBLT)</span>
            <span>·</span>
            <span>108 課綱高職英語多元表現</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
