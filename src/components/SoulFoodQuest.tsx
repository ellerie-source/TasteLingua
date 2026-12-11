import React, { useState, useMemo } from 'react';
import confetti from 'canvas-confetti';
import { ALL_QUEST_DISHES, SOUL_FOOD_QUESTIONS } from '../data/foodData';
import { SoulFoodDish, SoulFoodQuestOption } from '../types';
import { playSoundEffect, speakEnglish } from '../utils/audio';
import { DishVisual } from './DishVisual';
import { FlavorRadarSVG } from './FlavorRadarSVG';
import { Volume2, RotateCcw, ArrowRight, CheckCircle2, Award, Sparkles } from 'lucide-react';

interface SoulFoodQuestProps {
  onUnlockDish: (dish: SoulFoodDish) => void;
  onNavigateToVocab: (highlightWord?: string) => void;
  onNavigateToQuiz: (dishKeywords?: string[]) => void;
  onOpenFoodCard?: (dish: SoulFoodDish) => void;
  speechRate: number;
}

function computeSoulFoodMatch(selectedOptions: SoulFoodQuestOption[]): SoulFoodDish {
  if (selectedOptions.length === 0) return ALL_QUEST_DISHES[0];

  // Aggregate the user's 5-axis sensory profile from all 3 situational choices
  const avgProfile = selectedOptions.reduce(
    (acc, opt) => ({
      sweet: acc.sweet + opt.sensoryWeights.sweet / selectedOptions.length,
      savory: acc.savory + opt.sensoryWeights.savory / selectedOptions.length,
      tangy: acc.tangy + opt.sensoryWeights.tangy / selectedOptions.length,
      spicy: acc.spicy + opt.sensoryWeights.spicy / selectedOptions.length,
      rich: acc.rich + opt.sensoryWeights.rich / selectedOptions.length,
    }),
    { sweet: 0, savory: 0, tangy: 0, spicy: 0, rich: 0 }
  );

  const chosenKeywords = selectedOptions.map((o) => o.traitKeyword);
  const chosenDishIds = selectedOptions.map((o) => o.dishId);

  let bestDish = ALL_QUEST_DISHES[0];
  let bestScore = -Infinity;

  for (const dish of ALL_QUEST_DISHES) {
    // Distance on the 5 sensory dimensions (lower distance = higher score)
    const diffSweet = dish.sensoryProfile.sweet - avgProfile.sweet;
    const diffSavory = dish.sensoryProfile.savory - avgProfile.savory;
    const diffTangy = dish.sensoryProfile.tangy - avgProfile.tangy;
    const diffSpicy = dish.sensoryProfile.spicy - avgProfile.spicy;
    const diffRich = dish.sensoryProfile.rich - avgProfile.rich;

    const distance = Math.sqrt(
      diffSweet * diffSweet +
      diffSavory * diffSavory +
      diffTangy * diffTangy +
      diffSpicy * diffSpicy +
      diffRich * diffRich
    );

    // Keyword overlap bonus
    const keywordMatches = chosenKeywords.filter((kw) => dish.keyAdjectives.includes(kw)).length;
    // Slight preference bonus if the dish also directly resonated in one of the scenes
    const sceneBonus = chosenDishIds.includes(dish.id) ? 1.8 : 0;

    const totalScore = -distance + keywordMatches * 2.2 + sceneBonus;
    if (totalScore > bestScore) {
      bestScore = totalScore;
      bestDish = dish;
    }
  }

  return bestDish;
}

