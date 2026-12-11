import React, { useState } from 'react';
import { SOUL_FOODS } from '../data/foodData';
import { SoulFoodDish, AICritiqueResult } from '../types';
import { playSoundEffect, speakEnglish } from '../utils/audio';
import { DishVisual } from './DishVisual';
import { Volume2, CheckCircle, AlertCircle, ArrowRight, Check, Award, Home, Sparkles } from 'lucide-react';

interface AICritiqueStudioProps {
  speechRate: number;
  assignedDish?: SoulFoodDish | null;
  isPassportUnlocked?: boolean;
  onSentenceMastered?: (sentence: string) => void;
  onNavigateToQuest?: () => void;
  onNavigateToPassport?: () => void;
}

const LESSON_VOCAB = ['crispy', 'juicy', 'oily', 'sweet', 'sour', 'salty', 'bitter', 'spicy'];

export const AICritiqueStudio: React.FC<AICritiqueStudioProps> = ({
  speechRate,
  assignedDish,
  isPassportUnlocked = false,
  onSentenceMastered,
  onNavigateToQuest,
  onNavigateToPassport,
}) => {
  const currentDish = assignedDish || SOUL_FOODS[0];

  const [inputSentence, setInputSentence] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<AICritiqueResult | null>(null);

  const detectedLiveWords = LESSON_VOCAB.filter((w) =>
    new RegExp(`\\b${w}\\b`, 'i').test(inputSentence)
  );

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
          dishName: `${currentDish.nameZh} (${currentDish.nameEn})`,
          studentSentence: inputSentence.trim(),
          targetWords: LESSON_VOCAB
        })
      });

      const data: AICritiqueResult = await res.json();
      setResult(data);

      if (data.passed !== false) {
        playSoundEffect('correct');
        if (onSentenceMastered) {
          onSentenceMastered(inputSentence.trim());
        }
      } else {
        playSoundEffect('wrong');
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

  const gradeMeta: Record<string, { label: string; style: string }> = {
    A: { label: 'A · 優秀', style: 'bg-emerald-600 text-white' },
    B: { label: 'B · 良好', style: 'bg-amber-500 text-stone-950' },
    C: { label: 'C · 基礎', style: 'bg-orange-500 text-white' },
    D: { label: 'D · 待加強', style: 'bg-rose-600 text-white' },
  };

  const hasPassed = result ? result.passed !== false : false;
  const spellingFixes = result?.spellingCorrections || [];
  const suggestionText = result?.writingSuggestionZh;
  const betterExample = result?.betterSentenceEn || result?.improvedSentence;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-stone-200/80">
        <h1 className="text-xl sm:text-2xl font-bold font-serif-display text-stone-900">
          AI 料理評論家
        </h1>
        {!assignedDish && onNavigateToQuest && (
          <button
            type="button"
            onClick={onNavigateToQuest}
            className="text-xs font-semibold text-amber-700 hover:text-amber-900 flex items-center gap-1"
          >
            <span>先去探索靈魂美食</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* 2-Column Workbench */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Assigned Soul Food Card + Live Word Check (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-stone-200/90 overflow-hidden">
          <div className="relative h-56 bg-stone-900">
            <DishVisual dish={currentDish} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent p-5 flex flex-col justify-between text-white">
              <span className="text-xs font-medium text-amber-300">
                {currentDish.flag} {currentDish.countryZh}
              </span>
              <div className="flex items-end justify-between gap-2">
                <div>
                  <h2 className="text-2xl font-bold font-serif-display">{currentDish.nameZh}</h2>
                  <p className="text-xs text-amber-200 italic">{currentDish.nameEn}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleSpeak(currentDish.nameEn)}
                  className="p-2 rounded-lg bg-white/15 hover:bg-white/25 text-white transition-colors shrink-0"
                  title="料理發音"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="p-5 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-stone-900">本課必用單字（至少擇一）</span>
              <span className="text-stone-500 tabular-nums">{detectedLiveWords.length} / 1+</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2">
              {LESSON_VOCAB.map((word) => {
                const isUsed = detectedLiveWords.includes(word);
                return (
                  <div
                    key={word}
                    className={`px-3 py-1.5 rounded-lg border text-xs font-mono flex items-center justify-between transition-colors ${
                      isUsed
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-900 font-bold'
                        : 'bg-stone-50 border-stone-200 text-stone-600'
                    }`}
                  >
                    <span>{word}</span>
                    {isUsed && <Check className="w-3.5 h-3.5 text-emerald-600" />}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Blank Writing Studio + Evaluation Result (7 cols) */}
        <div className="lg:col-span-7 space-y-5">
          <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-stone-200/90 p-6 space-y-4">
            <label className="block text-sm font-bold text-stone-900">
              為「{currentDish.nameZh}」寫下英文食評
            </label>

            <textarea
              rows={4}
              value={inputSentence}
              onChange={(e) => setInputSentence(e.target.value)}
              className="w-full p-4 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-hidden focus:ring-2 focus:ring-amber-500/25 focus:border-amber-500 leading-relaxed"
            />

            <div className="flex items-center justify-between pt-1">
              <span className="text-xs text-stone-400 tabular-nums">
                {inputSentence.trim() ? inputSentence.trim().split(/\s+/).length : 0} 字
              </span>

              <div className="flex items-center gap-2">
                {inputSentence && (
                  <button
                    type="button"
                    onClick={() => setInputSentence('')}
                    className="px-3 py-2 text-xs text-stone-500 hover:text-stone-800"
                  >
                    清空
                  </button>
                )}
                <button
                  type="submit"
                  disabled={isSubmitting || !inputSentence.trim()}
                  className="px-5 py-2 rounded-lg bg-stone-900 hover:bg-stone-800 disabled:opacity-40 text-amber-300 font-semibold text-xs transition-colors"
                >
                  {isSubmitting ? '評分中...' : '送出品評'}
                </button>
              </div>
            </div>
          </form>

          {result && (
            <div className="bg-white rounded-2xl border border-stone-200/90 p-6 space-y-5 animate-fadeIn">
              {/* Passed / Revision Header + A~D Grade */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-stone-100">
                <div className="space-y-1">
                  {hasPassed ? (
                    <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                      <CheckCircle className="w-4 h-4" />
                      <span>評核通過 · 已使用 {result.detectedSensoryWords?.join(', ') || '本課單字'}</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1.5 text-xs font-bold text-rose-700">
                      <AlertCircle className="w-4 h-4" />
                      <span>尚未過關 · 需正確拼出至少 1 個本課單字</span>
                    </div>
                  )}
                  <h3 className="text-lg font-bold text-stone-900">
                    {result.chefPraise}
                  </h3>
                  <p className="text-xs font-medium text-stone-700">
                    CEFR 預估：<span className="font-bold text-amber-800">{result.cefrLevel}</span>
                    {result.cefrReasonZh ? (
                      <span className="block text-stone-500 font-normal mt-0.5 leading-relaxed">
                        {result.cefrReasonZh}
                      </span>
                    ) : null}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold font-serif-display text-2xl ${
                      (gradeMeta[result.grade] || gradeMeta.B).style
                    }`}
                  >
                    {result.grade}
                  </div>
                  <span className="text-sm font-bold text-stone-800">
                    {(gradeMeta[result.grade] || gradeMeta.B).label}
                  </span>
                </div>
              </div>

              {/* 為什麼給這個等級 */}
              <div className="space-y-1">
                <span className="text-xs font-bold text-amber-800">🎯 為什麼給這個等級</span>
                <p className="text-sm text-stone-800 leading-relaxed">
                  {result.gradeReasonZh}
                </p>
              </div>

              {/* 為甚麼錯 + 拼錯字修正對照 */}
              <div className="space-y-2.5 pt-4 border-t border-stone-100">
                <span className="text-xs font-bold text-stone-700">🔍 為甚麼錯（拼字與文法診斷）</span>
                <p className="text-sm text-stone-700 leading-relaxed">
                  {result.errorAnalysisZh}
                </p>

                {spellingFixes.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {spellingFixes.map((fix, idx) => (
                      <div
                        key={`${fix.wrong}-${idx}`}
                        className="px-3 py-1.5 rounded-lg bg-rose-50 border border-rose-200 text-xs flex items-center gap-1.5 font-mono"
                      >
                        <span className="line-through text-rose-700">{fix.wrong}</span>
                        <span className="text-stone-400">→</span>
                        <span className="font-bold text-emerald-700">{fix.correct}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* 正確拼字與文法版本 */}
              <div className="p-4 bg-stone-50 rounded-xl border border-stone-200/80 flex items-center justify-between gap-3">
                <div>
                  <span className="text-xs font-bold text-stone-600 block mb-1">
                    ✏️ 正確版本（拼字與文法校正）
                  </span>
                  <p className="font-mono text-sm text-stone-900 font-semibold">
                    "{result.grammarCorrection}"
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleSpeak(result.grammarCorrection)}
                  className="p-2 rounded-lg bg-white border border-stone-200 hover:bg-amber-600 hover:text-white text-stone-700 transition-colors shrink-0"
                  title="朗讀正確版本"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>

              {/* 建議怎麼寫會更好 */}
              {(suggestionText || betterExample) && (
                <div className="p-4 bg-amber-50/70 rounded-xl border border-amber-200/80 space-y-2.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900">
                    <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                    <span>💡 建議怎麼寫會更好</span>
                  </div>
                  {suggestionText && (
                    <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                      {suggestionText}
                    </p>
                  )}
                  {betterExample && (
                    <div className="pt-2 border-t border-amber-200/60 flex items-center justify-between gap-3">
                      <div>
                        <span className="text-[11px] font-semibold text-amber-800 block">
                          參考寫法：
                        </span>
                        <p className="text-sm font-semibold text-stone-900 font-serif-display">
                          "{betterExample}"
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleSpeak(betterExample)}
                        className="p-2 rounded-lg bg-white border border-amber-200 hover:bg-amber-600 hover:text-white text-amber-800 transition-colors shrink-0"
                        title="朗讀建議例句"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Completion Navigation to Passport or Home */}
              {hasPassed && (onNavigateToPassport || onNavigateToQuest) && (
                <div className="pt-4 border-t border-stone-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <span className="text-xs font-semibold text-stone-700">
                    {isPassportUnlocked
                      ? '🎉 全部 4 項關卡已完成！可前往護照查看學習紀錄或回主頁'
                      : '已完成本關料理評論！前往護照確認還有哪些關卡未完成'}
                  </span>
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {onNavigateToQuest && (
                      <button
                        type="button"
                        onClick={onNavigateToQuest}
                        className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-stone-300 text-stone-700 hover:bg-stone-50 text-xs font-semibold transition-colors whitespace-nowrap"
                      >
                        <Home className="w-3.5 h-3.5" />
                        <span>回到主頁</span>
                      </button>
                    )}
                    {onNavigateToPassport && (
                      <button
                        type="button"
                        onClick={onNavigateToPassport}
                        className="flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-stone-900 hover:bg-stone-800 text-amber-300 text-xs font-semibold transition-colors whitespace-nowrap"
                      >
                        <Award className="w-3.5 h-3.5" />
                        <span>前往世界美食護照</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
