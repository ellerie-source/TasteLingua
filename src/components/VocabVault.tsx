import React, { useState } from 'react';
import { VOCABULARY_LIST } from '../data/foodData';
import { VocabWord } from '../types';
import { playSoundEffect, speakEnglish } from '../utils/audio';
import { Volume2, Search, BookOpen, Check, X, ArrowRight } from 'lucide-react';

interface VocabVaultProps {
  initialHighlightWord?: string;
  onNavigateToQuiz: (words: string[]) => void;
  speechRate: number;
}

export const VocabVault: React.FC<VocabVaultProps> = ({
  initialHighlightWord,
  onNavigateToQuiz,
  speechRate
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>(initialHighlightWord || '');
  const [selectedWord, setSelectedWord] = useState<VocabWord>(() => {
    if (initialHighlightWord) {
      const found = VOCABULARY_LIST.find(
        (v) => v.word.toLowerCase() === initialHighlightWord.toLowerCase()
      );
      if (found) return found;
    }
    return VOCABULARY_LIST[0];
  });
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  const categories: Array<{ id: string; label: string; enLabel: string }> = [
    { id: 'all', label: '全部單字 (All 8 Words)', enLabel: 'All 8 Words' },
    { id: 'taste', label: '五大基本味覺 (Tastes)', enLabel: 'Sweet, Sour, Salty, Bitter, Spicy' },
    { id: 'texture', label: '口感質地 (Textures)', enLabel: 'Crispy, Juicy, Oily' }
  ];

  const filteredWords = VOCABULARY_LIST.filter((w) => {
    const matchesCat = activeCategory === 'all' || w.category === activeCategory;
    const q = searchQuery.toLowerCase().trim();
    const matchesQuery =
      q === '' ||
      w.word.toLowerCase().includes(q) ||
      w.meaningZh.includes(q) ||
      w.sampleDish.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  const handleSpeak = async (text: string) => {
    setIsPlayingAudio(true);
    await speakEnglish(text, speechRate);
    setIsPlayingAudio(false);
  };

  const handleSelectWord = (word: VocabWord) => {
    playSoundEffect('click');
    setSelectedWord(word);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Clean Top Banner */}
      <div className="mb-6 p-4 bg-stone-900 text-amber-200 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2.5">
          <span className="p-1.5 bg-amber-500/20 rounded-lg text-amber-400">
            <BookOpen className="w-4 h-4" />
          </span>
          <div>
            <strong className="text-white text-sm">任務二：雙語情境單字小卡 (Core Food Vocabulary)</strong>
            <p className="text-stone-300 mt-0.5">
              掌握高職必背 8 大味覺與口感形容詞，搭配簡短實用例句與母語發音。
            </p>
          </div>
        </div>
        <button
          onClick={() => onNavigateToQuiz(filteredWords.map((w) => w.word))}
          className="self-end sm:self-center flex items-center gap-1.5 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold px-3.5 py-1.5 rounded-lg transition-colors shadow-xs"
        >
          <span>開始即時評量</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mb-6">
        {/* Category Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar p-1 bg-stone-100 rounded-xl border border-stone-200">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => {
                playSoundEffect('click');
                setActiveCategory(c.id);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                activeCategory === c.id
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="搜尋單字或中文..."
            className="w-full pl-9 pr-4 py-2 bg-white border border-stone-200 rounded-xl text-xs focus:outline-hidden focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 text-xs"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* 2-Column Responsive Layout: Word List (Left) + Focused Detail Card (Right) */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* Word Cards Sidebar (Left) */}
        <div className="md:col-span-5 space-y-2 max-h-[600px] overflow-y-auto pr-1">
          {filteredWords.length === 0 ? (
            <div className="p-8 text-center bg-white rounded-2xl border border-stone-200 text-stone-500 text-xs">
              查無符合條件之單字，請嘗試清除關鍵字。
            </div>
          ) : (
            filteredWords.map((item) => {
              const isSelected = selectedWord.id === item.id;
              return (
                <div
                  key={item.id}
                  onClick={() => handleSelectWord(item)}
                  className={`p-3.5 rounded-2xl border cursor-pointer transition-all flex items-center justify-between gap-3 ${
                    isSelected
                      ? 'bg-amber-50/80 border-amber-500 shadow-xs ring-1 ring-amber-500/20'
                      : 'bg-white border-stone-200 hover:border-stone-300 hover:bg-stone-50/60'
                  }`}
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-base font-bold text-stone-900 capitalize tracking-tight">
                        {item.word}
                      </span>
                      <span className="text-xs text-stone-400 font-mono">
                        {item.ipa}
                      </span>
                      <span className="text-[10px] px-1.5 py-0.2 rounded bg-stone-100 text-stone-600 font-mono">
                        {item.pos}
                      </span>
                    </div>
                    <p className="text-xs text-stone-600 truncate mt-1">
                      {item.meaningZh}
                    </p>
                    <p className="text-[11px] text-amber-800 font-medium truncate mt-0.5">
                      {item.sampleDish}
                    </p>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSpeak(item.word);
                    }}
                    className="p-2 rounded-xl bg-stone-100 hover:bg-amber-600 hover:text-white text-stone-600 transition-colors shrink-0 shadow-xs"
                    title="發音"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
              );
            })
          )}
        </div>

        {/* Focused Clean Word Detail Card (Right) */}
        <div className="md:col-span-7 bg-white rounded-3xl border border-stone-200 shadow-sm p-6 sm:p-8 space-y-5 sticky top-28">
          {/* Card Header: Word, Pronunciation, Meaning */}
          <div className="border-b border-stone-100 pb-5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-200">
                {selectedWord.categoryLabelZh}
              </span>
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="px-2 py-0.5 rounded-md bg-amber-50 text-amber-900 font-medium border border-amber-200">
                  🌍 國家：{selectedWord.cuisineOrigin}
                </span>
                <span className="text-stone-600 font-medium">
                  代表料理：{selectedWord.sampleDish}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 font-serif-display capitalize">
                  {selectedWord.word}
                </h2>
                <div className="flex items-center gap-2.5 text-stone-600 text-sm mt-1">
                  <span className="font-mono text-stone-500">{selectedWord.ipa}</span>
                  <span className="text-xs text-stone-400 font-mono">({selectedWord.pos})</span>
                  <span className="font-semibold text-amber-900">{selectedWord.meaningZh}</span>
                </div>
              </div>

              <button
                onClick={() => handleSpeak(selectedWord.audioSampleText)}
                disabled={isPlayingAudio}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-50 hover:bg-amber-600 hover:text-white text-amber-800 border border-amber-200 transition-all font-semibold text-xs shrink-0 shadow-xs"
                title="聆聽發音與例句"
              >
                <Volume2 className="w-4 h-4" />
                <span>發音朗讀</span>
              </button>
            </div>

            <p className="text-xs sm:text-sm text-stone-600 mt-3 italic">
              {selectedWord.definitionEn}
            </p>
          </div>

          {/* Clean Example Sentence Card (生活化情境例句) */}
          <div className="p-5 bg-stone-50 rounded-2xl border border-stone-200/80 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-900 flex items-center gap-1.5">
                <span>📝 生活化造句 (Simple Example Sentence)</span>
              </span>
              <button
                onClick={() => handleSpeak(selectedWord.exampleSentenceEn)}
                disabled={isPlayingAudio}
                className="flex items-center gap-1 text-xs text-amber-800 hover:text-amber-950 font-semibold"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>朗讀例句</span>
              </button>
            </div>
            <p className="text-base font-semibold text-stone-900 font-serif-display">
              "{selectedWord.exampleSentenceEn}"
            </p>
            <p className="text-xs text-stone-600">
              中文譯文：{selectedWord.exampleSentenceZh}
            </p>
          </div>

          {/* Clear Don't say vs Say instead Comparison (對比用法) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3.5 rounded-2xl bg-rose-50/60 border border-rose-200/80">
              <div className="flex items-center gap-1.5 text-xs font-bold text-rose-800 mb-1">
                <X className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                <span>常見模糊說法 (Don't Say)</span>
              </div>
              <p className="text-xs sm:text-sm text-rose-950 font-medium line-through decoration-rose-400">
                "{selectedWord.dontSay}"
              </p>
              {selectedWord.dontSayZh && (
                <p className="text-[11px] text-rose-700/90 mt-1">
                  {selectedWord.dontSayZh}
                </p>
              )}
            </div>

            <div className="p-3.5 rounded-2xl bg-emerald-50/60 border border-emerald-200/80">
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800">
                  <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>道地說法 (Say Instead)</span>
                </div>
                <button
                  onClick={() => handleSpeak(selectedWord.sayInstead)}
                  className="text-emerald-700 hover:text-emerald-900 p-0.5"
                  title="朗讀道地說法"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="text-xs sm:text-sm font-bold text-emerald-950">
                "{selectedWord.sayInstead}"
              </p>
              {selectedWord.sayInsteadZh && (
                <p className="text-[11px] text-emerald-700/90 mt-1 font-medium">
                  {selectedWord.sayInsteadZh}
                </p>
              )}
            </div>
          </div>

          {/* Quick Action Button */}
          <div className="pt-2 flex justify-end">
            <button
              onClick={() => onNavigateToQuiz([selectedWord.word])}
              className="flex items-center gap-1.5 px-4 py-2 bg-stone-900 hover:bg-stone-800 text-amber-300 font-semibold text-xs rounded-xl shadow-xs transition-colors"
            >
              <span>挑戰【{selectedWord.word}】即時評量題目</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
