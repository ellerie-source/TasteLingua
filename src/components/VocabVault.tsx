import React, { useState, useEffect, useMemo } from 'react';
import { VOCABULARY_LIST } from '../data/foodData';
import { VocabWord, SoulFoodDish } from '../types';
import { playSoundEffect, speakEnglish } from '../utils/audio';
import { DishVisual } from './DishVisual';
import { FlavorRadarSVG } from './FlavorRadarSVG';
import {
  Volume2,
  Search,
  Check,
  X,
  ArrowRight,
  Sparkles,
  Compass
} from 'lucide-react';

interface VocabVaultProps {
  initialHighlightWord?: string;
  assignedDish?: SoulFoodDish | null;
  onNavigateToQuiz: (words: string[]) => void;
  onNavigateToQuest?: () => void;
  onVocabCompleted?: () => void;
  speechRate: number;
}

const NEUTRAL_COLLOCATIONS: Record<string, string[]> = {
  crispy: ['very crispy', 'nice and crispy', 'not crispy'],
  juicy: ['very juicy', 'fresh and juicy', 'not juicy'],
  oily: ['too oily', 'a little oily', 'not oily'],
  sweet: ['very sweet', 'fresh and sweet', 'not sweet'],
  sour: ['very sour', 'a little sour', 'not sour'],
  salty: ['a little salty', 'too salty', 'not salty'],
  bitter: ['a little bitter', 'very bitter', 'not bitter'],
  spicy: ['hot and spicy', 'very spicy', 'not spicy'],
};

const NEUTRAL_RECOMMENDATIONS: Record<string, { en: string; zh: string }> = {
  crispy: { en: 'It is crispy.', zh: '它很酥脆。' },
  juicy: { en: 'It is juicy.', zh: '它很多汁。' },
  oily: { en: 'It is not oily.', zh: '它不油膩。' },
  sweet: { en: 'It is sweet.', zh: '它很甜。' },
  sour: { en: 'It is sour.', zh: '它很酸。' },
  salty: { en: 'It is salty.', zh: '它很鹹香。' },
  bitter: { en: 'It is bitter.', zh: '它微苦。' },
  spicy: { en: 'It is spicy.', zh: '它很辣。' },
};

function buildDishSentence(
  wordId: string,
  dish: SoulFoodDish
): { en: string; zh: string; isDishFeature: boolean } {
  const isDishFeature = dish.keyAdjectives.includes(wordId);
  const enName = dish.nameEn;
  const zhName = dish.nameZh;

  switch (wordId) {
    case 'crispy':
      return isDishFeature
        ? { en: `The ${enName} is crispy.`, zh: `這份${zhName}很酥脆（crispy）。`, isDishFeature: true }
        : { en: `The ${enName} is not crispy.`, zh: `這份${zhName}不酥脆（not crispy）。`, isDishFeature: false };
    case 'juicy':
      return isDishFeature
        ? { en: `The ${enName} is juicy.`, zh: `這份${zhName}很多汁（juicy）。`, isDishFeature: true }
        : { en: `The ${enName} is not juicy.`, zh: `這份${zhName}不多汁（not juicy）。`, isDishFeature: false };
    case 'oily':
      return isDishFeature
        ? { en: `The ${enName} is a little oily.`, zh: `這份${zhName}有一點油香（oily）。`, isDishFeature: true }
        : { en: `The ${enName} is not oily.`, zh: `這份${zhName}不油膩（not oily）。`, isDishFeature: false };
    case 'sweet':
      return isDishFeature
        ? { en: `The ${enName} is sweet.`, zh: `這份${zhName}很香甜（sweet）。`, isDishFeature: true }
        : { en: `The ${enName} is not sweet.`, zh: `這份${zhName}不甜（not sweet）。`, isDishFeature: false };
    case 'sour':
      return isDishFeature
        ? { en: `The ${enName} is sour.`, zh: `這份${zhName}很酸爽（sour）。`, isDishFeature: true }
        : { en: `The ${enName} is not sour.`, zh: `這份${zhName}不酸（not sour）。`, isDishFeature: false };
    case 'salty':
      return isDishFeature
        ? { en: `The ${enName} is salty.`, zh: `這份${zhName}很鹹香（salty）。`, isDishFeature: true }
        : { en: `The ${enName} is not salty.`, zh: `這份${zhName}不太鹹（not salty）。`, isDishFeature: false };
    case 'bitter':
      return isDishFeature
        ? { en: `The ${enName} is a little bitter.`, zh: `這份${zhName}有一點微苦（bitter）。`, isDishFeature: true }
        : { en: `The ${enName} is not bitter.`, zh: `這份${zhName}不苦（not bitter）。`, isDishFeature: false };
    case 'spicy':
      return isDishFeature
        ? { en: `The ${enName} is spicy.`, zh: `這份${zhName}很辣（spicy）。`, isDishFeature: true }
        : { en: `The ${enName} is not spicy.`, zh: `這份${zhName}不辣（not spicy）。`, isDishFeature: false };
    default:
      return { en: `The ${enName} is ${wordId}.`, zh: `這份${zhName}很 ${wordId}。`, isDishFeature };
  }
}