export const SoulFoodQuest: React.FC<SoulFoodQuestProps> = ({
  onUnlockDish,
  onNavigateToVocab,
  onNavigateToQuiz,
  onOpenFoodCard,
  speechRate
}) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<SoulFoodQuestOption[]>([]);
  const [matchedDish, setMatchedDish] = useState<SoulFoodDish | null>(null);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  const totalSteps = SOUL_FOOD_QUESTIONS.length;
  const currentQuestion = SOUL_FOOD_QUESTIONS[currentStepIndex];
  const currentOptions = currentQuestion.options;

  const handleSelectOption = (option: SoulFoodQuestOption) => {
    playSoundEffect('click');
    const updatedSelections = [...selectedOptions, option];

    if (currentStepIndex + 1 < totalSteps) {
      setSelectedOptions(updatedSelections);
      setCurrentStepIndex(currentStepIndex + 1);
    } else {
      const winner = computeSoulFoodMatch(updatedSelections);
      setSelectedOptions(updatedSelections);
      setMatchedDish(winner);
      onUnlockDish(winner);

      playSoundEffect('celebrate');
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch {
        // ignore
      }
    }
  };

  const handleRestart = () => {
    playSoundEffect('click');
    setSelectedOptions([]);
    setCurrentStepIndex(0);
    setMatchedDish(null);
  };

  const handleSpeak = async (text: string) => {
    setIsPlayingAudio(true);
    await speakEnglish(text, speechRate);
    setIsPlayingAudio(false);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      {!matchedDish ? (
        /* 3-Step Situational Psychological Quiz Card with Photo Options */
        <div className="bg-white/95 backdrop-blur-xs rounded-3xl border border-amber-200/80 shadow-sm p-6 sm:p-8 space-y-6">
          {/* Header & Progress */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-600" />
                <span className="text-xs font-bold text-amber-800 tracking-wide">
                  探索靈魂美食 (Soul Food Quest)
                </span>
              </div>
              <span className="text-xs text-stone-500 font-medium">
                完成 3 題情境選擇，解鎖專屬「PERSONAL SOUL FOOD MATCH」
              </span>
            </div>

            <div className="flex items-center justify-between text-xs text-stone-500 tabular-nums pt-1">
              <span className="font-bold text-stone-800">
                第 {currentStepIndex + 1} / {totalSteps} 題 · {currentQuestion.titleZh}
              </span>
              <span className="text-stone-400">
                請選擇最符合直覺的一項
              </span>
            </div>

            <div className="w-full bg-amber-100/70 h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-amber-600 h-full transition-all duration-300 ease-out rounded-full"
                style={{ width: `${((currentStepIndex + 1) / totalSteps) * 100}%` }}
              />
            </div>
          </div>

          {/* Situational Question Prompt */}
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-stone-900 font-serif-display text-balance">
              {currentQuestion.questionZh}
            </h1>
            <p className="text-xs sm:text-sm text-stone-500 italic mt-1">
              {currentQuestion.questionEn}
            </p>
          </div>

          {/* 4 Situational Illustration Options (2x2 Grid) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {currentOptions.map((opt, idx) => {
              const letters = ['A', 'B', 'C', 'D'];

              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleSelectOption(opt)}
                  className="group text-left rounded-2xl border border-stone-200/90 hover:border-amber-500 bg-white hover:bg-amber-50/40 overflow-hidden transition-all shadow-2xs hover:shadow-md flex flex-col"
                >
                  {/* Generated Situational Illustration */}
                  <div className="relative h-44 w-full overflow-hidden bg-stone-900">
                    <img
                      src={opt.optionImage}
                      alt={opt.textZh}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-transparent p-3.5 flex flex-col justify-start">
                      <div className="flex items-center justify-between">
                        <span className="w-7 h-7 rounded-lg bg-white/95 group-hover:bg-amber-500 text-stone-900 font-bold text-xs flex items-center justify-center shadow-xs transition-colors">
                          {letters[idx]}
                        </span>
                        <span className="text-xs font-semibold text-amber-200 bg-black/50 px-2.5 py-1 rounded-md backdrop-blur-xs">
                          對應：{opt.personalityTagZh}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Situational Psychological Choice Text */}
                  <div className="p-4 flex-1 flex flex-col justify-between gap-2">
                    <div>
                      <p className="text-sm font-bold text-stone-900 leading-snug group-hover:text-amber-900">
                        {letters[idx]}. {opt.textZh}
                      </p>
                      <p className="text-xs text-stone-500 italic mt-0.5">
                        {opt.textEn}
                      </p>
                    </div>
                    <div className="flex items-center justify-end pt-2 border-t border-stone-100 text-xs">
                      <span className="font-semibold text-amber-700 group-hover:translate-x-0.5 transition-transform">
                        選這項 →
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {currentStepIndex > 0 && (
            <div className="pt-2 border-t border-stone-100 flex items-center justify-between text-xs text-stone-500">
              <button
                type="button"
                onClick={() => {
                  playSoundEffect('click');
                  setSelectedOptions((prev) => prev.slice(0, -1));
                  setCurrentStepIndex(currentStepIndex - 1);
                }}
                className="hover:text-stone-900 font-medium"
              >
                ← 回到上一題情境
              </button>
              <span>
                已選：{selectedOptions.map((o) => o.personalityTagZh).join(' · ')}
              </span>
            </div>
          )}
        </div>
      ) : (
        /* PERSONAL SOUL FOOD MATCH Bento Result Showcase */
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 relative min-h-[320px] lg:min-h-[380px] rounded-2xl overflow-hidden bg-stone-900 shadow-sm">
              <DishVisual dish={matchedDish} className="lg:h-full" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent p-6 sm:p-8 flex flex-col justify-between text-white">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="text-amber-300 font-bold tracking-widest uppercase">
                    PERSONAL SOUL FOOD MATCH
                  </span>
                  {onOpenFoodCard && (
                    <button
                      onClick={() => onOpenFoodCard(matchedDish)}
                      className="flex items-center gap-1.5 px-3.5 py-1.5 bg-amber-500 hover:bg-amber-400 text-stone-950 rounded-lg font-bold transition-colors whitespace-nowrap"
                    >
                      <Award className="w-3.5 h-3.5" />
                      <span>專屬美食卡</span>
                    </button>
                  )}
                </div>

                <div className="space-y-1.5">
                  <div className="text-xs text-amber-200 font-medium">
                    {matchedDish.flag} {matchedDish.countryZh} · {matchedDish.country}
                  </div>
                  <h1 className="text-3xl sm:text-4xl font-bold font-serif-display tracking-tight">
                    {matchedDish.nameZh}
                  </h1>
                  <p className="text-base text-amber-200 italic font-medium">
                    {matchedDish.nameEn}
                  </p>
                  <p className="text-xs text-stone-200 pt-2 max-w-lg leading-relaxed">
                    {matchedDish.descriptionZh}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white/95 rounded-2xl border border-amber-200/80 p-6 flex flex-col justify-between gap-4">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-stone-900">五維味覺性格圖譜</h2>
                <span className="text-xs font-semibold text-amber-800">{matchedDish.vibe}</span>
              </div>

              <div className="py-1">
                <FlavorRadarSVG
                  size={200}
                  axes={[
                    { label: '甜 Sweet', value: matchedDish.sensoryProfile.sweet },
                    { label: '鹹 Savory', value: matchedDish.sensoryProfile.savory },
                    { label: '酸 Tangy', value: matchedDish.sensoryProfile.tangy },
                    { label: '辣 Spicy', value: matchedDish.sensoryProfile.spicy },
                    { label: '濃 Rich', value: matchedDish.sensoryProfile.rich },
                  ]}
                />
              </div>

              {/* Personality Path Summary */}
              {selectedOptions.length > 0 && (
                <div className="p-3 rounded-xl bg-amber-50/80 border border-amber-200/70 text-xs space-y-1">
                  <span className="font-bold text-amber-900 block">
                    測驗結果組合：{selectedOptions.map((o) => o.personalityTagZh).join(' × ')}
                  </span>
                  <p className="text-stone-600 leading-relaxed">
                    根據你在 3 個情境中的直覺選擇，你與「{matchedDish.nameZh}」的感官靈魂高度共鳴！
                  </p>
                </div>
              )}

              <div className="grid grid-cols-5 gap-2 pt-3 border-t border-stone-100 text-center tabular-nums">
                <div>
                  <span className="text-[11px] text-stone-400 block">甜</span>
                  <span className="text-sm font-bold text-stone-900">{matchedDish.sensoryProfile.sweet}</span>
                </div>
                <div>
                  <span className="text-[11px] text-stone-400 block">鹹</span>
                  <span className="text-sm font-bold text-stone-900">{matchedDish.sensoryProfile.savory}</span>
                </div>
                <div>
                  <span className="text-[11px] text-stone-400 block">酸</span>
                  <span className="text-sm font-bold text-stone-900">{matchedDish.sensoryProfile.tangy}</span>
                </div>
                <div>
                  <span className="text-[11px] text-stone-400 block">辣</span>
                  <span className="text-sm font-bold text-stone-900">{matchedDish.sensoryProfile.spicy}</span>
                </div>
                <div>
                  <span className="text-[11px] text-stone-400 block">濃</span>
                  <span className="text-sm font-bold text-stone-900">{matchedDish.sensoryProfile.rich}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white/95 rounded-2xl border border-amber-200/80 p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-stone-900">本道料理關鍵單字</h3>
              <span className="text-xs text-stone-500">點擊喇叭聆聽發音</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {matchedDish.keyAdjectives.map((word) => (
                <button
                  key={word}
                  type="button"
                  onClick={() => handleSpeak(word)}
                  disabled={isPlayingAudio}
                  className="px-4 py-3 rounded-xl border border-stone-200 hover:border-amber-500 hover:bg-amber-50/40 transition-all flex items-center justify-between text-left"
                >
                  <span className="text-base font-bold text-stone-900 capitalize font-serif-display">
                    {word}
                  </span>
                  <Volume2 className="w-4 h-4 text-amber-700 shrink-0" />
                </button>
              ))}
            </div>

            <div className="pt-4 border-t border-stone-100 flex flex-col sm:flex-row items-center justify-between gap-3">
              <button
                onClick={handleRestart}
                className="flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg border border-stone-300 text-stone-700 hover:bg-stone-50 text-xs font-semibold w-full sm:w-auto whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>重新心理測驗</span>
              </button>

              <div className="flex flex-col sm:flex-row items-center gap-2.5 w-full sm:w-auto">
                <button
                  onClick={() => onNavigateToVocab(matchedDish.keyAdjectives[0])}
                  className="flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold transition-colors w-full sm:w-auto whitespace-nowrap"
                >
                  <span>前往單字卡</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => onNavigateToQuiz(matchedDish.keyAdjectives)}
                  className="flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-lg bg-stone-900 hover:bg-stone-800 text-amber-300 text-xs font-semibold transition-colors w-full sm:w-auto whitespace-nowrap"
                >
                  <span>直接評量</span>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
