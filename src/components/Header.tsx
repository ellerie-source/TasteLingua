import React from 'react';
import { Utensils, Compass, BookOpenCheck, BrainCircuit, Sparkles, Award, Volume2, UploadCloud, Layers } from 'lucide-react';
import { DifficultyLevel } from '../types';
import { DIFFICULTY_CONFIGS } from '../data/foodData';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  speechRate: number;
  setSpeechRate: (rate: number) => void;
  unlockedCount: number;
  totalSoulFoods: number;
  currentDifficulty: DifficultyLevel;
  onDifficultyChange: (level: DifficultyLevel) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  speechRate,
  setSpeechRate,
  unlockedCount,
  totalSoulFoods,
  currentDifficulty,
  onDifficultyChange
}) => {
  const diffConfig = DIFFICULTY_CONFIGS[currentDifficulty] || DIFFICULTY_CONFIGS.intermediate;

  const tabs = [
    { id: 'quest', label: '1. 探索靈魂美食', sublabel: 'Soul Food Quest', icon: Compass },
    { id: 'vocab', label: '2. 雙語情境單字卡', sublabel: 'Sensory Vocab', icon: BookOpenCheck },
    { id: 'quiz', label: '3. 即時形成性評量', sublabel: 'Formative AI Quiz', icon: BrainCircuit },
    { id: 'critic', label: '4. AI 料理評論家', sublabel: 'Critic Studio', icon: Sparkles },
    { id: 'upload', label: '5. 自訂教材與題目', sublabel: 'Upload & Custom', icon: UploadCloud },
    { id: 'passport', label: '6. 美食護照 & 歷程', sublabel: 'Passport & Portfolio', icon: Award },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#fcfbf7]/95 backdrop-blur-md border-b border-stone-200">
      {/* Top Banner / Identity */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-600 to-orange-500 flex items-center justify-center text-white shadow-sm">
            <Utensils className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-serif-display text-2xl font-bold tracking-tight text-stone-900">
                TasteLingua
              </span>
              <span className="text-xs font-semibold px-2 py-0.5 rounded bg-amber-100 text-amber-800 border border-amber-200">
                高職一年級·世界美食英語情境探索
              </span>
            </div>
            <p className="text-xs text-stone-500 hidden sm:block">
              結合生成式 AI 與即時形成性評量之情境式英語學習平台 (SLT × TBLT)
            </p>
          </div>
        </div>

        {/* Global Controls */}
        <div className="flex flex-wrap items-center gap-2.5 self-end md:self-center text-xs">
          {/* Difficulty & Pedagogy Badge with Dropdown */}
          <div className="flex items-center gap-1.5 bg-white px-2.5 py-1 rounded-lg border border-stone-200 shadow-2xs">
            <Layers className="w-3.5 h-3.5 text-amber-600" />
            <span className="text-stone-500">教學難度:</span>
            <select
              value={currentDifficulty}
              onChange={(e) => onDifficultyChange(e.target.value as DifficultyLevel)}
              className="bg-transparent text-stone-900 font-bold focus:outline-hidden cursor-pointer text-xs"
            >
              <option value="beginner">基礎啟航 (A1-A2 · 鷹架 SLT)</option>
              <option value="intermediate">進階專業 (A2-B1 · 任務 TBLT)</option>
              <option value="advanced">高階主廚 (B1-B2 · 批判建構)</option>
            </select>
          </div>

          {/* Audio Speed Scaffolding */}
          <div className="flex items-center gap-1 bg-stone-100 px-2 py-1 rounded-lg border border-stone-200">
            <Volume2 className="w-3.5 h-3.5 text-stone-500" />
            <button
              onClick={() => setSpeechRate(0.8)}
              className={`px-1.5 py-0.5 rounded transition-all ${
                speechRate === 0.8
                  ? 'bg-amber-600 text-white font-semibold shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
              title="0.8x 慢速清晰朗讀，適合初學者"
            >
              0.8x
            </button>
            <button
              onClick={() => setSpeechRate(1.0)}
              className={`px-1.5 py-0.5 rounded transition-all ${
                speechRate === 1.0
                  ? 'bg-amber-600 text-white font-semibold shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
              title="1.0x 正常原速"
            >
              1.0x
            </button>
          </div>

          {/* Quick Passport Stat */}
          <button
            onClick={() => setActiveTab('passport')}
            className="flex items-center gap-1.5 px-2.5 py-1 bg-amber-50 hover:bg-amber-100 border border-amber-200 rounded-lg text-amber-900 transition-colors"
          >
            <Award className="w-3.5 h-3.5 text-amber-600" />
            <span>護照: <strong>{unlockedCount}/{totalSoulFoods}</strong></span>
          </button>
        </div>
      </div>

      {/* Primary Task-Based Mission Navigation */}
      <nav className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar border-t border-stone-100 py-1.5">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs md:text-sm font-medium transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-stone-900 text-amber-300 shadow-sm'
                    : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100/80'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-amber-400' : 'text-stone-400'}`} />
                <span className="font-semibold">{tab.label}</span>
                <span className="hidden lg:inline text-[11px] opacity-70">
                  ({tab.sublabel})
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </header>
  );
};
