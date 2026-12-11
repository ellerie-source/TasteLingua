import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { SoulFoodDish } from '../types';
import { playSoundEffect, speakEnglish } from '../utils/audio';
import { DishVisual } from './DishVisual';
import { X, Volume2, ArrowRight } from 'lucide-react';

interface PersonalFoodCardModalProps {
  dish: SoulFoodDish | null;
  onClose: () => void;
  onNavigateToVocab?: (word?: string) => void;
  onNavigateToQuiz?: (keywords?: string[]) => void;
  speechRate?: number;
}

export const PersonalFoodCardModal: React.FC<PersonalFoodCardModalProps> = ({
  dish,
  onClose,
  onNavigateToVocab,
  onNavigateToQuiz,
  speechRate = 0.9,
}) => {
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  useEffect(() => {
    if (dish) {
      playSoundEffect('celebrate');
      try {
        confetti({
          particleCount: 90,
          spread: 80,
          origin: { y: 0.5 },
          colors: ['#f59e0b', '#ef4444', '#10b981', '#3b82f6']
        });
      } catch {
        // ignore
      }
    }
  }, [dish]);

  if (!dish) return null;

  const handleSpeak = async (text: string) => {
    setIsPlayingAudio(true);
    await speakEnglish(text, speechRate);
    setIsPlayingAudio(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="fixed inset-0" onClick={onClose} />

      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden z-10 max-h-[92vh] flex flex-col">
        {/* Top Modal Header */}
        <div className="bg-stone-900 text-white px-5 py-3.5 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-amber-300">個人專屬美食卡</span>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-stone-800 text-stone-400 hover:text-white transition-colors"
            aria-label="關閉"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto p-5 sm:p-6 space-y-5">
          {/* Dish Photo Hero */}
          <div className="relative rounded-xl overflow-hidden bg-stone-900 aspect-[4/3]">
            <DishVisual dish={dish} />

            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent flex flex-col justify-between p-4 text-white">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-amber-300">
                  {dish.flag} {dish.countryZh} · {dish.country}
                </span>
                <span className="font-semibold text-white">★ 已點亮</span>
              </div>

              <div className="flex items-end justify-between gap-2">
                <div>
                  <h3 className="text-2xl font-bold font-serif-display text-white">
                    {dish.nameZh}
                  </h3>
                  <p className="text-sm text-amber-200 italic">{dish.nameEn}</p>
                </div>
                <button
                  onClick={() => handleSpeak(`${dish.nameEn}. ${dish.descriptionEn}`)}
                  disabled={isPlayingAudio}
                  className="p-2.5 rounded-lg bg-white/20 hover:bg-white/30 text-white transition-colors shrink-0"
                  title="朗讀介紹"
                >
                  <Volume2 className="w-4 h-4 text-amber-300" />
                </button>
              </div>
            </div>
          </div>

          {/* Key Words */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-stone-500 block">核心單字（點擊發音）</span>
            <div className="flex flex-wrap gap-2">
              {dish.keyAdjectives.map((adj) => (
                <button
                  key={adj}
                  onClick={() => handleSpeak(adj)}
                  className="px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-amber-600 hover:text-white text-stone-900 font-semibold text-xs flex items-center gap-1.5 transition-colors"
                >
                  <Volume2 className="w-3 h-3" />
                  <span className="capitalize">{adj}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Description & Hospitality Line */}
          <p className="text-sm text-stone-700 leading-relaxed">{dish.descriptionZh}</p>

          <div className="p-4 bg-stone-900 text-stone-100 rounded-xl space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-amber-400">餐廳說菜例句</span>
              <button
                onClick={() => handleSpeak(dish.hospitalityIntroEn)}
                className="text-stone-400 hover:text-amber-300"
                title="朗讀"
              >
                <Volume2 className="w-3.5 h-3.5" />
              </button>
            </div>
            <p className="text-xs text-stone-200 italic leading-relaxed">
              "{dish.hospitalityIntroEn}"
            </p>
            <p className="text-xs text-stone-400">{dish.hospitalityIntroZh}</p>
          </div>

          {/* 5-Axis Readout */}
          <div className="grid grid-cols-5 gap-2 text-center pt-2 border-t border-stone-100 tabular-nums text-xs">
            <div>
              <span className="text-stone-400 block">甜</span>
              <span className="font-bold text-stone-900">{dish.sensoryProfile.sweet}</span>
            </div>
            <div>
              <span className="text-stone-400 block">鹹</span>
              <span className="font-bold text-amber-700">{dish.sensoryProfile.savory}</span>
            </div>
            <div>
              <span className="text-stone-400 block">酸</span>
              <span className="font-bold text-stone-900">{dish.sensoryProfile.tangy}</span>
            </div>
            <div>
              <span className="text-stone-400 block">辣</span>
              <span className="font-bold text-rose-600">{dish.sensoryProfile.spicy}</span>
            </div>
            <div>
              <span className="text-stone-400 block">濃</span>
              <span className="font-bold text-stone-900">{dish.sensoryProfile.rich}</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-stone-50 px-5 py-3.5 border-t border-stone-200 flex flex-wrap items-center justify-end gap-2 shrink-0">
          {onNavigateToVocab && (
            <button
              onClick={() => {
                onClose();
                onNavigateToVocab(dish.keyAdjectives[0]);
              }}
              className="px-3.5 py-2 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold flex items-center gap-1"
            >
              <span>學習 3 個對應單字</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          )}
          {onNavigateToQuiz && (
            <button
              onClick={() => {
                onClose();
                onNavigateToQuiz(dish.keyAdjectives);
              }}
              className="px-3.5 py-2 rounded-lg border border-stone-300 text-stone-700 hover:bg-stone-100 text-xs font-semibold flex items-center gap-1"
            >
              <span>前往評量</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          )}
          <button
            onClick={onClose}
            className="px-4 py-2 bg-stone-900 hover:bg-stone-800 text-amber-300 rounded-lg text-xs font-semibold"
          >
            完成
          </button>
        </div>
      </div>
    </div>
  );
};
