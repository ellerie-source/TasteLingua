import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { SOUL_FOOD_QUESTIONS, SOUL_FOODS } from '../data/foodData';
import { SoulFoodDish } from '../types';
import { playSoundEffect, speakEnglish } from '../utils/audio';
import { Sparkles, Volume2, RotateCcw, ArrowRight, CheckCircle2, BookmarkCheck, UtensilsCrossed, Globe2 } from 'lucide-react';

interface SoulFoodQuestProps {
  onUnlockDish: (dish: SoulFoodDish) => void;
  onNavigateToVocab: (highlightWord?: string) => void;
  onNavigateToQuiz: (dishKeywords?: string[]) => void;
  speechRate: number;
}

export const SoulFoodQuest: React.FC<SoulFoodQuestProps> = ({
  onUnlockDish,
  onNavigateToVocab,
  onNavigateToQuiz,
  speechRate
}) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [selectedChoices, setSelectedChoices] = useState<Record<string, string>>({});
  const [matchedDish, setMatchedDish] = useState<SoulFoodDish | null>(null);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  const currentQuestion = SOUL_FOOD_QUESTIONS[currentStepIndex];
  const totalSteps = SOUL_FOOD_QUESTIONS.length;

  const handleSelectOption = (dishKey: string) => {
    playSoundEffect('click');
    const updated = { ...selectedChoices, [currentQuestion.id]: dishKey };
    setSelectedChoices(updated);

    if (currentStepIndex + 1 < totalSteps) {
      setCurrentStepIndex(currentStepIndex + 1);
    } else {
      // Calculate best matched soul food
      calculateResult(updated);
    }
  };

  const calculateResult = (choices: Record<string, string>) => {
    // Tally votes for each dish
    const counts: Record<string, number> = {};
    Object.values(choices).forEach((key) => {
      counts[key] = (counts[key] || 0) + 1;
    });

    let bestDishKey = Object.keys(counts)[0] || 'pepper-bun';
    let highest = -1;
    for (const [key, cnt] of Object.entries(counts)) {
      if (cnt > highest) {
        highest = cnt;
        bestDishKey = key;
      }
    }

    const result = SOUL_FOODS.find((d) => d.id === bestDishKey) || SOUL_FOODS[0];
    setMatchedDish(result);
    onUnlockDish(result);

    // Trigger celebration
    playSoundEffect('celebrate');
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (e) {
      // ignore
    }
  };

  const handleRestart = () => {
    playSoundEffect('click');
    setSelectedChoices({});
    setCurrentStepIndex(0);
    setMatchedDish(null);
  };

  const handleSpeak = async (text: string) => {
    setIsPlayingAudio(true);
    await speakEnglish(text, speechRate);
    setIsPlayingAudio(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Theoretical Context Banner: SLT & TBLT */}
      <div className="mb-8 p-4 bg-amber-50/70 border border-amber-200/80 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-amber-900">
        <div className="flex items-start sm:items-center gap-2.5">
          <span className="p-1.5 bg-amber-200/70 rounded-lg text-amber-800 shrink-0">
            <UtensilsCrossed className="w-4 h-4" />
          </span>
          <div>
            <strong className="font-semibold text-amber-950">任務一：探索你的靈魂美食 (3 題趣味測驗)</strong>
            <p className="text-amber-800/90 mt-0.5">
              回答 3 個日常飲食小問題，測出你的專屬命定美食，自然學會 8 大道地口感單字！
            </p>
          </div>
        </div>
        <div className="self-end sm:self-center text-amber-800/80 font-mono text-[11px] whitespace-nowrap">
          高職一年級生活英語
        </div>
      </div>

      {!matchedDish ? (
        /* Questionnaire View */
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-stone-200 shadow-sm relative overflow-hidden">
          {/* Step Indicator */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-700 bg-amber-100 px-2.5 py-1 rounded-md">
                Step 0{currentStepIndex + 1} / 0{totalSteps}
              </span>
              <span className="text-xs text-stone-500 font-medium">
                {currentQuestion.titleZh}
              </span>
            </div>
            <span className="text-xs text-stone-400 font-mono">
              進度: {Math.round(((currentStepIndex + 1) / totalSteps) * 100)}%
            </span>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-stone-100 h-2 rounded-full overflow-hidden mb-8">
            <div
              className="bg-amber-600 h-full transition-all duration-300 ease-out rounded-full"
              style={{ width: `${((currentStepIndex + 1) / totalSteps) * 100}%` }}
            />
          </div>

          {/* Question Title */}
          <div className="mb-8">
            <h2 className="text-xl sm:text-2xl font-bold text-stone-900 mb-2 font-serif-display">
              {currentQuestion.questionZh}
            </h2>
            <p className="text-sm text-stone-600 italic">
              {currentQuestion.questionEn}
            </p>
          </div>

          {/* Options Grid */}
          <div className="grid grid-cols-1 gap-3.5">
            {currentQuestion.options.map((opt, idx) => {
              const letters = ['A', 'B', 'C', 'D'];
              return (
                <button
                  key={opt.id}
                  onClick={() => handleSelectOption(opt.dishKey)}
                  className="group w-full p-4 sm:p-5 text-left rounded-2xl border border-stone-200 hover:border-amber-500 hover:bg-amber-50/40 hover:shadow-sm transition-all flex items-start gap-3.5"
                >
                  <span className="w-7 h-7 rounded-lg bg-stone-100 group-hover:bg-amber-600 group-hover:text-white text-stone-700 font-bold text-xs flex items-center justify-center shrink-0 transition-colors">
                    {letters[idx]}
                  </span>
                  <div className="flex-1">
                    <p className="text-sm sm:text-base font-semibold text-stone-800 group-hover:text-amber-950 transition-colors">
                      {opt.textZh}
                    </p>
                    <p className="text-xs text-stone-500 mt-1 italic group-hover:text-stone-700">
                      {opt.textEn}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Navigation Back (if not first step) */}
          {currentStepIndex > 0 && (
            <div className="mt-8 pt-4 border-t border-stone-100 flex justify-between items-center text-xs text-stone-500">
              <button
                onClick={() => setCurrentStepIndex(currentStepIndex - 1)}
                className="hover:text-stone-900 font-medium underline underline-offset-2"
              >
                ← 返回上一題修改
              </button>
              <span>點選選項即自動進入下一情境</span>
            </div>
          )}
        </div>
      ) : (
        /* Soul Food Result Card (Gamification & Certificate) */
        <div className="space-y-6">
          <div className="bg-white rounded-3xl border border-stone-200 shadow-md overflow-hidden transition-all">
            {/* Header / Hero Banner */}
            <div className={`p-6 sm:p-8 bg-gradient-to-r ${matchedDish.colorTheme} text-white relative`}>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-2 bg-black/25 backdrop-blur-sm px-3 py-1 rounded-full text-xs text-amber-200">
                  <Globe2 className="w-3.5 h-3.5" />
                  <span>{matchedDish.countryZh} ({matchedDish.country}) {matchedDish.flag}</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-white font-medium">
                  <BookmarkCheck className="w-3.5 h-3.5" />
                  <span>已自動登錄至個人美食護照</span>
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-xs tracking-wider uppercase text-amber-200/90 font-semibold">
                  Personal Soul Food Match
                </span>
                <h1 className="text-2xl sm:text-4xl font-bold font-serif-display tracking-tight text-white">
                  {matchedDish.nameZh}
                </h1>
                <p className="text-base sm:text-lg text-amber-100/90 italic font-medium">
                  {matchedDish.nameEn}
                </p>
              </div>

              <div className="mt-4 pt-4 border-t border-white/20 flex flex-wrap items-center justify-between gap-2 text-xs text-amber-100/90">
                <div className="flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                  <span>靈魂特質: <strong>{matchedDish.vibe}</strong></span>
                </div>
                <span className="italic">"{matchedDish.quote}"</span>
              </div>
            </div>

            {/* Content Body */}
            <div className="p-6 sm:p-8 space-y-8">
              {/* Core Sensory Adjectives (Key Learning Objectives) */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500">
                    本道料理核心感官形容詞 (Core Sensory Descriptors)
                  </h3>
                  <span className="text-xs text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                    點選喇叭可聆聽母語人士道地發音
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {matchedDish.keyAdjectives.map((word) => (
                    <div
                      key={word}
                      className="p-3.5 rounded-xl border border-stone-200 bg-stone-50/60 hover:bg-amber-50/50 hover:border-amber-300 transition-all flex items-center justify-between"
                    >
                      <div>
                        <span className="text-xs text-stone-500 font-mono">descriptor</span>
                        <p className="text-base font-bold text-stone-900 capitalize">
                          {word}
                        </p>
                      </div>
                      <button
                        onClick={() => handleSpeak(word)}
                        disabled={isPlayingAudio}
                        className="p-2 rounded-lg bg-white border border-stone-200 hover:bg-amber-600 hover:text-white text-stone-700 transition-colors shadow-xs"
                        title="聆聽單字發音"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Flavor Radar & Sensory Dimensions */}
              <div className="p-5 bg-stone-50 rounded-2xl border border-stone-200/80">
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-3">
                  風味雷達分析 (Flavor & Mouthfeel Dimensions)
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-center">
                  <div className="bg-white p-3 rounded-xl border border-stone-200">
                    <span className="text-xs text-stone-500">甜度 (Sweet)</span>
                    <div className="text-lg font-bold text-stone-900 mt-1">{matchedDish.sensoryProfile.sweet}/10</div>
                    <div className="w-full bg-stone-100 h-1.5 rounded-full mt-2 overflow-hidden">
                      <div className="bg-amber-500 h-full rounded-full" style={{ width: `${matchedDish.sensoryProfile.sweet * 10}%` }} />
                    </div>
                  </div>
                  <div className="bg-white p-3 rounded-xl border border-stone-200">
                    <span className="text-xs text-stone-500">鹹鮮 (Savory)</span>
                    <div className="text-lg font-bold text-stone-900 mt-1">{matchedDish.sensoryProfile.savory}/10</div>
                    <div className="w-full bg-stone-100 h-1.5 rounded-full mt-2 overflow-hidden">
                      <div className="bg-orange-500 h-full rounded-full" style={{ width: `${matchedDish.sensoryProfile.savory * 10}%` }} />
                    </div>
                  </div>
                  <div className="bg-white p-3 rounded-xl border border-stone-200">
                    <span className="text-xs text-stone-500">酸爽 (Tangy)</span>
                    <div className="text-lg font-bold text-stone-900 mt-1">{matchedDish.sensoryProfile.tangy}/10</div>
                    <div className="w-full bg-stone-100 h-1.5 rounded-full mt-2 overflow-hidden">
                      <div className="bg-yellow-500 h-full rounded-full" style={{ width: `${matchedDish.sensoryProfile.tangy * 10}%` }} />
                    </div>
                  </div>
                  <div className="bg-white p-3 rounded-xl border border-stone-200">
                    <span className="text-xs text-stone-500">辛香 (Spicy)</span>
                    <div className="text-lg font-bold text-stone-900 mt-1">{matchedDish.sensoryProfile.spicy}/10</div>
                    <div className="w-full bg-stone-100 h-1.5 rounded-full mt-2 overflow-hidden">
                      <div className="bg-red-500 h-full rounded-full" style={{ width: `${matchedDish.sensoryProfile.spicy * 10}%` }} />
                    </div>
                  </div>
                  <div className="bg-white p-3 rounded-xl border border-stone-200 col-span-2 sm:col-span-1">
                    <span className="text-xs text-stone-500">濃醇 (Richness)</span>
                    <div className="text-lg font-bold text-stone-900 mt-1">{matchedDish.sensoryProfile.rich}/10</div>
                    <div className="w-full bg-stone-100 h-1.5 rounded-full mt-2 overflow-hidden">
                      <div className="bg-amber-700 h-full rounded-full" style={{ width: `${matchedDish.sensoryProfile.rich * 10}%` }} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Cultural & Gastronomic Story */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">
                  美食文化深度解析 (Cultural Background)
                </h4>
                <p className="text-sm text-stone-700 leading-relaxed">
                  {matchedDish.descriptionZh}
                </p>
                <p className="text-xs text-stone-500 italic mt-2 leading-relaxed">
                  {matchedDish.descriptionEn}
                </p>
              </div>



              {/* Action Buttons to continue TBLT Workflow */}
              <div className="pt-4 border-t border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-3">
                <button
                  onClick={handleRestart}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-stone-300 text-stone-700 hover:bg-stone-50 text-xs font-semibold w-full sm:w-auto justify-center"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>重新測驗其他風格</span>
                </button>

                <div className="flex flex-col sm:flex-row items-center gap-2 w-full sm:w-auto">
                  <button
                    onClick={() => onNavigateToVocab(matchedDish.keyAdjectives[0])}
                    className="flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold shadow-xs transition-colors w-full sm:w-auto"
                  >
                    <span>進入任務二：精熟雙語單字卡</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => onNavigateToQuiz(matchedDish.keyAdjectives)}
                    className="flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-amber-300 text-xs font-semibold shadow-xs transition-colors w-full sm:w-auto"
                  >
                    <span>直接挑戰任務三：即時評量</span>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
