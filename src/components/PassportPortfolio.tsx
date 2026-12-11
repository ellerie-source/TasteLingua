import React, { useState, useMemo } from 'react';
import { ALL_QUEST_DISHES, VOCABULARY_LIST } from '../data/foodData';
import { PassportRecord, QuizQuestion, SoulFoodDish } from '../types';
import { DishVisual } from './DishVisual';
import { CheckCircle2, RotateCcw, Lock, Home, BookOpen, ArrowRight, Sparkles } from 'lucide-react';

interface PassportPortfolioProps {
  passport: PassportRecord;
  onRetestMistakes: (questions: QuizQuestion[]) => void;
  onOpenFoodCard?: (dish: SoulFoodDish) => void;
  onNavigateToHome?: () => void;
  onNavigateToVocab?: (word?: string) => void;
}

export const PassportPortfolio: React.FC<PassportPortfolioProps> = ({
  passport,
  onRetestMistakes,
  onOpenFoodCard,
  onNavigateToHome,
  onNavigateToVocab,
}) => {
  const [activeTab, setActiveTab] = useState<'passport' | 'mistakes'>('passport');

  // Compute which core lesson words have been covered by unlocked dishes vs still unlearned
  const { coveredWordIds, unlearnedWords, remainingDishesCount } = useMemo(() => {
    const unlockedSet = new Set(passport.unlockedDishes);
    const covered = new Set<string>();
    for (const dish of ALL_QUEST_DISHES) {
      if (unlockedSet.has(dish.id)) {
        for (const adj of dish.keyAdjectives) {
          covered.add(adj.toLowerCase());
        }
      }
    }
    const missing = VOCABULARY_LIST.filter((v) => !covered.has(v.id));
    const remaining = ALL_QUEST_DISHES.length - passport.unlockedDishes.length;
    return {
      coveredWordIds: covered,
      unlearnedWords: missing,
      remainingDishesCount: remaining,
    };
  }, [passport.unlockedDishes]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Header Strip + Home Return */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-stone-200/80">
        <h1 className="text-xl sm:text-2xl font-bold font-serif-display text-stone-900">
          世界美食護照
        </h1>

        <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto">
          <div className="flex items-center gap-1 p-1 bg-stone-100 rounded-lg border border-stone-200/80">
            <button
              onClick={() => setActiveTab('passport')}
              className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                activeTab === 'passport' ? 'bg-white text-stone-900 shadow-2xs' : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              美食印章 ({passport.unlockedDishes.length}/{ALL_QUEST_DISHES.length})
            </button>
            <button
              onClick={() => setActiveTab('mistakes')}
              className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                activeTab === 'mistakes' ? 'bg-white text-stone-900 shadow-2xs' : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              錯題複習 ({passport.mistakeBank.length})
            </button>
          </div>

          {onNavigateToHome && (
            <button
              type="button"
              onClick={onNavigateToHome}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-stone-900 hover:bg-stone-800 text-amber-300 text-xs font-semibold transition-colors whitespace-nowrap"
            >
              <Home className="w-3.5 h-3.5" />
              <span>回到主頁</span>
            </button>
          )}
        </div>
      </div>

      {activeTab === 'passport' ? (
        <div className="space-y-6">
          {/* Clean 4-Metric Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 tabular-nums">
            <div className="p-4 bg-white rounded-xl border border-stone-200/90">
              <span className="text-xs text-stone-500 block">已收集印章</span>
              <div className="text-2xl font-bold font-mono text-stone-900 mt-1">
                {passport.unlockedDishes.length} / {ALL_QUEST_DISHES.length}
              </div>
            </div>
            <div className="p-4 bg-white rounded-xl border border-stone-200/90">
              <span className="text-xs text-stone-500 block">已搭配學習單字</span>
              <div className="text-2xl font-bold font-mono text-amber-700 mt-1">
                {VOCABULARY_LIST.length - unlearnedWords.length} / {VOCABULARY_LIST.length}
              </div>
            </div>
            <div className="p-4 bg-white rounded-xl border border-stone-200/90">
              <span className="text-xs text-stone-500 block">評量最高分</span>
              <div className="text-2xl font-bold font-mono text-emerald-700 mt-1">
                {passport.highestQuizScore || 0}
              </div>
            </div>
            <div className="p-4 bg-white rounded-xl border border-stone-200/90">
              <span className="text-xs text-stone-500 block">待複習錯題</span>
              <div className="text-2xl font-bold font-mono text-rose-600 mt-1">
                {passport.mistakeBank.length}
              </div>
            </div>
          </div>

          {/* What Remains to Learn + Return to Home Card */}
          <div className="bg-white/95 rounded-2xl border border-amber-200/90 p-5 sm:p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
                <h2 className="text-base font-bold text-stone-900">
                  {unlearnedWords.length === 0 && remainingDishesCount === 0 && passport.mistakeBank.length === 0
                    ? '恭喜！所有料理印章與本課單字都已完成'
                    : '看看還有什麼還沒學'}
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {onNavigateToVocab && (
                  <button
                    type="button"
                    onClick={() => onNavigateToVocab(unlearnedWords[0]?.word)}
                    className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-stone-200 hover:bg-stone-50 text-stone-700 text-xs font-semibold transition-colors"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-amber-700" />
                    <span>前往單字卡學習</span>
                  </button>
                )}
                {onNavigateToHome && (
                  <button
                    type="button"
                    onClick={onNavigateToHome}
                    className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold transition-colors"
                  >
                    <span>回主頁探索新美食</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-stone-100">
              {/* Unlearned Core Words */}
              <div className="space-y-2">
                <span className="text-xs font-bold text-stone-700 block">
                  尚未透過料理搭配練到的單字（{unlearnedWords.length} 個）
                </span>
                {unlearnedWords.length === 0 ? (
                  <p className="text-xs text-emerald-700 font-medium flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>全部 8 個本課核心單字都已涵蓋！</span>
                  </p>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {unlearnedWords.map((vocab) => (
                      <button
                        key={vocab.id}
                        type="button"
                        onClick={() => onNavigateToVocab && onNavigateToVocab(vocab.word)}
                        className="px-3 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 border border-amber-200 text-xs font-semibold text-amber-900 flex items-center gap-1.5 transition-colors"
                      >
                        <span className="capitalize font-serif-display font-bold">{vocab.word}</span>
                        <span className="text-stone-500">{vocab.meaningZh}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Remaining World Dishes & Mistake Reminder */}
              <div className="space-y-2">
                <span className="text-xs font-bold text-stone-700 block">
                  待蒐集世界料理與錯題
                </span>
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  {remainingDishesCount > 0 ? (
                    <span className="px-3 py-1.5 rounded-lg bg-stone-100 text-stone-700 font-medium">
                      還有 {remainingDishesCount} 道世界美食尚未解鎖
                    </span>
                  ) : (
                    <span className="px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 font-medium">
                      12 道料理印章已全數集齊
                    </span>
                  )}

                  {passport.mistakeBank.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setActiveTab('mistakes')}
                      className="px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-800 font-semibold transition-colors"
                    >
                      有 {passport.mistakeBank.length} 題錯題待複習 →
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* 12-Dish Gallery */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ALL_QUEST_DISHES.map((dish) => {
              const isUnlocked = passport.unlockedDishes.includes(dish.id);
              return (
                <div
                  key={dish.id}
                  onClick={() => {
                    if (isUnlocked && onOpenFoodCard) {
                      onOpenFoodCard(dish);
                    }
                  }}
                  className={`rounded-2xl border overflow-hidden transition-all flex flex-col justify-between group select-none ${
                    isUnlocked
                      ? 'bg-white border-amber-300 shadow-xs hover:shadow-md hover:-translate-y-0.5 cursor-pointer'
                      : 'bg-stone-100 border-stone-200 opacity-75 cursor-not-allowed'
                  }`}
                >
                  <div className="relative h-40 w-full overflow-hidden bg-stone-900">
                    <DishVisual
                      dish={dish}
                      dimmed={!isUnlocked}
                      imgClassName={isUnlocked ? 'group-hover:scale-105 transition-transform duration-500' : ''}
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25 p-3 flex flex-col justify-between">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-white">
                          {dish.flag} {dish.countryZh}
                        </span>
                        {isUnlocked && (
                          <span className="w-6 h-6 rounded-full bg-amber-500 text-stone-950 font-bold flex items-center justify-center text-xs">
                            ★
                          </span>
                        )}
                      </div>
                    </div>

                    {!isUnlocked && (
                      <div className="absolute inset-0 bg-stone-950/60 backdrop-blur-[1px] flex flex-col items-center justify-center text-white">
                        <Lock className="w-5 h-5 text-amber-300 mb-1" />
                        <span className="text-xs font-semibold text-stone-200">尚未解鎖</span>
                      </div>
                    )}
                  </div>

                  <div className="p-4 space-y-2.5">
                    <div>
                      <h3 className={`text-base font-bold font-serif-display ${isUnlocked ? 'text-stone-900' : 'text-stone-500'}`}>
                        {dish.nameZh}
                      </h3>
                      <p className="text-xs text-stone-400 truncate">{dish.nameEn}</p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 text-xs font-mono">
                      {dish.keyAdjectives.map((adj) => (
                        <span
                          key={adj}
                          className={
                            coveredWordIds.has(adj.toLowerCase())
                              ? 'text-emerald-700 font-semibold'
                              : 'text-stone-400'
                          }
                        >
                          {adj}
                        </span>
                      ))}
                    </div>

                    <div className="pt-2.5 border-t border-stone-100 flex items-center justify-between text-xs">
                      {isUnlocked ? (
                        <span className="font-semibold text-amber-800 flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                          <span>開啟專屬美食卡 →</span>
                        </span>
                      ) : (
                        <span className="text-stone-400">回主頁探索解鎖</span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* Mistake Notebook */
        <div className="bg-white rounded-2xl border border-stone-200/90 p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-stone-100">
            <h2 className="text-lg font-bold text-stone-900">評量錯題重溫</h2>
            {passport.mistakeBank.length > 0 && (
              <button
                onClick={() => onRetestMistakes(passport.mistakeBank.map((m) => m.question))}
                className="flex items-center gap-1.5 px-4 py-2 bg-stone-900 hover:bg-stone-800 text-amber-300 rounded-lg text-xs font-semibold transition-colors self-start sm:self-auto"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>重測錯題</span>
              </button>
            )}
          </div>

          {passport.mistakeBank.length === 0 ? (
            <div className="text-center py-12 space-y-2">
              <CheckCircle2 className="w-9 h-9 text-emerald-500 mx-auto" />
              <p className="text-sm font-bold text-stone-800">目前沒有錯題紀錄</p>
            </div>
          ) : (
            <div className="space-y-4">
              {passport.mistakeBank.map((record, idx) => {
                const correctOpt = record.question.options.find((o) => o.isCorrect);
                return (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-stone-50/70 border border-stone-200/80 space-y-2"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-amber-900">{record.question.targetWord}</span>
                      <span className="text-stone-400 tabular-nums">
                        {new Date(record.date).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-stone-900">{record.question.question}</p>
                    <div className="flex flex-wrap gap-4 text-xs pt-1">
                      <span className="text-rose-700">錯選：{record.wrongChoice}</span>
                      <span className="text-emerald-700">正解：{correctOpt?.text}</span>
                    </div>
                    <p className="text-xs text-stone-600 pt-1">{correctOpt?.explanation}</p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
