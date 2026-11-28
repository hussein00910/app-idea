import React, { useState } from 'react';
import { Check, AlertCircle } from 'lucide-react';
import {
  APP_CATEGORIES,
  AppCategoryId,
  STACK_MATRIX,
  TeamSizeId,
} from '../data/playbookData';

export const StackAdvisor: React.FC = () => {
  const [category, setCategory] = useState<AppCategoryId>('saas');
  const [teamSize, setTeamSize] = useState<TeamSizeId>('solo');

  const recommendation = STACK_MATRIX[category][teamSize];

  return (
    <section id="stack-advisor" className="scroll-mt-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <p className="text-xs font-medium text-sky-700 mb-1.5">
            القسم الثاني · اختيار التقنية بلا حيرة
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            اختر الحزمة التقنية المناسبة لنوع تطبيقك
          </h2>
        </div>

        {/* Team Size Segmented Control */}
        <div
          className="inline-flex items-center gap-1 rounded-lg bg-slate-100 p-1 self-start"
          role="group"
          aria-label="حجم الفريق"
        >
          <button
            type="button"
            onClick={() => setTeamSize('solo')}
            className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              teamSize === 'solo'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            مطور فردي
          </button>
          <button
            type="button"
            onClick={() => setTeamSize('small_team')}
            className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              teamSize === 'small_team'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            فريق صغير (2–5)
          </button>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 mb-6">
        {APP_CATEGORIES.map((item) => {
          const active = item.id === category;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setCategory(item.id)}
              className={`px-4 py-2 text-sm font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                active
                  ? 'border-sky-600 bg-sky-600 text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Recommendation Panel */}
      <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
        <div className="p-6 sm:p-8 border-b border-slate-100">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-xl font-bold text-slate-900">
              {recommendation.title}
            </h3>
            <span className="text-xs text-slate-500">
              {teamSize === 'solo' ? 'مناسب للبناء الفردي السريع' : 'مناسب للتطوير التعاوني'}
            </span>
          </div>
          <p className="mt-2 text-base text-slate-600 leading-relaxed max-w-3xl">
            {recommendation.summary}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 divide-y md:divide-y-0 md:divide-x md:divide-x-reverse divide-slate-100">
          <div className="p-5">
            <div className="text-xs font-medium text-slate-500 mb-1.5">الواجهة (Frontend)</div>
            <div className="text-sm font-semibold text-slate-900 leading-snug">
              {recommendation.frontend}
            </div>
          </div>
          <div className="p-5">
            <div className="text-xs font-medium text-slate-500 mb-1.5">الخادم (Backend)</div>
            <div className="text-sm font-semibold text-slate-900 leading-snug">
              {recommendation.backend}
            </div>
          </div>
          <div className="p-5">
            <div className="text-xs font-medium text-slate-500 mb-1.5">قاعدة البيانات</div>
            <div className="text-sm font-semibold text-slate-900 leading-snug">
              {recommendation.database}
            </div>
          </div>
          <div className="p-5">
            <div className="text-xs font-medium text-slate-500 mb-1.5">المصادقة والدفع</div>
            <div className="text-sm font-semibold text-slate-900 leading-snug">
              {recommendation.authAndPayments}
            </div>
          </div>
          <div className="p-5">
            <div className="text-xs font-medium text-slate-500 mb-1.5">الاستضافة والنشر</div>
            <div className="text-sm font-semibold text-slate-900 leading-snug">
              {recommendation.hosting}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-6 bg-slate-50 border-t border-slate-100">
          <div className="flex items-start gap-3">
            <Check className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <div className="text-xs font-semibold text-emerald-800 mb-1">
                لماذا يختارها المحترفون؟
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">
                {recommendation.whyProsPickIt}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <div className="text-xs font-semibold text-amber-800 mb-1">
                ما الذي تتجاهله الآن؟
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">
                {recommendation.skipForNow}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
