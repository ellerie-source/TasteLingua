import React, { useState } from 'react';
import { SOUL_FOODS, VOCABULARY_LIST } from '../data/foodData';
import { AICritiqueResult } from '../types';
import { playSoundEffect, speakEnglish } from '../utils/audio';
import { Sparkles, Volume2, CheckCircle, Wand2 } from 'lucide-react';

interface AICritiqueStudioProps {
  speechRate: number;
  onSentenceMastered?: (sentence: string) => void;
}

export const AICritiqueStudio: React.FC<AICritiqueStudioProps> = ({ speechRate, onSentenceMastered }) => {
  const [selectedDish, setSelectedDish] = useState(SOUL_FOODS[0].nameEn);
  const [inputSentence, setInputSentence] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<AICritiqueResult | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputSentence.trim() || isSubmitting) return;

    setIsSubmitting(true);
    playSoundEffect('click');

    try {
      const res = await fetch('/api/ai/critique-evaluate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          dishName: selectedDish,
          studentSentence: inputSentence.trim(),
          targetWords: VOCABULARY_LIST.map((v) => v.word)
        })
      });

      const data = await res.json();
      setResult(data);
      playSoundEffect('correct');
      if (onSentenceMastered) {
        onSentenceMastered(inputSentence.trim());
      }
    } catch (err) {
      console.error('Critique evaluation error:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSpeak = (text: string) => {
    speakEnglish(text, speechRate);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Banner */}
      <div className="mb-6 p-4 bg-amber-500/10 border border-amber-500/20 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-amber-950">
        <div className="flex items-center gap-2.5">
          <span className="p-1.5 bg-amber-500/20 rounded-lg text-amber-800">
            <Sparkles className="w-4 h-4" />
          </span>
          <div>
            <strong className="text-amber-950 font-semibold text-sm">
              AI 料理評論家工坊 (Food Critic AI Studio)
            </strong>
            <p className="text-amber-900/80 mt-0.5">
              親自撰寫 1~2 句道地英語食評，由生成式 AI 即時分析 CEFR 等級、感官修辭豐富度並給予米其林級潤飾建議！
            </p>
          </div>
        </div>
      </div>

      {/* Main Card */}
      <div className="bg-white rounded-3xl border border-stone-200 shadow-sm p-6 sm:p-8 space-y-6">
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Dish Selector */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-stone-500 block mb-2">
              選擇或輸入你要品評的代表料理 (Reviewed Dish)
            </label>
            <div className="flex flex-wrap gap-2">
              {SOUL_FOODS.map((dish) => (
                <button
                  type="button"
                  key={dish.id}
                  onClick={() => {
                    playSoundEffect('click');
                    setSelectedDish(dish.nameEn);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                    selectedDish === dish.nameEn
                      ? 'bg-stone-900 text-amber-300 border-stone-900 shadow-xs'
                      : 'bg-stone-50 text-stone-700 border-stone-200 hover:border-stone-300'
                  }`}
                >
                  {dish.flag} {dish.nameZh} ({dish.nameEn})
                </button>
              ))}
            </div>
          </div>

          {/* Student English Input */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-stone-500">
                你的英文美食品評句子 (Your English Food Critique)
              </label>
              <span className="text-xs text-stone-400">
                建議嘗試包含: oily, crispy, juicy, sweet, sour, salty, bitter, spicy
              </span>
            </div>
            <textarea
              rows={3}
              value={inputSentence}
              onChange={(e) => setInputSentence(e.target.value)}
              placeholder="例: The fried chicken is very crispy and juicy..."
              className="w-full p-4 bg-stone-50 border border-stone-200 rounded-2xl text-sm focus:outline-hidden focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 leading-relaxed"
            />
          </div>

          {/* Submit CTA */}
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isSubmitting || !inputSentence.trim()}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-600 hover:bg-amber-700 disabled:opacity-50 text-white font-bold text-xs shadow-xs transition-colors"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent animate-spin rounded-full" />
                  <span>AI 正在以餐飲專業標準批改中...</span>
                </>
              ) : (
                <>
                  <Wand2 className="w-4 h-4" />
                  <span>送交 AI 即時診斷與批改</span>
                </>
              )}
            </button>
          </div>
        </form>

        {/* AI Evaluation Result Card */}
        {result && (
          <div className="mt-8 pt-6 border-t border-stone-200 space-y-5 animate-fadeIn">
            {/* Score & Praise Header */}
            <div className="p-5 bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-amber-800">
                  AI 形成性診斷回饋
                </span>
                <h4 className="text-xl font-bold font-serif-display text-stone-900 mt-0.5">
                  {result.chefPraise}
                </h4>
                <p className="text-xs text-stone-600 mt-1">
                  預估英語能力等級：<strong className="text-amber-900 font-mono">{result.cefrLevel}</strong>
                </p>
              </div>

              <div className="flex items-center gap-2 self-start sm:self-center">
                <span className="text-4xl font-black font-mono text-amber-700">
                  {result.score}
                </span>
                <span className="text-xs text-stone-400 font-bold self-end mb-1">/ 100 分</span>
              </div>
            </div>

            {/* Detected Sensory Adjectives */}
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-stone-500 block mb-2">
                成功識別的高階感官形容詞 (Detected Sensory Descriptors):
              </span>
              <div className="flex flex-wrap gap-2">
                {result.detectedSensoryWords && result.detectedSensoryWords.length > 0 ? (
                  result.detectedSensoryWords.map((word) => (
                    <span
                      key={word}
                      className="px-3 py-1 rounded-lg bg-emerald-100 text-emerald-900 text-xs font-bold border border-emerald-300 flex items-center gap-1.5"
                    >
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-700" />
                      <span>{word}</span>
                    </span>
                  ))
                ) : (
                  <span className="text-xs text-stone-500 italic">
                    尚未偵測到核心感官形容詞，可嘗試加入如 crispy, juicy, sweet, salty 等單字！
                  </span>
                )}
              </div>
            </div>

            {/* Diagnostic Feedback in Traditional Chinese */}
            <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 text-xs sm:text-sm text-stone-700 leading-relaxed">
              <strong className="text-stone-900 block mb-1 font-semibold">
                📝 學習歷程建議 (Formative Teacher Feedback):
              </strong>
              {result.feedbackZh}
            </div>

            {/* Grammar Correction */}
            <div className="p-4 bg-amber-50/50 rounded-2xl border border-amber-200 text-xs">
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-amber-950 uppercase tracking-wider">
                  文法與標點校正 (Grammar Polish)
                </span>
                <button
                  onClick={() => handleSpeak(result.grammarCorrection)}
                  className="flex items-center gap-1 text-amber-800 hover:text-amber-950 font-semibold"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>朗讀校正句</span>
                </button>
              </div>
              <p className="font-mono text-stone-800 text-sm">
                "{result.grammarCorrection}"
              </p>
            </div>

            {/* 5-Star Michelin Upgrade Suggestion */}
            <div className="p-5 bg-stone-900 text-white rounded-2xl border border-stone-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>五星主廚推薦進階潤飾 (5-Star Michelin Review Polish)</span>
                </span>
                <button
                  onClick={() => handleSpeak(result.improvedSentence)}
                  className="flex items-center gap-1 text-xs text-amber-300 hover:text-white font-semibold"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>朗讀主廚範例</span>
                </button>
              </div>
              <p className="text-sm font-serif-display text-amber-100 italic leading-relaxed">
                "{result.improvedSentence}"
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
