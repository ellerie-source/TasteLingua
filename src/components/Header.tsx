import React from 'react';
import { Award, Lock, Volume2 } from 'lucide-react';
import { DifficultyLevel } from '../types';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  speechRate: number;
  setSpeechRate: (rate: number) => void;
  unlockedCount: number;
  totalSoulFoods: number;
  currentDifficulty: DifficultyLevel;
  onDifficultyChange: (level: DifficultyLevel) => void;
  isPassportUnlocked?: boolean;
  completedTasksCount?: number;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  speechRate,
  setSpeechRate,
  unlockedCount,
  totalSoulFoods,
  currentDifficulty,
  onDifficultyChange,
  isPassportUnlocked = false,
  completedTasksCount = 0
}) => {
  const navItems = [
    { id: 'quest', label: '1. 探索美食' },
    { id: 'vocab', label: '2. 單字卡' },
    { id: 'quiz', label: '3. 即時評量' },
    { id: 'critic', label: '4. 料理評論' },
    { id: 'passport', label: '5. 美食護照' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#FFF8EC]/90 backdrop-blur-md border-b border-amber-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Clean Brand Wordmark */}
        <button
          type="button"
          onClick={() => setActiveTab('quest')}
          className="font-serif-display text-2xl font-bold tracking-tight text-stone-900 whitespace-nowrap shrink-0 hover:text-amber-700 transition-colors"
        >
          TasteLingua
        </button>

        {/* Zone 2: 5 Single-Line Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 overflow-x-auto no-scrollbar">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`relative py-1.5 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors flex items-center gap-1.5 ${
                  isActive
                    ? 'text-stone-900'
                    : 'text-stone-500 hover:text-stone-900'
                }`}
              >
                <span>{item.label}</span>
                {item.id === 'passport' && !isPassportUnlocked && (
                  <Lock className="w-3.5 h-3.5 text-amber-700" />
                )}
                {isActive && (
                  <span className="absolute inset-x-0 -bottom-[17px] h-0.5 bg-amber-600 rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Compact Controls + Primary Passport Status */}
        <div className="flex items-center gap-2.5 shrink-0 text-xs">
          <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 bg-white border border-stone-200 rounded-lg">
            <span className="text-stone-500 whitespace-nowrap">難度</span>
            <select
              value={currentDifficulty}
              onChange={(e) => onDifficultyChange(e.target.value as DifficultyLevel)}
              aria-label="教學難度"
              className="bg-transparent text-stone-900 font-bold focus:outline-hidden cursor-pointer"
            >
              <option value="A1">A1</option>
              <option value="A2">A2</option>
              <option value="B1">B1</option>
              <option value="B2">B2</option>
              <option value="C1">C1</option>
            </select>
          </div>

          <div className="hidden sm:flex items-center gap-0.5 p-1 bg-stone-100 rounded-lg border border-stone-200/80">
            <Volume2 className="w-3.5 h-3.5 text-stone-500 mx-1" />
            <button
              type="button"
              onClick={() => setSpeechRate(0.8)}
              className={`px-2 py-0.5 rounded font-semibold whitespace-nowrap transition-colors ${
                speechRate === 0.8 ? 'bg-white text-stone-900 shadow-2xs' : 'text-stone-500 hover:text-stone-900'
              }`}
              title="慢速 0.8x"
            >
              0.8x
            </button>
            <button
              type="button"
              onClick={() => setSpeechRate(1.0)}
              className={`px-2 py-0.5 rounded font-semibold whitespace-nowrap transition-colors ${
                speechRate === 1.0 ? 'bg-white text-stone-900 shadow-2xs' : 'text-stone-500 hover:text-stone-900'
              }`}
              title="原速 1.0x"
            >
              1.0x
            </button>
          </div>

          <button
            type="button"
            onClick={() => setActiveTab('passport')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold whitespace-nowrap shrink-0 transition-colors tabular-nums ${
              isPassportUnlocked
                ? 'bg-stone-900 hover:bg-stone-800 text-amber-300'
                : 'bg-white hover:bg-stone-100 text-stone-700 border border-stone-200'
            }`}
          >
            {isPassportUnlocked ? (
              <>
                <Award className="w-3.5 h-3.5 text-amber-400" />
                <span>護照 {unlockedCount}/{totalSoulFoods}</span>
              </>
            ) : (
              <>
                <Lock className="w-3.5 h-3.5 text-stone-500" />
                <span>護照 {completedTasksCount}/4</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Compact Mobile Navigation Row */}
      <nav className="md:hidden flex items-center gap-1 overflow-x-auto no-scrollbar px-4 py-1.5 border-t border-stone-100">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                isActive ? 'bg-stone-900 text-amber-300' : 'text-stone-600 hover:bg-stone-100'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
};
