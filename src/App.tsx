import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Pause,
  Play,
  RotateCcw,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { PLAYBOOK_STAGES } from './data/playbookData';
import { PipelineDiagram } from './components/PipelineDiagram';
import { StackAdvisor } from './components/StackAdvisor';
import { SpecBuilder } from './components/SpecBuilder';
import { LaunchChecklist } from './components/LaunchChecklist';

export default function App() {
  const [activeStageId, setActiveStageId] = useState<number>(1);
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(false);

  const activeStage =
    PLAYBOOK_STAGES.find((stage) => stage.id === activeStageId) ?? PLAYBOOK_STAGES[0];

  useEffect(() => {
    if (!isAutoPlaying) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveStageId((prev) => (prev >= PLAYBOOK_STAGES.length ? 1 : prev + 1));
    }, 4500);

    return () => window.clearInterval(timer);
  }, [isAutoPlaying]);

  const handleSelectStage = (id: number) => {
    setIsAutoPlaying(false);
    setActiveStageId(id);
  };

  const handlePrev = () => {
    setIsAutoPlaying(false);
    setActiveStageId((prev) => (prev <= 1 ? PLAYBOOK_STAGES.length : prev - 1));
  };

  const handleNext = () => {
    setIsAutoPlaying(false);
    setActiveStageId((prev) => (prev >= PLAYBOOK_STAGES.length ? 1 : prev + 1));
  };

  const handleResetTour = () => {
    setIsAutoPlaying(false);
    setActiveStageId(1);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Top Bar Contract: 3 zones only */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            مسار المحترف
          </a>

          <nav
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
            aria-label="الأقسام الرئيسية"
          >
            <a
              href="#stages"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              المراحل الخمس
            </a>
            <a
              href="#stack-advisor"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              اختيار التقنية
            </a>
            <a
              href="#spec-builder"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              صانع الخطة
            </a>
            <a
              href="#launch-checklist"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              قائمة الإطلاق
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <a
              href="#spec-builder"
              className="px-4 py-2.5 text-xs font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0"
            >
              ابدأ خطتك الآن
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1 mx-auto w-full max-w-6xl px-4 sm:px-6 py-10 sm:py-12 space-y-16">
        {/* Hero + Two-Zone Interactive Stage */}
        <section id="stages" className="scroll-mt-20 space-y-6">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-3">
              <span>دليل عملي مختصر</span>
              <span aria-hidden="true">·</span>
              <span>5 مراحل تنفيذية</span>
              <span aria-hidden="true">·</span>
              <span>من الفكرة إلى الإطلاق</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-slate-900 leading-tight tracking-tight">
              كيف تبني التطبيقات بطريقة المحترفين وباختصار
            </h1>
            <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed">
              المحترفون لا يبدؤون بكتابة الكود؛ بل يتبعون تسلسلاً ثابتاً يختصر الأشهر إلى أسابيع ويمنع الأخطاء المكلفة. استكشف المراحل الخمس ثم طبّقها فوراً على فكرتك.
            </p>
          </div>

          {/* Interactive Flow Overview */}
          <PipelineDiagram
            activeStageId={activeStageId}
            onSelectStage={handleSelectStage}
          />

          {/* Two-Zone Sandbox: Detail Canvas (Left/Main) + Control Deck (Right/Side) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Control & Stage Selector Deck */}
            <aside className="lg:col-span-4 rounded-xl border border-slate-200 bg-white p-5 flex flex-col justify-between gap-5">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <span className="text-xs font-semibold text-slate-500">
                    التحكم بالمسار
                  </span>
                  <span className="font-mono text-xs font-semibold tabular-nums text-sky-700">
                    {activeStage.id} / {PLAYBOOK_STAGES.length}
                  </span>
                </div>

                <div className="mt-4 space-y-2">
                  {PLAYBOOK_STAGES.map((stage) => {
                    const isActive = stage.id === activeStageId;
                    return (
                      <button
                        key={stage.id}
                        type="button"
                        onClick={() => handleSelectStage(stage.id)}
                        className={`w-full flex items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 text-right text-sm transition-colors ${
                          isActive
                            ? 'border-sky-600 bg-sky-50 text-sky-900 font-semibold'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 font-medium'
                        }`}
                      >
                        <span className="truncate">{stage.shortTitle}</span>
                        <span className="font-mono text-xs tabular-nums text-slate-400 shrink-0">
                          {stage.code}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Playback Controls */}
              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="المرحلة السابقة"
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>السابق</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsAutoPlaying((prev) => !prev)}
                  className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                    isAutoPlaying
                      ? 'bg-slate-900 text-white hover:bg-slate-800'
                      : 'bg-sky-600 text-white hover:bg-sky-700'
                  }`}
                >
                  {isAutoPlaying ? (
                    <>
                      <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>إيقاف العرض</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>جولة تلقائية</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="المرحلة التالية"
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <span>التالي</span>
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={handleResetTour}
                  aria-label="العودة للبداية"
                  title="العودة للبداية"
                  className="inline-flex items-center justify-center p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors shrink-0"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </aside>

            {/* Active Stage Detail Canvas */}
            <article className="lg:col-span-8 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-2">
                  <span>المرحلة {activeStage.code}</span>
                  <span aria-hidden="true">·</span>
                  <span>المدة النموذجية: {activeStage.durationHint}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-sky-700 font-medium">
                    المخرج: {activeStage.outputLabel}
                  </span>
                </div>

                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                  {activeStage.title}
                </h2>
                <p className="mt-2.5 text-base text-slate-600 leading-relaxed">
                  {activeStage.goal}
                </p>

                {/* Action Steps */}
                <div className="mt-6">
                  <h3 className="text-xs font-semibold text-slate-500 mb-3">
                    خطوات التنفيذ المختصرة
                  </h3>
                  <ol className="space-y-2.5">
                    {activeStage.steps.map((step, index) => (
                      <li
                        key={step}
                        className="flex items-start gap-3 rounded-lg bg-slate-50 border border-slate-200/70 px-4 py-3 text-sm text-slate-800 leading-relaxed"
                      >
                        <span className="font-mono text-xs font-semibold tabular-nums text-sky-700 mt-0.5 shrink-0">
                          0{index + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              {/* Pro Rule vs Beginner Trap */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 border-t border-slate-100">
                <div className="rounded-lg border border-emerald-200 bg-emerald-50/50 p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800 mb-1.5">
                    <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>القاعدة الذهبية للمحترفين</span>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {activeStage.proRule}
                  </p>
                </div>

                <div className="rounded-lg border border-amber-200 bg-amber-50/50 p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-amber-800 mb-1.5">
                    <ShieldAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>فخ المبتدئين الذي تتجنبه</span>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {activeStage.beginnerTrap}
                  </p>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* Tech Stack Selector */}
        <StackAdvisor />

        {/* 60-Second App Spec Builder */}
        <SpecBuilder />

        {/* Pre-Launch Checklist */}
        <LaunchChecklist />
      </main>

      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <span>مسار المحترف · منهجية عملية مختصرة لبناء التطبيقات</span>
          <div className="flex items-center gap-4">
            <a href="#stages" className="hover:text-slate-900 transition-colors">
              المراحل
            </a>
            <a href="#stack-advisor" className="hover:text-slate-900 transition-colors">
              التقنيات
            </a>
            <a href="#spec-builder" className="hover:text-slate-900 transition-colors">
              الخطة
            </a>
            <a href="#launch-checklist" className="hover:text-slate-900 transition-colors">
              الإطلاق
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
