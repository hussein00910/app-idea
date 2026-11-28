import React from 'react';
import { PLAYBOOK_STAGES, PlaybookStage } from '../data/playbookData';

interface PipelineDiagramProps {
  activeStageId: number;
  onSelectStage: (id: number) => void;
}

export const PipelineDiagram: React.FC<PipelineDiagramProps> = ({
  activeStageId,
  onSelectStage,
}) => {
  const activeStage: PlaybookStage =
    PLAYBOOK_STAGES.find((s) => s.id === activeStageId) ?? PLAYBOOK_STAGES[0];

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
        <div>
          <span className="text-xs font-medium text-slate-500">
            مخطط التدفق التفاعلي · اضغط على أي مرحلة للاستكشاف
          </span>
        </div>
        <div className="flex items-center gap-3 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-sm bg-sky-600" aria-hidden="true" />
            <span>المرحلة النشطة</span>
          </span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-sm bg-emerald-600" aria-hidden="true" />
            <span>منجز</span>
          </span>
        </div>
      </div>

      {/* Interactive Flow Nodes */}
      <div className="mt-5 grid grid-cols-1 sm:grid-cols-5 gap-2.5">
        {PLAYBOOK_STAGES.map((stage, idx) => {
          const isActive = stage.id === activeStageId;
          const isCompleted = stage.id < activeStageId;

          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => onSelectStage(stage.id)}
              className={`group relative flex flex-col items-start text-right rounded-lg border p-3.5 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                isActive
                  ? 'border-sky-600 bg-sky-50/70 text-slate-900'
                  : isCompleted
                    ? 'border-emerald-200 bg-emerald-50/40 text-slate-800 hover:border-emerald-300'
                    : 'border-slate-200 bg-slate-50/50 text-slate-600 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <div className="flex w-full items-center justify-between gap-2">
                <span
                  className={`font-mono text-xs font-semibold tabular-nums ${
                    isActive
                      ? 'text-sky-700'
                      : isCompleted
                        ? 'text-emerald-700'
                        : 'text-slate-400'
                  }`}
                >
                  {stage.code}
                </span>
                <span className="text-[11px] font-medium text-slate-500">
                  {stage.durationHint}
                </span>
              </div>
              <span className="mt-2 text-sm font-semibold leading-snug text-slate-900">
                {stage.shortTitle}
              </span>
              <span className="mt-1 text-xs text-slate-500 line-clamp-1">
                {stage.outputLabel}
              </span>

              {idx < PLAYBOOK_STAGES.length - 1 && (
                <span
                  aria-hidden="true"
                  className="hidden sm:flex absolute -left-2 top-1/2 -translate-y-1/2 z-10 h-4 w-4 items-center justify-center rounded-full bg-white border border-slate-200 text-[10px] text-slate-400"
                >
                  ←
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Live Gate Flow Bar */}
      <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3 rounded-lg bg-slate-50 border border-slate-200/80 p-3.5 text-xs">
        <div className="flex flex-col gap-0.5">
          <span className="text-slate-500">المدخل</span>
          <span className="font-semibold text-slate-800">{activeStage.inputLabel}</span>
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="text-slate-500">بوابة التحقق</span>
          <span className="font-semibold text-sky-700">{activeStage.gateCheck}</span>
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="text-slate-500">المخرج الملموس</span>
          <span className="font-semibold text-emerald-700">{activeStage.outputLabel}</span>
        </div>
      </div>
    </div>
  );
};
