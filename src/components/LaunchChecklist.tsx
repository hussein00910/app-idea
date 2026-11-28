import React, { useState } from 'react';
import { Check, RotateCcw } from 'lucide-react';
import { LAUNCH_CHECKLIST } from '../data/playbookData';

export const LaunchChecklist: React.FC = () => {
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({
    secrets: true,
    validation: true,
  });

  const toggleItem = (id: string) => {
    setCheckedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const completedCount = LAUNCH_CHECKLIST.filter((item) => checkedIds[item.id]).length;
  const totalCount = LAUNCH_CHECKLIST.length;
  const allReady = completedCount === totalCount;

  const resetAll = () => {
    setCheckedIds({});
  };

  return (
    <section id="launch-checklist" className="scroll-mt-20">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <p className="text-xs font-medium text-sky-700 mb-1.5">
            القسم الرابع · قبل أن يراه الجمهور
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            قائمة التحقق السريعة قبل الإطلاق
          </h2>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-sm font-semibold tabular-nums text-slate-700">
            <span>مكتمل: </span>
            <span className={allReady ? 'text-emerald-700' : 'text-sky-700'}>
              {completedCount} / {totalCount}
            </span>
          </div>
          <button
            type="button"
            onClick={resetAll}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>إعادة ضبط</span>
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden mb-6">
        <div
          className={`h-full transition-all duration-200 ${
            allReady ? 'bg-emerald-600' : 'bg-sky-600'
          }`}
          style={{ width: `${(completedCount / totalCount) * 100}%` }}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {LAUNCH_CHECKLIST.map((item) => {
          const isChecked = Boolean(checkedIds[item.id]);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggleItem(item.id)}
              aria-pressed={isChecked}
              className={`flex items-start gap-3.5 text-right rounded-xl border p-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                isChecked
                  ? 'border-emerald-200 bg-emerald-50/40'
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <span
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                  isChecked
                    ? 'border-emerald-600 bg-emerald-600 text-white'
                    : 'border-slate-300 bg-white text-transparent'
                }`}
              >
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              </span>

              <div className="flex-1">
                <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
                  <span>{item.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className={isChecked ? 'text-emerald-700 font-medium' : 'text-slate-500'}>
                    {isChecked ? 'تم التحقق' : 'قيد المراجعة'}
                  </span>
                </div>
                <div
                  className={`text-sm font-semibold ${
                    isChecked ? 'text-slate-900' : 'text-slate-800'
                  }`}
                >
                  {item.title}
                </div>
                <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};
