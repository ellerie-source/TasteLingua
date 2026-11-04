import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { CURATED_ASSESSMENT_BANK, VOCABULARY_LIST, DIFFICULTY_CONFIGS } from '../data/foodData';
import { QuizQuestion, AssessmentSummary, DifficultyLevel } from '../types';
import { playSoundEffect, speakEnglish } from '../utils/audio';
import { BrainCircuit, CheckCircle2, XCircle, HelpCircle, Sparkles, RotateCcw, ArrowRight, Award, Lightbulb, ChefHat, Volume2, Sliders, TrendingUp, TrendingDown, Layers, FileText } from 'lucide-react';

interface FormativeAssessmentProps {
  presetTargetWords?: string[];
  customQuestions?: QuizQuestion[];
  customMaterialTitle?: string;
  currentDifficulty: DifficultyLevel;
  onDifficultyChange: (level: DifficultyLevel) => void;
  onCompleteAssessment: (summary: AssessmentSummary) => void;
  onNavigateToPortfolio: () => void;
  speechRate: number;
}

export const FormativeAssessment: React.FC<FormativeAssessmentProps> = ({
  presetTargetWords,
  customQuestions,
  customMaterialTitle,
  currentDifficulty,
  onDifficultyChange,
  onCompleteAssessment,
  onNavigateToPortfolio,
  speechRate
}) => {
  const [mode, setMode] = useState<'ai' | 'curated' | 'custom'>(customQuestions && customQuestions.length > 0 ? 'custom' : 'curated');
  const [difficulty, setDifficulty] = useState<DifficultyLevel>(currentDifficulty);
  const [autoAdapt, setAutoAdapt] = useState(true);
  const [adaptiveFeedbackNote, setAdaptiveFeedbackNote] = useState<string | null>(null);

  const [isLoading, setIsLoading] = useState(false);
  const [questions, setQuestions] = useState<QuizQuestion[]>(() => {
    if (customQuestions && customQuestions.length > 0) return customQuestions;
    return [...CURATED_ASSESSMENT_BANK].sort(() => 0.5 - Math.random()).map(q => ({ ...q, difficulty: currentDifficulty, source: 'curated' as const }));
  });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<number, string>>({});
  const [hasAnsweredCurrent, setHasAnsweredCurrent] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [startTime, setStartTime] = useState<number>(Date.now());
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  // Sync external difficulty
  useEffect(() => {
    setDifficulty(currentDifficulty);
  }, [currentDifficulty]);

  // If customQuestions changes from outside, switch mode to custom
  useEffect(() => {
    if (customQuestions && customQuestions.length > 0) {
      setMode('custom');
      setQuestions(customQuestions);
      setCurrentIndex(0);
      setUserAnswers({});
      setHasAnsweredCurrent(false);
      setIsCompleted(false);
      setStartTime(Date.now());
    }
  }, [customQuestions]);

  // Load questions based on mode and difficulty
  const loadQuestions = async (selectedMode: 'ai' | 'curated' | 'custom' = mode, targetDiff: DifficultyLevel = difficulty) => {
    setHasAnsweredCurrent(false);
    setUserAnswers({});
    setCurrentIndex(0);
    setIsCompleted(false);
    setShowHint(false);
    setAdaptiveFeedbackNote(null);
    setStartTime(Date.now());

    if (selectedMode === 'custom' && customQuestions && customQuestions.length > 0) {
      setQuestions(customQuestions);
      setIsLoading(false);
      return;
    }

    if (selectedMode === 'curated') {
      const shuffled = [...CURATED_ASSESSMENT_BANK].sort(() => 0.5 - Math.random());
      setQuestions(shuffled.map(q => ({ ...q, difficulty: targetDiff, source: 'curated' as const })));
      setIsLoading(false);
      return;
    }

    // AI Generation with selected difficulty & fast response
    setIsLoading(true);
    try {
      const wordsToTest =
        presetTargetWords && presetTargetWords.length > 0
          ? presetTargetWords
          : VOCABULARY_LIST.slice(0, 4).map((w) => w.word);

      const res = await fetch('/api/ai/quiz-generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetWords: wordsToTest,
          count: 3,
          difficultyLevel: targetDiff,
        }),
      });

      const data = await res.json();
      if (data.questions && data.questions.length > 0) {
        setQuestions(data.questions);
      } else {
        const shuffled = [...CURATED_ASSESSMENT_BANK].sort(() => 0.5 - Math.random());
        setQuestions(shuffled.map(q => ({ ...q, difficulty: targetDiff, source: 'curated' as const })));
      }
    } catch (err) {
      const shuffled = [...CURATED_ASSESSMENT_BANK].sort(() => 0.5 - Math.random());
      setQuestions(shuffled.map(q => ({ ...q, difficulty: targetDiff, source: 'curated' as const })));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!customQuestions || customQuestions.length === 0) {
      loadQuestions('curated', difficulty);
    }
  }, []);

  const currentQ = questions[currentIndex];
  const activeDifficultyConfig = DIFFICULTY_CONFIGS[difficulty] || DIFFICULTY_CONFIGS.intermediate;

  const handleSelectOption = (optionText: string) => {
    if (hasAnsweredCurrent || !currentQ) return;

    const opt = currentQ.options.find((o) => o.text.toLowerCase() === optionText.toLowerCase());
    const isCorrect = opt ? opt.isCorrect : false;

    if (isCorrect) {
      playSoundEffect('correct');
    } else {
      playSoundEffect('wrong');
    }

    setUserAnswers((prev) => ({ ...prev, [currentIndex]: optionText }));
    setHasAnsweredCurrent(true);
  };

  const handleNext = () => {
    playSoundEffect('click');
    setShowHint(false);
    setHasAnsweredCurrent(false);

    if (currentIndex + 1 < questions.length) {
      setCurrentIndex(currentIndex + 1);
    } else {
      finalizeQuiz();
    }
  };

  const finalizeQuiz = () => {
    const total = questions.length;
    let correctCount = 0;
    const incorrects: QuizQuestion[] = [];

    questions.forEach((q, idx) => {
      const ans = userAnswers[idx];
      const opt = q.options.find((o) => o.text.toLowerCase() === (ans || '').toLowerCase());
      if (opt && opt.isCorrect) {
        correctCount += 1;
      } else {
        incorrects.push({
          ...q,
          userAnswer: ans,
          isAnsweredCorrectly: false,
        });
      }
    });

    const score = Math.round((correctCount / total) * 100);
    const duration = Math.round((Date.now() - startTime) / 1000);
    setElapsedSeconds(duration);

    // Auto-adaptive difficulty algorithm
    let adaptiveNote = '';
    if (autoAdapt) {
      if (score >= 80 && difficulty === 'beginner') {
        setDifficulty('intermediate');
        onDifficultyChange('intermediate');
        adaptiveNote = '🌟 評量表現優異（80分以上）！系統自適應晉級至【進階專業 (TBLT)】難度，開啟真實飯店前台情境挑戰！';
      } else if (score >= 85 && difficulty === 'intermediate') {
        setDifficulty('advanced');
        onDifficultyChange('advanced');
        adaptiveNote = '👑 表現精湛（85分以上）！系統自適應晉級至【高階主廚與品評 (Constructivist Critique)】，挑戰高階美學修辭與五星品評！';
      } else if (score <= 50 && difficulty === 'advanced') {
        setDifficulty('intermediate');
        onDifficultyChange('intermediate');
        adaptiveNote = '💡 系統為您自動調整回【進階專業 (TBLT)】，給予適當的任務鷹架與情境練習，協助您鞏固信心！';
      } else if (score <= 50 && difficulty === 'intermediate') {
        setDifficulty('beginner');
        onDifficultyChange('beginner');
        adaptiveNote = '🛡️ 系統已為您啟動【基礎啟航 (Scaffolded SLT)】鷹架引導教學，提供更直觀的對比線索與詳細解題提示！';
      } else {
        adaptiveNote = `目前難易度【${activeDifficultyConfig.nameZh}】與您的答題表現相當契合，持續保持！`;
      }
    }

    setAdaptiveFeedbackNote(adaptiveNote);

    const summary: AssessmentSummary = {
      totalQuestions: total,
      correctAnswers: correctCount,
      score,
      timeSpentSeconds: duration,
      timestamp: new Date().toISOString(),
      targetWordsTested: questions.map((q) => q.targetWord),
      incorrectQuestions: incorrects,
      difficultyUsed: difficulty,
      adaptiveNote,
    };

    onCompleteAssessment(summary);
    setIsCompleted(true);

    if (score >= 75) {
      playSoundEffect('celebrate');
      try {
        confetti({
          particleCount: 100,
          spread: 80,
          origin: { y: 0.55 },
        });
      } catch (e) {
        // ignore
      }
    }
  };

  const handleManualDifficultySwitch = (newLevel: DifficultyLevel) => {
    playSoundEffect('click');
    setDifficulty(newLevel);
    onDifficultyChange(newLevel);
    loadQuestions(mode, newLevel);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Top Pedagogical Context & Adaptive Control Bar */}
      <div className="mb-6 p-4 bg-white border border-stone-200 rounded-3xl shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
          <div className="flex items-start sm:items-center gap-2.5">
            <span className="p-1.5 bg-amber-100 rounded-lg text-amber-800 shrink-0">
              <BrainCircuit className="w-4 h-4" />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <strong className="text-stone-900 text-sm font-bold">
                  任務三：情境自適應形成性評量 (Adaptive Assessment)
                </strong>
                <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-900 border border-amber-200">
                  {activeDifficultyConfig.nameZh}
                </span>
              </div>
              <p className="text-stone-500 mt-0.5">
                當前導向：<strong>{activeDifficultyConfig.pedagogicalMethod}</strong> · {activeDifficultyConfig.methodDescription}
              </p>
            </div>
          </div>

          {/* Auto-Adapt Toggle */}
          <div className="flex items-center gap-2 self-end md:self-center bg-stone-50 px-3 py-1.5 rounded-xl border border-stone-200">
            <Sliders className="w-3.5 h-3.5 text-stone-500" />
            <span className="text-stone-700 font-medium">難度自動自適應:</span>
            <button
              onClick={() => {
                playSoundEffect('click');
                setAutoAdapt(!autoAdapt);
              }}
              className={`px-2 py-0.5 rounded font-bold text-xs transition-colors ${
                autoAdapt ? 'bg-emerald-600 text-white' : 'bg-stone-200 text-stone-600'
              }`}
            >
              {autoAdapt ? '開啟 (智慧升降級)' : '手動固定'}
            </button>
          </div>
        </div>

        {/* Difficulty Level & Source Filter Tabs */}
        <div className="pt-3 border-t border-stone-100 flex flex-wrap items-center justify-between gap-3 text-xs">
          {/* Difficulty Level Buttons */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            <span className="text-stone-400 font-medium">調整難度:</span>
            {(['beginner', 'intermediate', 'advanced'] as DifficultyLevel[]).map((level) => {
              const cfg = DIFFICULTY_CONFIGS[level];
              const isSelected = difficulty === level;
              return (
                <button
                  key={level}
                  onClick={() => handleManualDifficultySwitch(level)}
                  className={`px-3 py-1.5 rounded-xl font-bold transition-all whitespace-nowrap ${
                    isSelected
                      ? 'bg-stone-900 text-amber-300 shadow-xs'
                      : 'bg-stone-100 text-stone-600 hover:text-stone-900'
                  }`}
                >
                  <span>{cfg.nameZh}</span>
                </button>
              );
            })}
          </div>

          {/* Question Source Mode Buttons */}
          <div className="flex items-center gap-1 bg-stone-100 p-1 rounded-xl border border-stone-200">
            <button
              onClick={() => {
                setMode('curated');
                loadQuestions('curated', difficulty);
              }}
              className={`px-2.5 py-1 rounded-lg font-bold transition-all ${
                mode === 'curated' ? 'bg-white text-stone-900 shadow-xs' : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              ⚡ 即時標準題庫 (秒出題)
            </button>
            <button
              onClick={() => {
                setMode('ai');
                loadQuestions('ai', difficulty);
              }}
              className={`px-2.5 py-1 rounded-lg font-bold transition-all ${
                mode === 'ai' ? 'bg-white text-stone-900 shadow-xs' : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              AI 動態出題
            </button>
            {customQuestions && customQuestions.length > 0 && (
              <button
                onClick={() => {
                  setMode('custom');
                  loadQuestions('custom', difficulty);
                }}
                className={`px-2.5 py-1 rounded-lg font-bold transition-all flex items-center gap-1 ${
                  mode === 'custom' ? 'bg-amber-500 text-stone-950 shadow-xs' : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                <FileText className="w-3 h-3" />
                <span>自訂教材題組 ({customQuestions.length})</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="bg-white rounded-3xl p-12 border border-stone-200 text-center space-y-4">
          <div className="w-12 h-12 rounded-full border-4 border-amber-500 border-t-transparent animate-spin mx-auto" />
          <h3 className="text-lg font-bold text-stone-900 font-serif-display">
            生成式 AI 正在依據【{activeDifficultyConfig.nameZh}】難度即時構題中...
          </h3>
          <p className="text-xs text-stone-500">
            融合：{activeDifficultyConfig.pedagogicalMethod} · {activeDifficultyConfig.focusZh}
          </p>
        </div>
      ) : isCompleted ? (
        /* Results & Diagnostic Screen */
        <div className="bg-white rounded-3xl border border-stone-200 shadow-md p-6 sm:p-10 space-y-8 animate-fadeIn">
          {/* Header Score Display */}
          <div className="text-center space-y-3 pb-6 border-b border-stone-100">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700 bg-amber-100 px-3 py-1 rounded-full">
              Formative Assessment Report ({activeDifficultyConfig.nameZh})
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-serif-display text-stone-900">
              即時形成性評量完成！
            </h2>
            <div className="flex items-center justify-center gap-2 mt-4">
              <span className="text-5xl sm:text-6xl font-black font-mono text-amber-600 tracking-tight">
                {Math.round(
                  (Object.keys(userAnswers).filter((idx) => {
                    const q = questions[Number(idx)];
                    const opt = q?.options.find(
                      (o) => o.text.toLowerCase() === userAnswers[Number(idx)].toLowerCase()
                    );
                    return opt?.isCorrect;
                  }).length /
                    questions.length) *
                    100
                )}
              </span>
              <span className="text-2xl text-stone-400 font-bold self-end mb-2">/ 100 分</span>
            </div>
            <p className="text-xs text-stone-500 flex items-center justify-center gap-3">
              <span>評量用時: {elapsedSeconds} 秒</span>
              <span>·</span>
              <span>
                正確題數:{' '}
                {
                  Object.keys(userAnswers).filter((idx) => {
                    const q = questions[Number(idx)];
                    const opt = q?.options.find(
                      (o) => o.text.toLowerCase() === userAnswers[Number(idx)].toLowerCase()
                    );
                    return opt?.isCorrect;
                  }).length
                }{' '}
                / {questions.length}
              </span>
              <span>·</span>
              <span>難度：{activeDifficultyConfig.nameZh}</span>
            </p>

            {/* Adaptive Adjustment Banner */}
            {adaptiveFeedbackNote && (
              <div className="mt-4 p-4 rounded-2xl bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 text-xs text-amber-950 font-medium text-left flex items-start gap-3">
                <Sparkles className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-amber-900 font-semibold mb-0.5">
                    智慧難易度自適應動態調控：
                  </strong>
                  <span>{adaptiveFeedbackNote}</span>
                </div>
              </div>
            )}
          </div>

          {/* Formative Feedback & Mistake Analysis */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-stone-800 uppercase tracking-wider">
              認知診斷與回饋清單 (Formative Diagnostic Breakdown)
            </h3>
            <div className="space-y-3">
              {questions.map((q, idx) => {
                const userAns = userAnswers[idx];
                const opt = q.options.find(
                  (o) => o.text.toLowerCase() === (userAns || '').toLowerCase()
                );
                const isCorrect = opt ? opt.isCorrect : false;
                const correctOpt = q.options.find((o) => o.isCorrect);

                return (
                  <div
                    key={q.id || idx}
                    className={`p-4 rounded-2xl border ${
                      isCorrect
                        ? 'bg-emerald-50/50 border-emerald-200'
                        : 'bg-rose-50/50 border-rose-200'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2">
                        {isCorrect ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                        ) : (
                          <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                        )}
                        <span className="text-xs font-bold text-stone-800">
                          第 0{idx + 1} 題：目標單字【{q.targetWord}】
                        </span>
                      </div>
                      <span
                        className={`text-xs font-semibold px-2 py-0.5 rounded ${
                          isCorrect
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-rose-100 text-rose-800'
                        }`}
                      >
                        {isCorrect ? '答對 (Mastered)' : '需補強 (Review Needed)'}
                      </span>
                    </div>

                    <p className="text-xs text-stone-700 mt-2 font-medium">
                      {q.question}
                    </p>

                    <div className="mt-3 p-3 bg-white rounded-xl border border-stone-200/80 text-xs space-y-1.5">
                      <div>
                        <span className="text-stone-400">Your Answer: </span>
                        <strong className={isCorrect ? 'text-emerald-700' : 'text-rose-700'}>
                          {userAns || '(No Answer)'}
                        </strong>
                      </div>
                      {!isCorrect && correctOpt && (
                        <div>
                          <span className="text-stone-400">Correct Answer: </span>
                          <strong className="text-emerald-700">{correctOpt.text}</strong>
                        </div>
                      )}
                      <div className="pt-1.5 border-t border-stone-100 text-stone-700">
                        <span className="font-semibold text-amber-900">💡 中文解析：</span>
                        {(opt && opt.explanation) || (correctOpt && correctOpt.explanation)}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Action Row */}
          <div className="pt-4 border-t border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-3">
            <button
              onClick={() => loadQuestions(mode, difficulty)}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-stone-300 text-stone-700 hover:bg-stone-50 text-xs font-semibold w-full sm:w-auto justify-center"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>依新難度重新生成評量</span>
            </button>

            <button
              onClick={onNavigateToPortfolio}
              className="flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold shadow-xs transition-colors w-full sm:w-auto"
            >
              <Award className="w-3.5 h-3.5" />
              <span>查看美食護照與 108 學習歷程檔案</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      ) : currentQ ? (
        /* Active Question Card */
        <div className="bg-white rounded-3xl border border-stone-200 shadow-sm p-6 sm:p-10 space-y-6 relative overflow-hidden">
          {/* Progress Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-100 px-2.5 py-1 rounded-md">
                Question 0{currentIndex + 1} / 0{questions.length}
              </span>
              <span className="text-xs text-stone-500 font-medium">
                Target: <span className="font-mono font-bold capitalize text-amber-900">{currentQ.targetWord}</span>
              </span>
            </div>
            <button
              onClick={() => setShowHint(!showHint)}
              className="flex items-center gap-1 text-xs text-amber-700 hover:text-amber-900 font-medium"
            >
              <Lightbulb className="w-3.5 h-3.5" />
              <span>{showHint ? '隱藏提示' : '查看解題提示 (Hint)'}</span>
            </button>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-stone-100 h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-amber-600 h-full transition-all duration-300 ease-out rounded-full"
              style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
            />
          </div>

          {/* Scenario Context Box */}
          <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200/80 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400">
                🍽️ Food Context
              </span>
              <button
                onClick={() => speakEnglish(`${currentQ.scenario} ${currentQ.question}`, speechRate)}
                className="text-stone-500 hover:text-amber-700 p-1"
                title="Listen to English question"
              >
                <Volume2 className="w-3.5 h-3.5" />
              </button>
            </div>
            <p className="text-sm font-semibold text-stone-800">
              {currentQ.scenario}
            </p>
          </div>

          {/* Question Text */}
          <div className="space-y-1">
            <h3 className="text-base sm:text-lg font-bold text-stone-900 font-serif-display">
              {currentQ.question}
            </h3>
          </div>

          {/* Hint Drawer */}
          {showHint && currentQ.hint && (
            <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-950 animate-fadeIn flex items-start gap-2">
              <HelpCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <strong>💡 解題提示：</strong>
                {currentQ.hint}
              </div>
            </div>
          )}

          {/* 4 Options Grid */}
          <div className="grid grid-cols-1 gap-3 pt-2">
            {currentQ.options.map((opt, idx) => {
              const letters = ['A', 'B', 'C', 'D'];
              const isSelected = userAnswers[currentIndex] === opt.text;
              const isCorrect = opt.isCorrect;

              let style = 'border-stone-200 hover:border-amber-400 hover:bg-stone-50/80';
              if (hasAnsweredCurrent) {
                if (isCorrect) {
                  style = 'border-emerald-500 bg-emerald-50/70 text-emerald-950 font-semibold ring-1 ring-emerald-500';
                } else if (isSelected && !isCorrect) {
                  style = 'border-rose-500 bg-rose-50/70 text-rose-950 ring-1 ring-rose-500';
                } else {
                  style = 'border-stone-200 opacity-50 bg-stone-50';
                }
              }

              return (
                <button
                  key={opt.text}
                  onClick={() => handleSelectOption(opt.text)}
                  disabled={hasAnsweredCurrent}
                  className={`w-full p-4 text-left rounded-2xl border transition-all flex items-start gap-3.5 ${style}`}
                >
                  <span
                    className={`w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 transition-colors ${
                      hasAnsweredCurrent
                        ? isCorrect
                          ? 'bg-emerald-600 text-white'
                          : isSelected
                          ? 'bg-rose-600 text-white'
                          : 'bg-stone-200 text-stone-600'
                        : 'bg-stone-100 text-stone-700'
                    }`}
                  >
                    {letters[idx]}
                  </span>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-base font-bold capitalize">
                        {opt.text}
                      </span>
                    </div>

                    {/* Immediate Diagnostic Explanation (Revealed once answered) */}
                    {hasAnsweredCurrent && (
                      <p
                        className={`text-xs mt-2 p-2 rounded-lg leading-relaxed ${
                          isCorrect
                            ? 'bg-emerald-100/70 text-emerald-900'
                            : isSelected
                            ? 'bg-rose-100/70 text-rose-900'
                            : 'bg-stone-100 text-stone-600'
                        }`}
                      >
                        <span className="font-semibold">
                          {isCorrect ? '✅ 正確解析：' : '❌ 選項解析：'}
                        </span>
                        {opt.explanation}
                      </p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Cultural Fun Fact */}
          {hasAnsweredCurrent && currentQ.culturalNote && (
            <div className="p-3.5 bg-amber-50/60 border border-amber-200 rounded-xl text-xs text-amber-950 flex items-start gap-2 animate-fadeIn">
              <ChefHat className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <div>
                <strong className="text-amber-900">💡 美食小常識：</strong>
                {currentQ.culturalNote}
              </div>
            </div>
          )}

          {/* Bottom Action / Next Button */}
          {hasAnsweredCurrent && (
            <div className="pt-4 border-t border-stone-200 flex justify-end">
              <button
                onClick={handleNext}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-stone-900 hover:bg-stone-800 text-amber-300 font-bold text-sm shadow-sm transition-all"
              >
                <span>
                  {currentIndex + 1 < questions.length ? 'Next Question →' : 'View Results →'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
};
