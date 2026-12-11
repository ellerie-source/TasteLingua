import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { CURATED_ASSESSMENT_BANK, VOCABULARY_LIST } from '../data/foodData';
import { QuizQuestion, AssessmentSummary, DifficultyLevel } from '../types';
import { playSoundEffect, speakEnglish } from '../utils/audio';
import { CheckCircle2, XCircle, RotateCcw, ArrowRight, Award, Lightbulb, Volume2 } from 'lucide-react';

interface FormativeAssessmentProps {
  presetTargetWords?: string[];
  currentDifficulty: DifficultyLevel;
  onDifficultyChange: (level: DifficultyLevel) => void;
  onCompleteAssessment: (summary: AssessmentSummary) => void;
  onNavigateToCritic?: () => void;
  onNavigateToPortfolio: () => void;
  speechRate: number;
}

export const FormativeAssessment: React.FC<FormativeAssessmentProps> = ({
  presetTargetWords,
  currentDifficulty,
  onDifficultyChange,
  onCompleteAssessment,
  onNavigateToCritic,
  onNavigateToPortfolio,
  speechRate
}) => {
  const [mode, setMode] = useState<'ai' | 'curated'>('curated');
  const [difficulty, setDifficulty] = useState<DifficultyLevel>(currentDifficulty);
  const [autoAdapt, setAutoAdapt] = useState(true);
  const [adaptiveFeedbackNote, setAdaptiveFeedbackNote] = useState<string | null>(null);

  const [isLoading, setIsLoading] = useState(false);
  const [questions, setQuestions] = useState<QuizQuestion[]>(() => {
    return [...CURATED_ASSESSMENT_BANK].sort(() => 0.5 - Math.random()).map(q => ({ ...q, difficulty: currentDifficulty, source: 'curated' as const }));
  });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<number, string>>({});
  const [hasAnsweredCurrent, setHasAnsweredCurrent] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [startTime, setStartTime] = useState<number>(Date.now());
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  useEffect(() => {
    setDifficulty(currentDifficulty);
  }, [currentDifficulty]);

  const loadQuestions = async (selectedMode: 'ai' | 'curated' = mode, targetDiff: DifficultyLevel = difficulty) => {
    setHasAnsweredCurrent(false);
    setUserAnswers({});
    setCurrentIndex(0);
    setIsCompleted(false);
    setShowHint(false);
    setAdaptiveFeedbackNote(null);
    setStartTime(Date.now());

    if (selectedMode === 'curated') {
      const shuffled = [...CURATED_ASSESSMENT_BANK].sort(() => 0.5 - Math.random());
      setQuestions(shuffled.map(q => ({ ...q, difficulty: targetDiff, source: 'curated' as const })));
      setIsLoading(false);
      return;
    }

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
    } catch {
      const shuffled = [...CURATED_ASSESSMENT_BANK].sort(() => 0.5 - Math.random());
      setQuestions(shuffled.map(q => ({ ...q, difficulty: targetDiff, source: 'curated' as const })));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadQuestions('curated', difficulty);
  }, []);

  const currentQ = questions[currentIndex];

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

    const ALL_LEVELS: DifficultyLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1'];
    let adaptiveNote = '';
    if (autoAdapt) {
      const curIdx = ALL_LEVELS.indexOf(difficulty);
      if (score >= 80 && curIdx < ALL_LEVELS.length - 1) {
        const nextLvl = ALL_LEVELS[curIdx + 1];
        setDifficulty(nextLvl);
        onDifficultyChange(nextLvl);
        adaptiveNote = `表現優異，難度自動晉級至 ${nextLvl}`;
      } else if (score <= 50 && curIdx > 0) {
        const prevLvl = ALL_LEVELS[curIdx - 1];
        setDifficulty(prevLvl);
        onDifficultyChange(prevLvl);
        adaptiveNote = `難度已自動調整至 ${prevLvl}`;
      } else {
        adaptiveNote = `維持難度 ${difficulty}`;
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
      } catch {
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

  const correctCountFinal = Object.keys(userAnswers).filter((idx) => {
    const q = questions[Number(idx)];
    const opt = q?.options.find(
      (o) => o.text.toLowerCase() === userAnswers[Number(idx)].toLowerCase()
    );
    return opt?.isCorrect;
  }).length;
  const finalScore = questions.length > 0 ? Math.round((correctCountFinal / questions.length) * 100) : 0;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Compact Header & Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-stone-200/80">
        <div className="flex items-center gap-3">
          <h1 className="text-xl sm:text-2xl font-bold font-serif-display text-stone-900">
            即時形成性評量
          </h1>
          <span className="text-xs font-bold text-amber-800">
            難度 {difficulty}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 text-xs">
          {/* A1-C1 Selector */}
          <div className="flex items-center gap-1 p-1 bg-stone-100 rounded-lg border border-stone-200/80">
            {(['A1', 'A2', 'B1', 'B2', 'C1'] as DifficultyLevel[]).map((level) => (
              <button
                key={level}
                onClick={() => handleManualDifficultySwitch(level)}
                className={`px-2.5 py-1 rounded-md font-bold whitespace-nowrap transition-colors ${
                  difficulty === level
                    ? 'bg-stone-900 text-amber-300'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {level}
              </button>
            ))}
          </div>

          {/* Auto-Adapt Toggle */}
          <button
            onClick={() => {
              playSoundEffect('click');
              setAutoAdapt(!autoAdapt);
            }}
            className={`px-3 py-1.5 rounded-lg border font-semibold whitespace-nowrap transition-colors ${
              autoAdapt
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-white border-stone-200 text-stone-600'
            }`}
          >
            {autoAdapt ? '自動調級：開' : '自動調級：關'}
          </button>

          {/* Source Switch */}
          <div className="flex items-center gap-1 p-1 bg-stone-100 rounded-lg border border-stone-200/80">
            <button
              onClick={() => {
                setMode('curated');
                loadQuestions('curated', difficulty);
              }}
              className={`px-2.5 py-1 rounded-md font-semibold whitespace-nowrap transition-colors ${
                mode === 'curated' ? 'bg-white text-stone-900 shadow-2xs' : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              標準題庫
            </button>
            <button
              onClick={() => {
                setMode('ai');
                loadQuestions('ai', difficulty);
              }}
              className={`px-2.5 py-1 rounded-md font-semibold whitespace-nowrap transition-colors ${
                mode === 'ai' ? 'bg-white text-stone-900 shadow-2xs' : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              AI 出題
            </button>
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="bg-white rounded-2xl p-12 border border-stone-200 text-center space-y-3">
          <div className="w-10 h-10 rounded-full border-3 border-amber-600 border-t-transparent animate-spin mx-auto" />
          <p className="text-sm font-semibold text-stone-800">
            正在生成 {difficulty} 題目...
          </p>
        </div>
      ) : isCompleted ? (
        /* Clean Diagnostic Results */
        <div className="bg-white rounded-2xl border border-stone-200/90 p-6 sm:p-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-stone-100">
            <div>
              <h2 className="text-2xl font-bold font-serif-display text-stone-900">
                評量結果
              </h2>
              <p className="text-xs text-stone-500 mt-1 tabular-nums">
                答對 {correctCountFinal} / {questions.length} 題 · 用時 {elapsedSeconds} 秒 · {adaptiveFeedbackNote}
              </p>
            </div>
            <div className="flex items-baseline gap-1.5 tabular-nums">
              <span className="text-4xl sm:text-5xl font-bold font-mono text-amber-600">
                {finalScore}
              </span>
              <span className="text-sm font-semibold text-stone-400">/ 100</span>
            </div>
          </div>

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
                  className={`p-4 rounded-xl border ${
                    isCorrect
                      ? 'bg-emerald-50/40 border-emerald-200/80'
                      : 'bg-rose-50/40 border-rose-200/80'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      {isCorrect ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      ) : (
                        <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                      )}
                      <span className="text-xs font-bold text-stone-900">
                        第 {idx + 1} 題 · {q.targetWord}
                      </span>
                    </div>
                    <span className={`text-xs font-semibold ${isCorrect ? 'text-emerald-700' : 'text-rose-700'}`}>
                      {isCorrect ? '正確' : `錯選 ${userAns || '-'}（正解：${correctOpt?.text}）`}
                    </span>
                  </div>

                  <p className="text-sm text-stone-800 font-medium mt-2">{q.question}</p>
                  <p className="text-xs text-stone-600 mt-1.5">
                    {(opt && opt.explanation) || (correctOpt && correctOpt.explanation)}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="pt-4 border-t border-stone-100 flex flex-col sm:flex-row items-center justify-between gap-3">
            <button
              onClick={() => loadQuestions(mode, difficulty)}
              className="flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg border border-stone-300 text-stone-700 hover:bg-stone-50 text-xs font-semibold w-full sm:w-auto"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>再測一次</span>
            </button>

            <div className="flex flex-col sm:flex-row items-center gap-2.5 w-full sm:w-auto">
              <button
                onClick={onNavigateToPortfolio}
                className="flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg border border-stone-300 text-stone-700 hover:bg-stone-50 text-xs font-semibold transition-colors w-full sm:w-auto"
              >
                <Award className="w-3.5 h-3.5 text-amber-600" />
                <span>查看護照進度</span>
              </button>
              {onNavigateToCritic && (
                <button
                  onClick={onNavigateToCritic}
                  className="flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-lg bg-stone-900 hover:bg-stone-800 text-amber-300 text-xs font-semibold transition-colors w-full sm:w-auto"
                >
                  <span>下一步：料理評論</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      ) : currentQ ? (
        /* Active Question Card */
        <div className="bg-white rounded-2xl border border-stone-200/90 p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-amber-800 tabular-nums">
              第 {currentIndex + 1} / {questions.length} 題
            </span>
            <button
              onClick={() => setShowHint(!showHint)}
              className="flex items-center gap-1 text-amber-700 hover:text-amber-900 font-semibold"
            >
              <Lightbulb className="w-3.5 h-3.5" />
              <span>{showHint ? '隱藏提示' : '提示'}</span>
            </button>
          </div>

          <div className="w-full bg-stone-100 h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-amber-600 h-full transition-all duration-300 ease-out rounded-full"
              style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm text-stone-500 font-medium">{currentQ.scenario}</p>
              <button
                onClick={() => speakEnglish(`${currentQ.scenario} ${currentQ.question}`, speechRate)}
                className="p-2 rounded-lg bg-stone-100 hover:bg-amber-600 hover:text-white text-stone-600 transition-colors shrink-0"
                title="朗讀題目"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-stone-900 font-serif-display">
              {currentQ.question}
            </h2>
          </div>

          {showHint && currentQ.hint && (
            <div className="px-4 py-3 bg-amber-50/70 border border-amber-200 rounded-xl text-xs text-amber-950">
              {currentQ.hint}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {currentQ.options.map((opt, idx) => {
              const letters = ['A', 'B', 'C', 'D'];
              const isSelected = userAnswers[currentIndex] === opt.text;
              const isCorrect = opt.isCorrect;

              let style = 'border-stone-200 hover:border-amber-500 hover:bg-amber-50/30';
              if (hasAnsweredCurrent) {
                if (isCorrect) {
                  style = 'border-emerald-500 bg-emerald-50/60 text-emerald-950';
                } else if (isSelected && !isCorrect) {
                  style = 'border-rose-500 bg-rose-50/60 text-rose-950';
                } else {
                  style = 'border-stone-200 opacity-50';
                }
              }

              return (
                <button
                  key={opt.text}
                  onClick={() => handleSelectOption(opt.text)}
                  disabled={hasAnsweredCurrent}
                  className={`w-full p-4 text-left rounded-xl border transition-all flex items-start gap-3 ${style}`}
                >
                  <span
                    className={`w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 ${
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
                  <div className="flex-1 min-w-0">
                    <span className="text-base font-bold capitalize block">
                      {opt.text}
                    </span>
                    {hasAnsweredCurrent && (
                      <p className="text-xs mt-1.5 text-stone-700 leading-relaxed">
                        {opt.explanation}
                      </p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {hasAnsweredCurrent && (
            <div className="pt-4 border-t border-stone-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-xs text-stone-500">{currentQ.culturalNote}</p>
              <button
                onClick={handleNext}
                className="flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-lg bg-stone-900 hover:bg-stone-800 text-amber-300 font-semibold text-xs transition-colors shrink-0 whitespace-nowrap"
              >
                <span>{currentIndex + 1 < questions.length ? '下一題' : '查看結果'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
};
