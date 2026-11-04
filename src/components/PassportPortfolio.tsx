import React, { useState } from 'react';
import { SOUL_FOODS, VOCABULARY_LIST } from '../data/foodData';
import { PassportRecord, QuizQuestion } from '../types';
import { playSoundEffect } from '../utils/audio';
import { Award, Stamp, CheckCircle2, AlertTriangle, Printer, RotateCcw, Sparkles, BookOpen, User, School, Calendar } from 'lucide-react';

interface PassportPortfolioProps {
  passport: PassportRecord;
  onRetestMistakes: (questions: QuizQuestion[]) => void;
}

export const PassportPortfolio: React.FC<PassportPortfolioProps> = ({
  passport,
  onRetestMistakes,
}) => {
  const [activeTab, setActiveTab] = useState<'passport' | 'mistakes' | 'portfolio'>('passport');
  const [studentName, setStudentName] = useState('陳小明 (Ming Chen)');
  const [studentSchool, setStudentSchool] = useState('市立高職 餐飲管理科一年級');

  const handlePrint = () => {
    playSoundEffect('click');
    window.print();
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Top Banner */}
      <div className="mb-6 p-4 bg-stone-900 text-amber-300 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2.5">
          <span className="p-1.5 bg-amber-400/20 rounded-lg text-amber-400">
            <Award className="w-4 h-4" />
          </span>
          <div>
            <strong className="text-white text-sm">學習成就與 108 課綱學習歷程檔案 (Portfolio & Passport)</strong>
            <p className="text-stone-300 mt-0.5">
              記錄跨國美食戳章、即時形成性評量錯題診斷，可一鍵匯出學習成果證明。
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 self-end sm:self-center">
          <button
            onClick={() => setActiveTab('passport')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'passport' ? 'bg-amber-500 text-stone-950 font-bold' : 'text-stone-300 hover:text-white'
            }`}
          >
            美食護照
          </button>
          <button
            onClick={() => setActiveTab('mistakes')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'mistakes' ? 'bg-amber-500 text-stone-950 font-bold' : 'text-stone-300 hover:text-white'
            }`}
          >
            錯題重溫本 ({passport.mistakeBank.length})
          </button>
          <button
            onClick={() => setActiveTab('portfolio')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'portfolio' ? 'bg-amber-500 text-stone-950 font-bold' : 'text-stone-300 hover:text-white'
            }`}
          >
            學習歷程證明
          </button>
        </div>
      </div>

      {activeTab === 'passport' && (
        /* Passport View */
        <div className="space-y-6">
          <div className="bg-white rounded-3xl border border-stone-200 shadow-sm p-6 sm:p-8">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-stone-100">
              <div>
                <h3 className="text-xl font-bold font-serif-display text-stone-900 flex items-center gap-2">
                  <Stamp className="w-5 h-5 text-amber-600" />
                  <span>TasteLingua 世界美食護照戳章</span>
                </h3>
                <p className="text-xs text-stone-500 mt-1">
                  完成任務一靈魂美食探索，即可點亮對應國家的美食印章與高階形容詞勳章。
                </p>
              </div>
              <span className="text-xs font-bold text-amber-800 bg-amber-100 px-3 py-1 rounded-full">
                已收集 {passport.unlockedDishes.length} / {SOUL_FOODS.length} 枚印章
              </span>
            </div>

            {/* Stamps Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {SOUL_FOODS.map((dish) => {
                const isUnlocked = passport.unlockedDishes.includes(dish.id);
                return (
                  <div
                    key={dish.id}
                    className={`p-4 rounded-2xl border text-center relative overflow-hidden transition-all ${
                      isUnlocked
                        ? 'bg-amber-50/50 border-amber-300 shadow-xs ring-1 ring-amber-400/30'
                        : 'bg-stone-50/70 border-stone-200 opacity-60'
                    }`}
                  >
                    <div className="text-3xl mb-2">{dish.flag}</div>
                    <h4 className="text-sm font-bold text-stone-900">
                      {dish.countryZh} ({dish.country})
                    </h4>
                    <p className="text-xs text-stone-600 font-medium truncate mt-0.5">
                      {dish.nameZh}
                    </p>

                    <div className="mt-3 pt-3 border-t border-stone-200/60 flex flex-wrap justify-center gap-1">
                      {dish.keyAdjectives.map((adj) => (
                        <span
                          key={adj}
                          className="text-[10px] px-1.5 py-0.5 rounded bg-white border border-stone-200 font-mono text-stone-700 font-semibold"
                        >
                          {adj}
                        </span>
                      ))}
                    </div>

                    <div className="mt-3">
                      {isUnlocked ? (
                        <span className="text-[11px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full inline-flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" />
                          已點亮印章
                        </span>
                      ) : (
                        <span className="text-[11px] text-stone-400 italic">
                          前往任務一解鎖
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'mistakes' && (
        /* Mistake Notebook View */
        <div className="space-y-6">
          <div className="bg-white rounded-3xl border border-stone-200 shadow-sm p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-stone-100">
              <div>
                <h3 className="text-xl font-bold font-serif-display text-stone-900 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-amber-600" />
                  <span>形成性評量錯題重溫本 (Formative Mistake Notebook)</span>
                </h3>
                <p className="text-xs text-stone-500 mt-1">
                  紀錄評量中曾產生認知偏差之題目，提供語義分析與一鍵重測機制。
                </p>
              </div>

              {passport.mistakeBank.length > 0 && (
                <button
                  onClick={() => onRetestMistakes(passport.mistakeBank.map((m) => m.question))}
                  className="flex items-center gap-1.5 px-4 py-2 bg-stone-900 hover:bg-stone-800 text-amber-300 rounded-xl text-xs font-bold shadow-xs transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>進行錯題一鍵重測 (Retest All Mistakes)</span>
                </button>
              )}
            </div>

            {passport.mistakeBank.length === 0 ? (
              <div className="text-center py-12 space-y-2">
                <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
                <h4 className="text-base font-bold text-stone-800">
                  太厲害了！目前沒有未釐清的錯題！
                </h4>
                <p className="text-xs text-stone-500">
                  你在先前的即時形成性評量中表現優異，或是尚未完成評量。
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {passport.mistakeBank.map((record, idx) => {
                  const correctOpt = record.question.options.find((o) => o.isCorrect);
                  const wrongOpt = record.question.options.find(
                    (o) => o.text.toLowerCase() === record.wrongChoice.toLowerCase()
                  );

                  return (
                    <div
                      key={idx}
                      className="p-5 rounded-2xl bg-stone-50/70 border border-stone-200 space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-amber-900 bg-amber-100 px-2 py-0.5 rounded">
                          目標單字：{record.question.targetWord}
                        </span>
                        <span className="text-[11px] text-stone-400 font-mono">
                          測驗時間：{new Date(record.date).toLocaleDateString()}
                        </span>
                      </div>

                      <p className="text-xs text-stone-600 font-medium">
                        情境：{record.question.scenarioZh}
                      </p>
                      <p className="text-sm font-semibold text-stone-900">
                        {record.question.questionZh}
                      </p>

                      <div className="p-3 bg-white rounded-xl border border-stone-200 text-xs space-y-2">
                        <div className="flex flex-wrap items-center gap-4">
                          <span className="text-rose-700">
                            ❌ 先前劃記: <strong>{record.wrongChoice}</strong>{' '}
                            {wrongOpt && `(${wrongOpt.labelZh})`}
                          </span>
                          <span className="text-emerald-700">
                            ✅ 正確答案: <strong>{correctOpt?.text}</strong>{' '}
                            {correctOpt && `(${correctOpt.labelZh})`}
                          </span>
                        </div>
                        <div className="pt-2 border-t border-stone-100 text-stone-700 leading-relaxed">
                          <strong className="text-amber-900">💡 專家解析：</strong>
                          {correctOpt?.explanation}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'portfolio' && (
        /* Vocational 108 Dossier Printable View */
        <div className="space-y-6">
          <div className="bg-white rounded-3xl border border-stone-200 shadow-sm p-6 sm:p-10 print:border-none print:shadow-none print:p-0">
            {/* Action Bar (Hidden when printing) */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8 pb-4 border-b border-stone-100 print:hidden">
              <div>
                <h3 className="text-xl font-bold font-serif-display text-stone-900">
                  108 課綱 高職多元學習表現證明單
                </h3>
                <p className="text-xs text-stone-500 mt-1">
                  可直接列印或儲存為 PDF，作為高職餐飲、觀光、外語科自主學習與形成性評量證明。
                </p>
              </div>
              <button
                onClick={handlePrint}
                className="flex items-center gap-1.5 px-4 py-2.5 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold shadow-xs transition-colors self-end sm:self-center"
              >
                <Printer className="w-4 h-4" />
                <span>列印 / 匯出 PDF 學習證明</span>
              </button>
            </div>

            {/* Editable Student Info (Hidden input borders when printing) */}
            <div className="p-6 bg-stone-50 rounded-2xl border border-stone-200 mb-8 print:bg-white print:border-stone-400">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-[11px] font-bold uppercase tracking-wider text-stone-500 block mb-1">
                    學生姓名 (Student Name)
                  </label>
                  <input
                    type="text"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    className="w-full p-2 bg-white border border-stone-200 rounded-lg text-xs font-semibold text-stone-900 print:border-none print:p-0"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold uppercase tracking-wider text-stone-500 block mb-1">
                    學校 / 科別年級 (Department & Grade)
                  </label>
                  <input
                    type="text"
                    value={studentSchool}
                    onChange={(e) => setStudentSchool(e.target.value)}
                    className="w-full p-2 bg-white border border-stone-200 rounded-lg text-xs font-semibold text-stone-900 print:border-none print:p-0"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold uppercase tracking-wider text-stone-500 block mb-1">
                    研習與評量日期 (Date)
                  </label>
                  <div className="p-2 bg-white border border-stone-200 rounded-lg text-xs font-semibold text-stone-700 print:border-none print:p-0">
                    {new Date().toLocaleDateString('zh-TW', { year: 'numeric', month: 'long', day: 'numeric' })}
                  </div>
                </div>
              </div>
            </div>

            {/* Official Report Content */}
            <div className="space-y-6">
              <div className="text-center pb-4 border-b border-stone-200">
                <span className="text-xs uppercase font-mono tracking-widest text-amber-800">
                  TasteLingua Formative Assessment Certificate
                </span>
                <h1 className="text-2xl sm:text-3xl font-bold font-serif-display text-stone-900 mt-1">
                  世界美食英語情境探索與即時形成性評量 研習證明
                </h1>
                <p className="text-xs text-stone-600 mt-1">
                  本系統依據「情境教學法 (SLT)」、「任務型語言教學法 (TBLT)」與「形成性評量理論」建構
                </p>
              </div>

              {/* Statistical Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-center">
                <div className="p-3 bg-stone-50 rounded-2xl border border-stone-200">
                  <span className="text-[11px] text-stone-500 block">探索美食料理</span>
                  <div className="text-xl font-bold font-mono text-stone-900 mt-1">
                    {passport.unlockedDishes.length} / {SOUL_FOODS.length} 道
                  </div>
                </div>
                <div className="p-3 bg-stone-50 rounded-2xl border border-stone-200">
                  <span className="text-[11px] text-stone-500 block">精熟感官詞彙</span>
                  <div className="text-xl font-bold font-mono text-amber-700 mt-1">
                    {VOCABULARY_LIST.length} 個
                  </div>
                </div>
                <div className="p-3 bg-stone-50 rounded-2xl border border-stone-200">
                  <span className="text-[11px] text-stone-500 block">自適應評量階級</span>
                  <div className="text-sm font-bold text-stone-900 mt-1.5 capitalize">
                    {passport.currentAdaptiveLevel === 'advanced' ? '高階主廚 B1-B2' : passport.currentAdaptiveLevel === 'beginner' ? '基礎啟航 A1-A2' : '進階專業 A2-B1'}
                  </div>
                </div>
                <div className="p-3 bg-stone-50 rounded-2xl border border-stone-200">
                  <span className="text-[11px] text-stone-500 block">評量最高成績</span>
                  <div className="text-xl font-bold font-mono text-emerald-700 mt-1">
                    {passport.highestQuizScore || 100} 分
                  </div>
                </div>
                <div className="p-3 bg-stone-50 rounded-2xl border border-stone-200 col-span-2 sm:col-span-1">
                  <span className="text-[11px] text-stone-500 block">自訂匯入教材</span>
                  <div className="text-xl font-bold font-mono text-stone-900 mt-1">
                    {(passport.customMaterials || []).length} 份
                  </div>
                </div>
              </div>

              {/* Custom Materials History */}
              {passport.customMaterials && passport.customMaterials.length > 0 && (
                <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-stone-600">
                    自訂上傳學習教材與題組紀錄 (Custom Materials Portfolio):
                  </h4>
                  <div className="space-y-1.5 pt-1">
                    {(passport.customMaterials || []).map((mat: any, i: number) => (
                      <div key={mat.id || i} className="p-2.5 bg-white rounded-xl border border-stone-200 flex items-center justify-between text-xs">
                        <span className="font-semibold text-stone-800 truncate mr-2">{mat.title}</span>
                        <div className="flex items-center gap-2 shrink-0 text-stone-500 font-mono text-[11px]">
                          <span>{(mat.questions || mat.generatedQuestions || []).length} 題</span>
                          <span>·</span>
                          <span>{new Date(mat.uploadedAt || mat.createdAt || Date.now()).toLocaleDateString()}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Mastered Vocabulary Summary */}
              <div className="p-5 bg-stone-50 rounded-2xl border border-stone-200 space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-600">
                  已掌握之高階美食感官英語核心指標 (Mastered Sensory Descriptors):
                </h4>
                <div className="flex flex-wrap gap-2 pt-1">
                  {VOCABULARY_LIST.map((w) => (
                    <span
                      key={w.id}
                      className="px-2.5 py-1 rounded-lg bg-white border border-stone-200 text-xs font-semibold text-stone-800"
                    >
                      {w.word} ({w.meaningZh})
                    </span>
                  ))}
                </div>
              </div>

              {/* Pedagogical Certification Statement */}
              <div className="text-xs text-stone-600 leading-relaxed p-4 bg-amber-50/50 rounded-xl border border-amber-200/60">
                茲證明該生於 TasteLingua 英語學習平台中，完成世界美食情境探索任務、雙語感官詞彙精熟，並通過生成式 AI 動態情境即時評量、自訂多元教材題庫解析與認知診斷，展現出高職一年級在國際觀光餐飲外語之優異自主學習素養。
              </div>

              {/* Signatures */}
              <div className="pt-8 flex justify-between items-end text-xs text-stone-600 border-t border-stone-200">
                <div>
                  <p>學習平台：TasteLingua AI 形成性評量實驗室</p>
                  <p className="mt-0.5">認證編號：TL-{Date.now().toString().slice(-8)}</p>
                </div>
                <div className="text-right space-y-4">
                  <div className="w-40 border-b border-stone-400 pb-1 text-center text-stone-400">
                    指導教師 / 評核者簽章
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
