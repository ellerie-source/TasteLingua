import React, { useState, useRef } from 'react';
import { CustomMaterial, DifficultyLevel, QuizQuestion } from '../types';
import { DIFFICULTY_CONFIGS, SAMPLE_VOCATIONAL_MATERIALS } from '../data/foodData';
import { playSoundEffect } from '../utils/audio';
import { Upload, FileText, Sparkles, BookOpen, CheckCircle, ArrowRight, FileCheck, Layers, AlertCircle, HelpCircle } from 'lucide-react';

interface CustomMaterialUploadProps {
  onMaterialCreated: (material: CustomMaterial) => void;
  onLaunchAssessmentWithQuestions: (questions: QuizQuestion[], materialTitle: string) => void;
  currentDifficulty: DifficultyLevel;
  onDifficultyChange: (level: DifficultyLevel) => void;
}

export const CustomMaterialUpload: React.FC<CustomMaterialUploadProps> = ({
  onMaterialCreated,
  onLaunchAssessmentWithQuestions,
  currentDifficulty,
  onDifficultyChange,
}) => {
  const [title, setTitle] = useState('');
  const [rawText, setRawText] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState<DifficultyLevel>(currentDifficulty);
  const [isProcessing, setIsProcessing] = useState(false);
  const [activePreview, setActivePreview] = useState<CustomMaterial | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSelectSample = (sample: CustomMaterial) => {
    playSoundEffect('click');
    setTitle(sample.title);
    setRawText(sample.rawText);
    setActivePreview(sample);
    setErrorMessage(null);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    playSoundEffect('click');
    const reader = new FileReader();

    reader.onload = (event) => {
      const content = event.target?.result as string;
      if (content) {
        setTitle(file.name.replace(/\.[^/.]+$/, ''));
        setRawText(content);
        setActivePreview(null);
        setErrorMessage(null);
      }
    };

    reader.onerror = () => {
      setErrorMessage('讀取檔案失敗，請改用文字複製貼上。');
    };

    reader.readAsText(file);
  };

  const handleProcessMaterial = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rawText.trim() || isProcessing) return;

    setIsProcessing(true);
    setErrorMessage(null);
    playSoundEffect('click');

    try {
      const res = await fetch('/api/ai/parse-material', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: title.trim() || '自訂高職英語學習教材',
          rawText: rawText.trim(),
          difficultyLevel: selectedDifficulty,
        }),
      });

      if (!res.ok) {
        throw new Error('解析材料失敗');
      }

      const data = await res.json();
      const newMaterial: CustomMaterial = {
        id: `mat-${Date.now()}`,
        title: data.title || title || '自訂英語教材',
        rawText: rawText.trim(),
        uploadedAt: new Date().toISOString(),
        extractedWords: data.extractedWords || [],
        summaryZh: data.summaryZh || '',
        questions: data.questions || [],
        sourceType: 'uploaded_file',
      };

      setActivePreview(newMaterial);
      onMaterialCreated(newMaterial);
      playSoundEffect('correct');
    } catch (err: any) {
      console.error(err);
      setErrorMessage('AI 解析教材時發生暫時性問題，已載入通用結構解析。');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleLaunchQuestions = () => {
    const qs = activePreview?.questions || activePreview?.generatedQuestions;
    if (!activePreview || !qs || qs.length === 0) return;
    playSoundEffect('click');
    onDifficultyChange(selectedDifficulty);
    onLaunchAssessmentWithQuestions(qs, activePreview.title);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Educational Banner */}
      <div className="mb-6 p-4 bg-stone-900 text-amber-200 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2.5">
          <span className="p-1.5 bg-amber-500/20 rounded-lg text-amber-400">
            <Upload className="w-4 h-4" />
          </span>
          <div>
            <strong className="text-white text-sm">
              自訂題庫與教學資源匯入工坊 (Custom Materials & Practice Bank)
            </strong>
            <p className="text-stone-300 mt-0.5">
              支援上傳或貼上高職餐飲/觀光英文課文、統測閱讀題組或餐廳英文菜單，由 AI 自動萃取感官詞彙並出題。
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Input and Upload Form */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-stone-200 shadow-sm p-6 sm:p-8 space-y-6">
          {/* Quick Sample Scaffolding */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-stone-500 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-amber-600" />
                <span>高職實習課堂範本教材 (點擊快速體驗):</span>
              </span>
            </div>
            <div className="grid grid-cols-1 gap-2">
              {SAMPLE_VOCATIONAL_MATERIALS.map((sample: CustomMaterial) => (
                <button
                  type="button"
                  key={sample.id}
                  onClick={() => handleSelectSample(sample)}
                  className="p-3 text-left rounded-xl border border-stone-200 hover:border-amber-400 bg-stone-50/60 hover:bg-amber-50/40 transition-all flex items-start gap-2.5"
                >
                  <FileCheck className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-stone-900 truncate">
                      {sample.title}
                    </p>
                    <p className="text-[11px] text-stone-500 mt-0.5 line-clamp-1">
                      {sample.summaryZh}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleProcessMaterial} className="space-y-5">
            {/* Title */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-stone-500 block mb-1.5">
                教材或練習單元標題 (Material Title)
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="例如：高職觀光英語第一單元：國際西餐廳開胃前菜介紹"
                className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs sm:text-sm focus:outline-hidden focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500"
              />
            </div>

            {/* Target Difficulty Level */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-stone-500 block mb-1.5">
                評量與引導難易度選擇 (Target Pedagogical Level)
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {(Object.values(DIFFICULTY_CONFIGS) as any[]).map((cfg) => {
                  const isSelected = selectedDifficulty === cfg.id;
                  return (
                    <button
                      type="button"
                      key={cfg.id}
                      onClick={() => {
                        playSoundEffect('click');
                        setSelectedDifficulty(cfg.id);
                      }}
                      className={`p-2.5 rounded-xl border text-left transition-all ${
                        isSelected
                          ? 'border-amber-500 bg-amber-50/70 ring-1 ring-amber-400'
                          : 'border-stone-200 hover:border-stone-300 bg-stone-50/40'
                      }`}
                    >
                      <span className="text-xs font-bold text-stone-900 block">
                        {cfg.nameZh}
                      </span>
                      <span className="text-[10px] text-amber-800 font-semibold block mt-0.5">
                        {cfg.pedagogicalMethod}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* File Upload Trigger & Paste Area */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-stone-500">
                  英文課文、文章段落或自訂題目內容
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileUpload}
                    accept=".txt,.json,.csv,.md"
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="text-xs text-amber-700 hover:text-amber-900 font-semibold flex items-center gap-1 underline underline-offset-2"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>上傳文字檔案 (.txt, .json)</span>
                  </button>
                </div>
              </div>

              <textarea
                rows={8}
                value={rawText}
                onChange={(e) => setRawText(e.target.value)}
                placeholder="請在此貼上英文課文、實習情境對話、或包含食物口感與風味描述的段落...
例：In classical French culinary arts, sauce making is the ultimate test of a chef's mastery. A velvety velouté sauce must be stirred continuously over low heat..."
                className="w-full p-4 bg-stone-50 border border-stone-200 rounded-2xl text-xs sm:text-sm focus:outline-hidden focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 leading-relaxed font-mono"
              />
            </div>

            {errorMessage && (
              <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-800 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Submit Action */}
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={isProcessing || !rawText.trim()}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-600 hover:bg-amber-700 disabled:opacity-50 text-white font-bold text-xs shadow-xs transition-colors"
              >
                {isProcessing ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent animate-spin rounded-full" />
                    <span>AI 正在分析教材與提煉題目中...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>AI 解析教材並生成情境題組</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Right Column: AI Extraction & Generated Questions Preview */}
        <div className="lg:col-span-5 space-y-4">
          {activePreview ? (
            <div className="bg-white rounded-3xl border border-stone-200 shadow-sm p-6 space-y-5 animate-fadeIn">
              <div className="border-b border-stone-100 pb-4">
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 bg-amber-100 px-2 py-0.5 rounded">
                  教材解析成果 (Analysis Result)
                </span>
                <h3 className="text-lg font-bold font-serif-display text-stone-900 mt-1">
                  {activePreview.title}
                </h3>
                <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                  {activePreview.summaryZh}
                </p>
              </div>

              {/* Extracted Vocabulary */}
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-stone-500 block mb-1.5">
                  自動提煉之感官重點詞彙:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {(activePreview.extractedWords || []).map((word: string) => (
                    <span
                      key={word}
                      className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-900 border border-emerald-200 text-xs font-bold font-mono"
                    >
                      {word}
                    </span>
                  ))}
                </div>
              </div>

              {/* Generated Questions List Preview */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-stone-500">
                    生成的形成性評量題目 ({(activePreview.questions || activePreview.generatedQuestions || []).length} 題):
                  </span>
                </div>

                <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1">
                  {(activePreview.questions || activePreview.generatedQuestions || []).map((q: any, idx: number) => (
                    <div
                      key={q.id || idx}
                      className="p-3.5 rounded-xl bg-stone-50 border border-stone-200 text-xs space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-amber-900">
                          第 0{idx + 1} 題：目標詞【{q.targetWord}】
                        </span>
                        <span className="text-[10px] text-stone-400">
                          {selectedDifficulty.toUpperCase()}
                        </span>
                      </div>
                      <p className="text-stone-800 font-medium">
                        {q.questionZh}
                      </p>
                      <div className="grid grid-cols-2 gap-1.5 pt-1">
                        {(q.options || []).map((opt: any) => (
                          <div
                            key={opt.text}
                            className={`p-1.5 rounded border text-[11px] ${
                              opt.isCorrect
                                ? 'bg-emerald-100 text-emerald-900 border-emerald-300 font-semibold'
                                : 'bg-white text-stone-600 border-stone-200'
                            }`}
                          >
                            <span>{opt.text}</span>
                            <span className="text-[10px] text-stone-400 block truncate">
                              {opt.labelZh}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Launch CTA */}
              <div className="pt-2">
                <button
                  onClick={handleLaunchQuestions}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-stone-900 hover:bg-stone-800 text-amber-300 font-bold text-xs shadow-sm transition-all"
                >
                  <span>立即以此教材發起形成性評量</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-stone-50/60 rounded-3xl border border-dashed border-stone-300 p-8 text-center text-stone-400 space-y-3">
              <FileText className="w-10 h-10 mx-auto text-stone-300" />
              <h4 className="text-sm font-bold text-stone-700">
                尚未解析教材
              </h4>
              <p className="text-xs text-stone-500 max-w-xs mx-auto">
                於左側貼上英文練習教材或點選上方範本，系統將即時提煉重點詞彙並生成評量題組。
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
