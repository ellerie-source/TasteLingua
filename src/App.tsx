import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { CuteFoodBackground } from './components/CuteFoodBackground';
import { SoulFoodQuest } from './components/SoulFoodQuest';
import { VocabVault } from './components/VocabVault';
import { FormativeAssessment } from './components/FormativeAssessment';
import { AICritiqueStudio } from './components/AICritiqueStudio';
import { PassportPortfolio } from './components/PassportPortfolio';
import { PassportLockedView } from './components/PassportLockedView';
import { PersonalFoodCardModal } from './components/PersonalFoodCardModal';
import { SoulFoodDish, AssessmentSummary, QuizQuestion, PassportRecord, DifficultyLevel } from './types';
import { ALL_QUEST_DISHES } from './data/foodData';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('quest');
  const [speechRate, setSpeechRate] = useState<number>(0.8);
  const [highlightWord, setHighlightWord] = useState<string | undefined>(undefined);
  const [quizPresetWords, setQuizPresetWords] = useState<string[] | undefined>(undefined);
  const [currentDifficulty, setCurrentDifficulty] = useState<DifficultyLevel>('A1');
  const [activeCardDish, setActiveCardDish] = useState<SoulFoodDish | null>(null);

  // Track completion of all prerequisite tasks: 1, 2, 3, 4
  const [taskProgress, setTaskProgress] = useState<{ vocabDone: boolean; criticDone: boolean }>(() => {
    try {
      const saved = localStorage.getItem('tastelingua_tasks_v2');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      // ignore
    }
    return { vocabDone: false, criticDone: false };
  });

  useEffect(() => {
    try {
      localStorage.setItem('tastelingua_tasks_v2', JSON.stringify(taskProgress));
    } catch (e) {
      // ignore
    }
  }, [taskProgress]);

  // Persistent Passport Record
  const [passport, setPassport] = useState<PassportRecord>(() => {
    try {
      const saved = localStorage.getItem('tastelingua_passport_v2');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      // ignore
    }
    return {
      unlockedDishes: [], // starts empty: dishes only unlock when user actually completes them in Task 1!
      completedQuizzesCount: 0,
      highestQuizScore: 0,
      collectedWords: ['oily', 'crispy', 'juicy', 'sweet', 'sour', 'salty', 'bitter', 'spicy'],
      currentAdaptiveLevel: 'A1',
      stamps: [],
      mistakeBank: []
    };
  });

  useEffect(() => {
    try {
      localStorage.setItem('tastelingua_passport_v2', JSON.stringify(passport));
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

    // Auto pop-up the personal food card modal with image upon unlocking!
    setActiveCardDish(dish);
  };

  const handleNavigateToVocab = (word?: string) => {
    setHighlightWord(word);
    setActiveTab('vocab');
  };

  const handleNavigateToQuiz = (words?: string[]) => {
    setQuizPresetWords(words);
    setActiveTab('quiz');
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
    setActiveTab('quiz');
  };

  // Check completion of all 4 preceding tasks
  const isTask1Done = passport.unlockedDishes.length > 0;
  const isTask2Done = taskProgress.vocabDone;
  const isTask3Done = passport.completedQuizzesCount > 0;
  const isTask4Done = taskProgress.criticDone;
  const completedTasksCount = [isTask1Done, isTask2Done, isTask3Done, isTask4Done].filter(Boolean).length;
  const isPassportUnlocked = isTask1Done && isTask2Done && isTask3Done && isTask4Done;

  return (
    <div className="relative min-h-screen flex flex-col text-stone-900 selection:bg-amber-200">
      <CuteFoodBackground />
      <div className="relative z-10 min-h-screen flex flex-col">
        <Header
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          speechRate={speechRate}
          setSpeechRate={setSpeechRate}
          unlockedCount={passport.unlockedDishes.length}
          totalSoulFoods={ALL_QUEST_DISHES.length}
          currentDifficulty={currentDifficulty}
          onDifficultyChange={setCurrentDifficulty}
          isPassportUnlocked={isPassportUnlocked}
          completedTasksCount={completedTasksCount}
        />

        <main className="flex-1">
          {activeTab === 'quest' && (
            <SoulFoodQuest
              onUnlockDish={handleUnlockDish}
              onNavigateToVocab={handleNavigateToVocab}
              onNavigateToQuiz={handleNavigateToQuiz}
              onOpenFoodCard={(dish) => setActiveCardDish(dish)}
              speechRate={speechRate}
            />
          )}

          {activeTab === 'vocab' && (
            <VocabVault
              initialHighlightWord={highlightWord}
              assignedDish={
                passport.unlockedDishes.length > 0
                  ? ALL_QUEST_DISHES.find((d) => d.id === passport.unlockedDishes[passport.unlockedDishes.length - 1]) || ALL_QUEST_DISHES[0]
                  : null
              }
              onNavigateToQuiz={handleNavigateToQuiz}
              onNavigateToQuest={() => setActiveTab('quest')}
              onVocabCompleted={() => setTaskProgress((prev) => ({ ...prev, vocabDone: true }))}
              speechRate={speechRate}
            />
          )}

          {activeTab === 'quiz' && (
            <FormativeAssessment
              presetTargetWords={quizPresetWords}
              currentDifficulty={currentDifficulty}
              onDifficultyChange={setCurrentDifficulty}
              onCompleteAssessment={handleCompleteAssessment}
              onNavigateToCritic={() => setActiveTab('critic')}
              onNavigateToPortfolio={() => setActiveTab('passport')}
              speechRate={speechRate}
            />
          )}

          {activeTab === 'critic' && (
            <AICritiqueStudio
              speechRate={speechRate}
              assignedDish={
                passport.unlockedDishes.length > 0
                  ? ALL_QUEST_DISHES.find((d) => d.id === passport.unlockedDishes[passport.unlockedDishes.length - 1]) || ALL_QUEST_DISHES[0]
                  : null
              }
              isPassportUnlocked={isPassportUnlocked}
              onNavigateToQuest={() => setActiveTab('quest')}
              onNavigateToPassport={() => setActiveTab('passport')}
              onSentenceMastered={() => setTaskProgress((prev) => ({ ...prev, criticDone: true }))}
            />
          )}

          {activeTab === 'passport' && (
            isPassportUnlocked ? (
              <PassportPortfolio
                passport={passport}
                onRetestMistakes={handleRetestMistakes}
                onOpenFoodCard={(dish) => setActiveCardDish(dish)}
                onNavigateToHome={() => setActiveTab('quest')}
                onNavigateToVocab={handleNavigateToVocab}
              />
            ) : (
              <PassportLockedView
                task1Done={isTask1Done}
                task2Done={isTask2Done}
                task3Done={isTask3Done}
                task4Done={isTask4Done}
                onNavigateToTab={(tabId) => setActiveTab(tabId)}
              />
            )
          )}
        </main>

        <PersonalFoodCardModal
          dish={activeCardDish}
          onClose={() => setActiveCardDish(null)}
          onNavigateToVocab={handleNavigateToVocab}
          onNavigateToQuiz={handleNavigateToQuiz}
          speechRate={speechRate}
        />

        <footer className="border-t border-amber-200/70 bg-white/70 backdrop-blur-xs py-5 text-xs text-stone-500 print:hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2">
            <span className="font-serif-display font-bold text-stone-800">TasteLingua</span>
            <span className="text-stone-400">世界美食英語學習平台</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
