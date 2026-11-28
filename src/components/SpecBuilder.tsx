import React, { useState } from 'react';
import { Copy, Check, RotateCcw } from 'lucide-react';

export const SpecBuilder: React.FC = () => {
  const [appName, setAppName] = useState('منظم المواعيد الذكي');
  const [targetUser, setTargetUser] = useState('أصحاب العيادات والمستقلين');
  const [problem, setProblem] = useState('ضياع الوقت في تنسيق المواعيد يدوياً عبر الرسائل');
  const [feature1, setFeature1] = useState('حجز موعد عبر رابط عام في 3 نقرات');
  const [feature2, setFeature2] = useState('إرسال تذكير تلقائي قبل الموعد بساعتين');
  const [feature3, setFeature3] = useState('لوحة بسيطة لعرض جدول اليوم وإلغاء الحجوزات');
  const [copied, setCopied] = useState(false);

  const generatedBrief = `وثيقة نطاق النسخة الأولى (MVP Brief)
==================================
اسم التطبيق: ${appName.trim() || 'غير محدد'}
المستخدم المستهدف: ${targetUser.trim() || 'غير محدد'}
المشكلة الأساسية: ${problem.trim() || 'غير محددة'}

الميزات الثلاث للنسخة الأولى (فقط):
1. ${feature1.trim() || '—'}
2. ${feature2.trim() || '—'}
3. ${feature3.trim() || '—'}

معيار النجاح الأول:
إتمام 5 مستخدمين حقيقيين للمسار الأساسي من البداية للنهاية دون مساعدة.`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedBrief);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setAppName('');
    setTargetUser('');
    setProblem('');
    setFeature1('');
    setFeature2('');
    setFeature3('');
  };

  return (
    <section id="spec-builder" className="scroll-mt-20">
      <div className="mb-6">
        <p className="text-xs font-medium text-sky-700 mb-1.5">
          القسم الثالث · تطبيق عملي في 60 ثانية
        </p>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
          اكتب وثيقة تطبيقك الأولى بأسلوب المحترفين
        </h2>
        <p className="mt-2 text-base text-slate-600 max-w-2xl">
          طبّق قاعدة المحترفين مباشرة: لخّص فكرتك في مستخدم واحد، مشكلة واحدة، و3 ميزات فقط للنسخة الأولى.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Input Form */}
        <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-base font-bold text-slate-900">مدخلات المشروع</h3>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 rounded-md hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>تفريغ الحقول</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="app-name-input"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                اسم التطبيق
              </label>
              <input
                id="app-name-input"
                type="text"
                value={appName}
                onChange={(e) => setAppName(e.target.value)}
                placeholder="مثال: متابع المصاريف"
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-600 focus:bg-white focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="target-user-input"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                من هو المستخدم الأول؟
              </label>
              <input
                id="target-user-input"
                type="text"
                value={targetUser}
                onChange={(e) => setTargetUser(e.target.value)}
                placeholder="مثال: طلاب الجامعات"
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-600 focus:bg-white focus:outline-none transition-colors"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="problem-input"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              المشكلة الواحدة التي يحلها التطبيق
            </label>
            <input
              id="problem-input"
              type="text"
              value={problem}
              onChange={(e) => setProblem(e.target.value)}
              placeholder="اكتب المشكلة في جملة واحدة واضحة"
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-600 focus:bg-white focus:outline-none transition-colors"
            />
          </div>

          <div className="pt-2 space-y-3">
            <div className="text-xs font-semibold text-slate-700">
              الميزات الثلاث فقط للنسخة الأولى (MVP)
            </div>
            <input
              type="text"
              aria-label="الميزة الأولى"
              value={feature1}
              onChange={(e) => setFeature1(e.target.value)}
              placeholder="1. الميزة الأساسية الأولى"
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-600 focus:bg-white focus:outline-none transition-colors"
            />
            <input
              type="text"
              aria-label="الميزة الثانية"
              value={feature2}
              onChange={(e) => setFeature2(e.target.value)}
              placeholder="2. الميزة المكملة الثانية"
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-600 focus:bg-white focus:outline-none transition-colors"
            />
            <input
              type="text"
              aria-label="الميزة الثالثة"
              value={feature3}
              onChange={(e) => setFeature3(e.target.value)}
              placeholder="3. الميزة الثالثة الضرورية للإطلاق"
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-600 focus:bg-white focus:outline-none transition-colors"
            />
          </div>
        </div>

        {/* Live Output Brief */}
        <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-slate-900 text-slate-100 p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-800">
              <span className="text-sm font-semibold text-white">
                ملخص الخطة الجاهز للتنفيذ
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md bg-sky-600 text-white hover:bg-sky-500 transition-colors whitespace-nowrap shrink-0"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>تم النسخ</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>نسخ الخطة</span>
                  </>
                )}
              </button>
            </div>

            <pre className="mt-4 whitespace-pre-wrap text-sm leading-7 text-slate-200 font-sans">
              {generatedBrief}
            </pre>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-800 text-xs text-slate-400 leading-relaxed">
            نصيحة: انسخ هذا الملخص واجعله مرجعك الوحيد طوال الأسبوع الأول حتى لا تتشتت بميزات جانبية.
          </div>
        </div>
      </div>
    </section>
  );
};
