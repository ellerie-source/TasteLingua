import React from 'react';
import { Lock, CheckCircle2, ArrowRight, Compass, BookOpenCheck, BrainCircuit, Sparkles } from 'lucide-react';

interface PassportLockedViewProps {
  task1Done: boolean;
  task2Done: boolean;
  task3Done: boolean;
  task4Done: boolean;
  onNavigateToTab: (tabId: string) => void;
}

export const PassportLockedView: React.FC<PassportLockedViewProps> = ({
  task1Done,
  task2Done,
  task3Done,
  task4Done,
  onNavigateToTab,
}) => {
  const tasks = [
    {
      id: 'quest',
      title: '1. 探索美食',
      desc: '完成 3 題味覺測驗，測出代表料理。',
      isDone: task1Done,
      icon: Compass,
    },
    {
      id: 'vocab',
      title: '2. 單字卡',
      desc: '瀏覽 8 個料理感官單字與發音。',
      isDone: task2Done,
      icon: BookOpenCheck,
    },
    {
      id: 'quiz',
      title: '3. 即時評量',
      desc: '完成 1 回情境選擇題評量。',
      isDone: task3Done,
      icon: BrainCircuit,
    },
    {
      id: 'critic',
      title: '4. 料理評論',
      desc: '寫出 1 句包含本課單字的英文食評。',
      isDone: task4Done,
      icon: Sparkles,
    },
  ];

  const completedCount = [task1Done, task2Done, task3Done, task4Done].filter(Boolean).length;
  const progressPercent = Math.round((completedCount / 4) * 100);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <div className="bg-white rounded-2xl border border-stone-200/90 p-6 sm:p-10 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-6 border-b border-stone-100">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-stone-900 text-amber-300 flex items-center justify-center shrink-0">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-2xl font-bold font-serif-display text-stone-900">
                世界美食護照尚未解鎖
              </h1>
              <p className="text-xs text-stone-500 mt-1">
                完成前面 4 項任務即可開啟美食護照與卡片收藏庫
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 shrink-0 tabular-nums">
            <div className="text-right">
              <span className="text-2xl font-bold font-mono text-amber-700">{completedCount} / 4</span>
              <span className="text-xs text-stone-400 block">進度 {progressPercent}%</span>
            </div>
            <button
              type="button"
              onClick={() => onNavigateToTab('quest')}
              className="px-3.5 py-2 rounded-lg border border-stone-200 hover:bg-stone-50 text-stone-700 text-xs font-semibold transition-colors whitespace-nowrap"
            >
              回到主頁
            </button>
          </div>
        </div>

        <div className="w-full bg-stone-100 h-2 rounded-full overflow-hidden">
          <div
            className="bg-amber-600 h-full transition-all duration-500 rounded-full"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {tasks.map((task) => {
            const Icon = task.icon;
            return (
              <div
                key={task.id}
                className={`p-5 rounded-xl border flex flex-col justify-between gap-4 ${
                  task.isDone
                    ? 'bg-emerald-50/40 border-emerald-200/90'
                    : 'bg-stone-50/60 border-stone-200/90'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`p-2 rounded-lg ${
                        task.isDone ? 'bg-emerald-100 text-emerald-800' : 'bg-white border border-stone-200 text-stone-600'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-stone-900">{task.title}</h3>
                      <p className="text-xs text-stone-500 mt-0.5">{task.desc}</p>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-stone-200/60 flex items-center justify-between text-xs">
                  {task.isDone ? (
                    <span className="font-semibold text-emerald-700 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>已完成</span>
                    </span>
                  ) : (
                    <>
                      <span className="text-stone-400">待完成</span>
                      <button
                        onClick={() => onNavigateToTab(task.id)}
                        className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-stone-900 hover:bg-stone-800 text-amber-300 font-semibold transition-colors"
                      >
                        <span>前往</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