export const VocabVault: React.FC<VocabVaultProps> = ({
  initialHighlightWord,
  assignedDish,
  onNavigateToQuiz,
  onNavigateToQuest,
  onVocabCompleted,
  speechRate
}) => {
  useEffect(() => {
    if (onVocabCompleted) {
      onVocabCompleted();
    }
  }, [onVocabCompleted]);

  const dishVocabIds = useMemo(() => {
    if (!assignedDish) return [];
    const lessonIds = new Set(VOCABULARY_LIST.map((v) => v.id));
    return assignedDish.keyAdjectives.filter((adj) => lessonIds.has(adj.toLowerCase()));
  }, [assignedDish]);

  const [activeCategory, setActiveCategory] = useState<string>(() =>
    assignedDish && dishVocabIds.length > 0 ? 'dish' : 'all'
  );
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedWord, setSelectedWord] = useState<VocabWord>(() => {
    if (initialHighlightWord) {
      const found = VOCABULARY_LIST.find(
        (v) => v.word.toLowerCase() === initialHighlightWord.toLowerCase()
      );
      if (found) return found;
    }
    if (assignedDish && dishVocabIds.length > 0) {
      const firstDishWord = VOCABULARY_LIST.find((v) => v.id === dishVocabIds[0]);
      if (firstDishWord) return firstDishWord;
    }
    return VOCABULARY_LIST[0];
  });
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  useEffect(() => {
    if (assignedDish && dishVocabIds.length > 0) {
      setActiveCategory('dish');
    } else {
      setActiveCategory('all');
    }
    if (initialHighlightWord) {
      const found = VOCABULARY_LIST.find(
        (v) => v.word.toLowerCase() === initialHighlightWord.toLowerCase()
      );
      if (found) {
        setSelectedWord(found);
      }
    }
  }, [initialHighlightWord, assignedDish, dishVocabIds]);

  const categories = useMemo(() => {
    const base = [
      { id: 'all', label: `全部 (${VOCABULARY_LIST.length})` },
      { id: 'taste', label: '味覺 (5)' },
      { id: 'texture', label: '口感 (3)' }
    ];
    if (assignedDish && dishVocabIds.length > 0) {
      return [
        { id: 'dish', label: `本道必學 (${dishVocabIds.length})` },
        ...base
      ];
    }
    return base;
  }, [assignedDish, dishVocabIds]);

  const filteredWords = VOCABULARY_LIST.filter((w) => {
    const matchesCat =
      activeCategory === 'all'
        ? true
        : activeCategory === 'dish'
          ? dishVocabIds.includes(w.id)
          : w.category === activeCategory;
    const q = searchQuery.toLowerCase().trim();
    const matchesQuery =
      q === '' ||
      w.word.toLowerCase().includes(q) ||
      w.meaningZh.includes(q);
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

  const dynamicSentence = assignedDish
    ? buildDishSentence(selectedWord.id, assignedDish)
    : null;

  const collocations = NEUTRAL_COLLOCATIONS[selectedWord.id] || selectedWord.collocations;
  const recommendation = NEUTRAL_RECOMMENDATIONS[selectedWord.id] || {
    en: `It is ${selectedWord.word}.`,
    zh: selectedWord.meaningZh,
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Compact Toolbar: Title + Filters + Search + Direct CTA */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-stone-200/80">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold font-serif-display text-stone-900">
            美食感官單字庫
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-1 p-1 bg-stone-100 rounded-lg border border-stone-200/80">
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => {
                  playSoundEffect('click');
                  setActiveCategory(c.id);
                }}
                className={`px-3 py-1 rounded-md text-xs font-semibold whitespace-nowrap transition-colors ${
                  activeCategory === c.id
                    ? 'bg-white text-stone-900 shadow-2xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="relative w-44 sm:w-52">
            <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜尋單字..."
              className="w-full pl-8 pr-7 py-1.5 bg-white border border-stone-200 rounded-lg text-xs focus:outline-hidden focus:border-amber-500"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 text-xs"
              >
                ✕
              </button>
            )}
          </div>

          <button
            onClick={() => onNavigateToQuiz(filteredWords.map((w) => w.word))}
            className="flex items-center gap-1.5 bg-stone-900 hover:bg-stone-800 text-amber-300 font-semibold px-3.5 py-1.5 rounded-lg text-xs transition-colors whitespace-nowrap"
          >
            <span>進入即時評量</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Drawn Dish -> 3 Lesson Vocabulary Bridge Card */}
      {assignedDish && dishVocabIds.length > 0 && (
        <div className="bg-white/95 rounded-2xl border border-amber-200/90 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xs">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-xl overflow-hidden bg-stone-900 shrink-0 border border-amber-200">
              <DishVisual dish={assignedDish} />
            </div>
            <div>
              <div className="flex items-center gap-1.5 text-xs font-bold text-amber-800">
                <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                <span>抽到的專屬料理：{assignedDish.flag} {assignedDish.nameZh}</span>
              </div>
              <p className="text-xs text-stone-500 mt-0.5">
                已用「{assignedDish.nameZh}」造出簡單例句，並對應 {dishVocabIds.length} 個必學單字
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {dishVocabIds.map((wordId) => {
              const vocab = VOCABULARY_LIST.find((v) => v.id === wordId);
              if (!vocab) return null;
              const isCurrent = selectedWord.id === vocab.id;
              return (
                <button
                  key={vocab.id}
                  type="button"
                  onClick={() => {
                    handleSelectWord(vocab);
                    handleSpeak(vocab.word);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors border ${
                    isCurrent
                      ? 'bg-amber-600 text-white border-amber-600'
                      : 'bg-amber-50 hover:bg-amber-100 text-amber-900 border-amber-200'
                  }`}
                >
                  <span className="capitalize font-serif-display font-bold">{vocab.word}</span>
                  <span className={isCurrent ? 'text-amber-100' : 'text-stone-500'}>
                    {vocab.meaningZh}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* 2-Column Magazine Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Compact Word Index (4 cols) */}
        <div className="lg:col-span-4 space-y-2">
          {filteredWords.length === 0 ? (
            <div className="p-8 text-center bg-white rounded-2xl border border-stone-200 text-stone-500 text-xs">
              查無符合單字
            </div>
          ) : (
            filteredWords.map((item) => {
              const isSelected = selectedWord.id === item.id;
              const isDishWord = dishVocabIds.includes(item.id);
              return (
                <div
                  key={item.id}
                  onClick={() => handleSelectWord(item)}
                  className={`px-4 py-3 rounded-xl border cursor-pointer transition-all flex items-center justify-between gap-3 ${
                    isSelected
                      ? 'bg-stone-900 text-white border-stone-900 shadow-sm'
                      : 'bg-white border-stone-200/90 hover:border-stone-300 text-stone-900'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-baseline gap-2">
                      <span className="text-base font-bold font-serif-display capitalize">
                        {item.word}
                      </span>
                      <span className="text-xs font-mono text-stone-400">
                        {item.ipa}
                      </span>
                      {isDishWord && activeCategory !== 'dish' && (
                        <span className="text-[10px] font-bold text-amber-600">★ 必學</span>
                      )}
                    </div>
                    <p className={`text-xs truncate mt-0.5 ${isSelected ? 'text-amber-300' : 'text-stone-500'}`}>
                      {item.meaningZh} · {item.categoryLabelZh}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSpeak(item.word);
                    }}
                    className={`p-2 rounded-lg transition-colors shrink-0 ${
                      isSelected
                        ? 'bg-stone-800 hover:bg-amber-600 text-amber-300 hover:text-white'
                        : 'bg-stone-100 hover:bg-amber-600 hover:text-white text-stone-600'
                    }`}
                    title="發音"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })
          )}
        </div>

        {/* Right Spotlight Editorial Card (8 cols) */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-stone-200/90 overflow-hidden">
          {/* Top Header: Drawn Dish Visual (only if drawn) + Pure Word Title */}
          <div className={`grid grid-cols-1 ${assignedDish ? 'sm:grid-cols-12' : ''} border-b border-stone-100`}>
            {assignedDish && (
              <div className="sm:col-span-5 relative h-44 sm:h-auto min-h-[190px] bg-stone-900">
                <DishVisual dish={assignedDish} className="sm:h-full" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent p-4 flex flex-col justify-end">
                  <span className="text-[11px] text-amber-300 font-semibold">你抽到的造句主題</span>
                  <span className="text-sm text-white font-bold font-serif-display">
                    {assignedDish.flag} {assignedDish.nameZh}
                  </span>
                </div>
              </div>
            )}

            <div className={`${assignedDish ? 'sm:col-span-7' : ''} p-6 flex flex-col justify-between space-y-4`}>
              <div>
                <div className="text-xs text-stone-500 mb-1.5">
                  {selectedWord.categoryLabelZh} · {selectedWord.pos}
                </div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-3xl sm:text-4xl font-bold font-serif-display text-stone-900 capitalize">
                      {selectedWord.word}
                    </h2>
                    <div className="flex items-center gap-2 text-sm text-stone-600 mt-1">
                      <span className="font-mono text-stone-400">{selectedWord.ipa}</span>
                      <span>·</span>
                      <span className="font-semibold text-amber-800">{selectedWord.meaningZh}</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      handleSpeak(
                        dynamicSentence ? `${selectedWord.word}. ${dynamicSentence.en}` : selectedWord.word
                      )
                    }
                    disabled={isPlayingAudio}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold transition-colors shrink-0"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>發音</span>
                  </button>
                </div>
                <p className="text-xs text-stone-500 italic mt-3">
                  {selectedWord.definitionEn}
                </p>
              </div>
            </div>
          </div>

          {/* Middle Section: Simple Drawn Dish Sentence + Sensory Profile Radar */}
          <div className="p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center border-b border-stone-100">
            <div className="md:col-span-7 space-y-4">
              {assignedDish && dynamicSentence ? (
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-bold text-amber-800">
                      用「{assignedDish.nameZh}」造句
                    </span>
                    <button
                      type="button"
                      onClick={() => handleSpeak(dynamicSentence.en)}
                      disabled={isPlayingAudio}
                      className="flex items-center gap-1 text-xs text-amber-700 hover:text-amber-900 font-semibold"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>朗讀造句</span>
                    </button>
                  </div>
                  <p className="text-xl font-semibold text-stone-900 font-serif-display leading-snug">
                    "{dynamicSentence.en}"
                  </p>
                  <p className="text-xs text-stone-500 mt-1.5">
                    {dynamicSentence.zh}
                  </p>
                </div>
              ) : (
                <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200/80 space-y-2.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900">
                    <Compass className="w-4 h-4 text-amber-600" />
                    <span>尚未抽取專屬美食</span>
                  </div>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    單字卡會根據你抽到的料理造簡單例句！請先完成「探索美食」心理測驗。
                  </p>
                  {onNavigateToQuest && (
                    <button
                      type="button"
                      onClick={onNavigateToQuest}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold transition-colors"
                    >
                      <span>前往探索美食</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              )}

              <div className="pt-3 border-t border-stone-100">
                <span className="text-xs text-stone-400 block mb-1.5">常見搭配</span>
                <div className="flex flex-wrap gap-3 text-xs font-mono text-stone-700">
                  {collocations.map((col, idx) => (
                    <span key={col}>
                      {col}{idx < collocations.length - 1 ? ' ·' : ''}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="md:col-span-5 flex justify-center">
              <FlavorRadarSVG
                size={185}
                axes={[
                  { label: '甜', value: selectedWord.sensoryScores.sweetness },
                  { label: '鹹', value: selectedWord.sensoryScores.saltiness },
                  { label: '酸', value: selectedWord.sensoryScores.sourness },
                  { label: '辣', value: selectedWord.sensoryScores.spiciness },
                  { label: '濃', value: selectedWord.sensoryScores.richness },
                  { label: '脆', value: selectedWord.sensoryScores.crunchiness },
                ]}
              />
            </div>
          </div>

          {/* Bottom Comparison: Don't Say vs Say Instead + Direct Quiz CTA */}
          <div className="p-6 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-rose-50/50 border border-rose-200/70">
                <div className="flex items-center gap-1.5 text-xs font-bold text-rose-800 mb-1">
                  <X className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                  <span>避免說</span>
                </div>
                <p className="text-sm text-rose-950 line-through decoration-rose-400">
                  "{selectedWord.dontSay}"
                </p>
                {selectedWord.dontSayZh && (
                  <p className="text-xs text-rose-700 mt-1">{selectedWord.dontSayZh}</p>
                )}
              </div>

              <div className="p-4 rounded-xl bg-emerald-50/50 border border-emerald-200/70">
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>推薦說</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleSpeak(dynamicSentence ? dynamicSentence.en : recommendation.en)}
                    className="text-emerald-700 hover:text-emerald-900"
                    title="朗讀"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-sm font-semibold text-emerald-950">
                  "{dynamicSentence ? dynamicSentence.en : recommendation.en}"
                </p>
                <p className="text-xs text-emerald-700 mt-1">
                  {dynamicSentence ? dynamicSentence.zh : recommendation.zh}
                </p>
              </div>
            </div>

            <div className="flex justify-end pt-2 border-t border-stone-100">
              <button
                type="button"
                onClick={() => onNavigateToQuiz(filteredWords.map((w) => w.word))}
                className="flex items-center gap-1.5 px-5 py-2.5 bg-stone-900 hover:bg-stone-800 text-amber-300 font-semibold text-xs rounded-lg transition-colors"
              >
                <span>單字學完了，直接進入即時評量</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
