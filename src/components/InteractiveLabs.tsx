import { useState } from 'react';
import { RotateCcw, CheckCircle2, XCircle } from 'lucide-react';
import {
  calculateBayes,
  calculatePriorityScore,
  classifyPriorityLabel,
  computeTensorStats,
  evaluateAutogradPoly,
} from '../utils/courseMath';
import { useLanguage } from '../i18n/LanguageContext';

/* 1. Interactive Bayes' Theorem Lab (Lecture 5) */
export function BayesLab() {
  const { isEn } = useLanguage();
  const [priorPct, setPriorPct] = useState(1);
  const [sensPct, setSensPct] = useState(90);
  const [fpPct, setFpPct] = useState(5);

  const result = calculateBayes({
    prior: priorPct / 100,
    sensitivity: sensPct / 100,
    falsePositiveRate: fpPct / 100,
  });

  const resetToSlide = () => {
    setPriorPct(1);
    setSensPct(90);
    setFpPct(5);
  };

  return (
    <div className="my-6 p-5 sm:p-6 rounded-2xl border border-[#222E3E] bg-[#111821] space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h4 className="text-base font-bold text-[#E6EDF3]">
            {isEn ? "Bayes' Theorem Calculator + Breakdown" : 'حاسبة نظرية بايز + شجرة الاحتمالات'}
          </h4>
          <p className="text-xs text-[#9BA7B6] mt-0.5">
            {isEn
              ? 'Drag the sliders to see how disease rarity dramatically changes a positive test result!'
              : 'حرّك السلايدرز وشوف إزاي نُدرة المرض بتغيّر نتيجة التحليل الإيجابي!'}
          </p>
        </div>
        <button
          type="button"
          onClick={resetToSlide}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#324256] bg-[#161F2C] text-xs text-[#E6EDF3] hover:border-[#F0A500] transition-colors cursor-pointer whitespace-nowrap"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{isEn ? 'Slide Defaults (1% / 90% / 5%)' : 'أرقام السلايد (1% / 90% / 5%)'}</span>
        </button>
      </div>

      <div className="rounded-xl border border-[#222E3E] bg-[#0D1117] p-4 text-sm leading-relaxed text-[#C4D0DC]">
        {isEn
          ? 'Bayes’ rule updates a prior belief using new evidence. P(A) is the chance before the test, P(B|A) is sensitivity, and P(B|¬A) is the false-positive rate. The posterior P(A|B) equals the true-positive probability divided by all positive-test probability.'
          : 'قاعدة بايز بتحدث الاعتقاد المبدئي حسب دليل جديد: P(A) احتمال الحالة قبل الاختبار، وP(B|A) دقة اكتشاف المرض، وP(B|¬A) احتمال الإيجابي الكاذب عند السليمين. النتيجة النهائية P(A|B) هي احتمال إن الشخص مريض فعلاً وسط كل النتايج الإيجابية.'}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Controls */}
        <div className="lg:col-span-5 space-y-5">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="bayes-prior" className="text-[#E6EDF3] font-medium">
                {isEn ? 'Prior Prevalence P(A)' : 'انتشار المرض قبلياً P(A)'}
              </label>
              <span className="font-mono text-[#F0A500] tabular-nums">{priorPct.toFixed(1)}% ({(priorPct / 100).toFixed(3)})</span>
            </div>
            <input
              id="bayes-prior"
              type="range"
              min={0.5}
              max={50}
              step={0.5}
              value={priorPct}
              onChange={(e) => setPriorPct(Number(e.target.value))}
              className="w-full study-slider"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="bayes-sens" className="text-[#E6EDF3] font-medium">
                {isEn ? 'Sensitivity P(B|A)' : 'دقة كشف المريض P(B|A)'}
              </label>
              <span className="font-mono text-[#38BDF8] tabular-nums">{sensPct}% ({(sensPct / 100).toFixed(2)})</span>
            </div>
            <input
              id="bayes-sens"
              type="range"
              min={50}
              max={100}
              step={1}
              value={sensPct}
              onChange={(e) => setSensPct(Number(e.target.value))}
              className="w-full study-slider"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="bayes-fp" className="text-[#E6EDF3] font-medium">
                {isEn ? 'False Positive Rate P(B|¬A)' : 'الإيجابي الكاذب للسليم P(B|¬A)'}
              </label>
              <span className="font-mono text-[#F87171] tabular-nums">{fpPct}% ({(fpPct / 100).toFixed(2)})</span>
            </div>
            <input
              id="bayes-fp"
              type="range"
              min={1}
              max={30}
              step={1}
              value={fpPct}
              onChange={(e) => setFpPct(Number(e.target.value))}
              className="w-full study-slider"
            />
          </div>
        </div>

        {/* Live Output & Tree */}
        <div className="lg:col-span-7 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-4 rounded-xl bg-[#0D1117] border border-[#222E3E]">
              <div className="text-xs text-[#9BA7B6]">
                {isEn ? 'Marginal Positive P(B)' : 'الاحتمال الكلي للإيجابي P(B)'}
              </div>
              <div className="text-2xl font-mono font-bold text-[#38BDF8] tabular-nums mt-1">
                {result.marginalPositive.toFixed(4)}
              </div>
              <div className="text-[11px] font-mono text-[#9BA7B6] mt-1 tabular-nums" dir="ltr">
                {result.truePositiveJoint.toFixed(4)} + {result.falsePositiveJoint.toFixed(4)}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#0D1117] border border-[#F0A500]/50">
              <div className="text-xs text-[#9BA7B6]">
                {isEn ? 'Posterior P(A|B) — Truly Positive' : 'احتمال إنك مريض فعلاً P(A|B)'}
              </div>
              <div className="text-2xl font-mono font-bold text-[#F0A500] tabular-nums mt-1" data-testid="bayes-posterior">
                {result.posteriorPercent.toFixed(2)}%
              </div>
              <div className="text-[11px] text-[#9BA7B6] mt-1">
                {isEn
                  ? result.posteriorPercent < 30
                    ? 'Most positive tests here are false positives!'
                    : result.posteriorPercent < 70
                    ? 'Moderate probability — follow-up testing advised.'
                    : 'Very high probability of true infection.'
                  : result.posteriorPercent < 30
                  ? 'معظم النتائج الإيجابية هنا كاذبة!'
                  : result.posteriorPercent < 70
                  ? 'نسبة متوسطة — يحتاج فحص إضافي.'
                  : 'احتمال مرتفع جداً للإصابة.'}
              </div>
            </div>
          </div>

          {/* Clean proportional bar showing composition of positive tests */}
          <div className="p-4 rounded-xl bg-[#0D1117] border border-[#222E3E] space-y-2.5">
            <div className="flex items-center justify-between text-xs text-[#9BA7B6]">
              <span>{isEn ? 'Composition of All Positive Tests' : 'مكونات النتائج الإيجابية الكلية'}</span>
              <span className="font-mono tabular-nums" dir="ltr">100% Positive Tests</span>
            </div>
            <div className="w-full h-3.5 rounded-full overflow-hidden flex bg-[#161F2C]">
              <div
                className="h-full bg-[#F0A500] transition-all duration-200"
                style={{ width: `${result.posteriorPercent}%` }}
                aria-label={isEn ? 'True positive' : 'إيجابي حقيقي'}
              />
              <div
                className="h-full bg-[#F87171]/70 transition-all duration-200"
                style={{ width: `${Math.max(0, 100 - result.posteriorPercent)}%` }}
                aria-label={isEn ? 'False positive' : 'إيجابي كاذب'}
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#9BA7B6]">
              <span>
                {isEn ? '● True Positive: ' : '● إيجابي حقيقي (مريض فعلاً): '}
                <strong className="font-mono text-[#F0A500] tabular-nums">{result.posteriorPercent.toFixed(1)}%</strong>
              </span>
              <span>
                {isEn ? '● False Positive: ' : '● إيجابي كاذب (سليم وغلط): '}
                <strong className="font-mono text-[#F87171] tabular-nums">{(100 - result.posteriorPercent).toFixed(1)}%</strong>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 2. Interactive Alert Priority Heuristic Lab (Lecture 4) */
const PRIORITY_PRESETS = [
  { id: 'A-103', labelAr: 'A-103 (ثغرة حرجة)', labelEn: 'A-103 (Critical Vuln)', values: { severity: 5, exposure: 5, confidence: 5, timeSensitivity: 5 } },
  { id: 'A-101', labelAr: 'A-101 (حساب صلاحيات)', labelEn: 'A-101 (Privileged Acct)', values: { severity: 4, exposure: 4, confidence: 4, timeSensitivity: 4 } },
  { id: 'A-104', labelAr: 'A-104 (هوية/متكرر)', labelEn: 'A-104 (Identity/Repeated)', values: { severity: 4, exposure: 4, confidence: 3, timeSensitivity: 4 } },
  { id: 'A-102', labelAr: 'A-102 (Access Denied)', labelEn: 'A-102 (Access Denied)', values: { severity: 1, exposure: 2, confidence: 2, timeSensitivity: 3 } },
];

export function PriorityLab() {
  const { isEn } = useLanguage();
  const [s, setS] = useState(4);
  const [e, setE] = useState(4);
  const [c, setC] = useState(4);
  const [t, setT] = useState(4);

  const score = calculatePriorityScore({ severity: s, exposure: e, confidence: c, timeSensitivity: t });
  const tier = classifyPriorityLabel(score);

  const tierStyle: Record<typeof tier.tier, string> = {
    critical: 'border-[#F87171]/60 text-[#F87171]',
    high: 'border-[#F0A500]/60 text-[#F0A500]',
    medium: 'border-[#38BDF8]/60 text-[#38BDF8]',
    low: 'border-[#34D399]/60 text-[#34D399]',
  };

  return (
    <div className="my-6 p-5 sm:p-6 rounded-2xl border border-[#222E3E] bg-[#111821] space-y-5">
      <div className="space-y-2">
        <h4 className="text-base font-bold text-[#E6EDF3]">
          {isEn ? 'Security Alert Priority Calculator' : 'حاسبة أولوية التنبيهات الأمنية'}
        </h4>
        <p className="text-xs text-[#9BA7B6]">
          {isEn
            ? 'Pick a preset from the university case study or adjust scores (1–5) to inspect P.'
            : 'اختار تنبيه جاهز من دراسة حالة الجامعة أو عدّل القيم (1–5) وشوف النتيجة.'}
        </p>
        <p className="text-sm leading-relaxed text-[#C4D0DC] rounded-xl border border-[#222E3E] bg-[#0D1117] p-4">
          {isEn
            ? 'The score combines four factors: severity measures damage, exposure measures vulnerability, confidence measures evidence quality, and time sensitivity measures urgency. The weighted formula gives higher severity and exposure the largest influence.'
            : 'الدرجة بتجمع أربع عوامل: الخطورة وبتقيس حجم الضرر، والتعرض وبيشير لمدى قابلية الاستغلال، والثقة وبتقيس قوة الدليل، وحساسية الوقت وبتقيس الاستعجال. المعادلة الموزونة بتدي الخطورة والتعرض أعلى تأثير.'}
        </p>
        <div className="flex flex-wrap gap-2 pt-1">
          {PRIORITY_PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setS(p.values.severity);
                setE(p.values.exposure);
                setC(p.values.confidence);
                setT(p.values.timeSensitivity);
              }}
              className="px-3 py-1.5 rounded-lg border border-[#324256] bg-[#161F2C] text-xs text-[#E6EDF3] hover:border-[#F0A500] transition-colors cursor-pointer whitespace-nowrap"
            >
              {isEn ? p.labelEn : p.labelAr}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7 space-y-4">
          {[
            { id: 'prio-s', label: isEn ? 'S — Severity (weight 40%)' : 'S — الخطورة (Severity · وزن 40%)', val: s, set: setS },
            { id: 'prio-e', label: isEn ? 'E — Exposure / Asset Criticality (25%)' : 'E — أهمية الأصل والتعرض (Exposure · وزن 25%)', val: e, set: setE },
            { id: 'prio-c', label: isEn ? 'C — Evidence Confidence (20%)' : 'C — ثقة الدليل (Confidence · وزن 20%)', val: c, set: setC },
            { id: 'prio-t', label: isEn ? 'T — Time Sensitivity (15%)' : 'T — حساسية الوقت (Time · وزن 15%)', val: t, set: setT },
          ].map((item) => (
            <div key={item.id} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor={item.id} className="text-[#E6EDF3] font-medium">{item.label}</label>
                <span className="font-mono text-[#38BDF8] tabular-nums">{item.val} / 5</span>
              </div>
              <input
                id={item.id}
                type="range"
                min={1}
                max={5}
                step={1}
                value={item.val}
                onChange={(ev) => item.set(Number(ev.target.value))}
                className="w-full study-slider"
              />
            </div>
          ))}
        </div>

        <div className={`lg:col-span-5 p-5 rounded-xl bg-[#0D1117] border text-center space-y-2 ${tierStyle[tier.tier]}`}>
          <div className="text-xs text-[#9BA7B6]">{isEn ? 'Final Priority Score P' : 'الدرجة النهائية P'}</div>
          <div className="text-4xl font-mono font-bold tabular-nums" data-testid="priority-score">
            {score.toFixed(2)}
          </div>
          <div className="text-sm font-semibold">
            {isEn ? tier.english : `${tier.label} · ${tier.english}`}
          </div>
          <div className="pt-2 border-t border-[#222E3E] text-[11px] font-mono text-[#9BA7B6] tabular-nums" dir="ltr">
            0.40({s}) + 0.25({e}) + 0.20({c}) + 0.15({t})
          </div>
        </div>
      </div>
    </div>
  );
}

/* 3. Interactive ML Type Practice (Lecture 7, Slide 42) */
const ML_PRACTICE_ITEMS = [
  {
    id: 'A',
    promptAr: 'توقع هل الإيميل ده Spam ولا سليم (Legitimate).',
    promptEn: 'Predict whether an email is Spam or Legitimate.',
    answer: 'Classification',
    hintAr: 'Supervised · فئة منفصلة (Spam/Not).',
    hintEn: 'Supervised · discrete class label (Spam / Not Spam).',
  },
  {
    id: 'B',
    promptAr: 'تقدير استهلاك الكهرباء الأسبوع الجاي بالكيلووات.',
    promptEn: 'Estimate next week’s electricity usage in kWh.',
    answer: 'Regression',
    hintAr: 'Supervised · كمية رقمية مستمرة.',
    hintEn: 'Supervised · continuous numeric quantity.',
  },
  {
    id: 'C',
    promptAr: 'تجميع أجهزة الشبكة حسب تشابه أنماط الترافيك بدون أي Labels.',
    promptEn: 'Group network devices with similar traffic patterns without labels.',
    answer: 'Clustering',
    hintAr: 'Unsupervised · تجميع بدون إجابات.',
    hintEn: 'Unsupervised · grouping without target labels.',
  },
  {
    id: 'D',
    promptAr: 'ضغط 40 خاصية لترافيك الشبكة إلى بُعدين (2D) عشان نرسمهم.',
    promptEn: 'Compress 40 network-traffic features down to 2D for plotting.',
    answer: 'Dim. Reduction (PCA)',
    hintAr: 'Unsupervised · تقليل أبعاد.',
    hintEn: 'Unsupervised · dimensionality reduction.',
  },
  {
    id: 'E',
    promptAr: 'اكتشاف محاولات تسجيل دخول غير طبيعية لمراجعة الأمن.',
    promptEn: 'Flag unusual login attempts for security review.',
    answer: 'Anomaly Detection',
    hintAr: 'Unsupervised · كشف شذوذ.',
    hintEn: 'Unsupervised · spotting rare/abnormal events.',
  },
];

const ML_CHOICES = ['Classification', 'Regression', 'Clustering', 'Dim. Reduction (PCA)', 'Anomaly Detection'];

export function MlClassifierPractice() {
  const { isEn } = useLanguage();
  const [picks, setPicks] = useState<Record<string, string>>({});

  return (
    <div className="my-6 p-5 sm:p-6 rounded-2xl border border-[#222E3E] bg-[#111821] space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h4 className="text-base font-bold text-[#E6EDF3]">
            {isEn ? 'In-Class Practice (A–E): Pick the Right ML Type' : 'تمرين عملي (A–E): اختار نوع التعلم المناسب'}
          </h4>
          <p className="text-xs text-[#9BA7B6] mt-0.5">
            {isEn
              ? 'Official scenarios from Lecture 7 — click the matching ML task for each prompt.'
              : 'أسئلة الكلاس الرسمية من المحاضرة 7 — اضغط على الاختيار الصح لكل مسألة.'}
          </p>
        </div>
        {Object.keys(picks).length > 0 && (
          <button
            type="button"
            onClick={() => setPicks({})}
            className="text-xs text-[#9BA7B6] hover:text-[#E6EDF3] cursor-pointer whitespace-nowrap"
          >
            {isEn ? 'Reset Practice' : 'إعادة التمرين'}
          </button>
        )}
      </div>

      <div className="divide-y divide-[#222E3E]">
        {ML_PRACTICE_ITEMS.map((item) => {
          const picked = picks[item.id];
          const isCorrect = picked === item.answer;
          return (
            <div key={item.id} className="py-4 space-y-2.5">
              <div className="flex items-start justify-between gap-3">
                <p className="text-sm font-medium text-[#E6EDF3]">
                  <span className={`font-mono text-[#F0A500] ${isEn ? 'mr-2' : 'ml-2'}`}>{item.id}.</span>
                  {isEn ? item.promptEn : item.promptAr}
                </p>
                {picked && (
                  <span className={`inline-flex items-center gap-1 text-xs shrink-0 ${isCorrect ? 'text-[#34D399]' : 'text-[#F87171]'}`}>
                    {isCorrect ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                    <span>{isCorrect ? (isEn ? 'Correct!' : 'صح!') : (isEn ? 'Try again' : 'جرّب تاني')}</span>
                  </span>
                )}
              </div>
              <div className="flex flex-wrap gap-2" dir="ltr">
                {ML_CHOICES.map((ch) => {
                  const active = picked === ch;
                  const stateClass = active
                    ? ch === item.answer
                      ? 'bg-[#34D399]/15 border-[#34D399] text-[#34D399]'
                      : 'bg-[#F87171]/15 border-[#F87171] text-[#F87171]'
                    : 'bg-[#161F2C] border-[#222E3E] text-[#9BA7B6] hover:text-[#E6EDF3] hover:border-[#324256]';
                  return (
                    <button
                      key={ch}
                      type="button"
                      onClick={() => setPicks((prev) => ({ ...prev, [item.id]: ch }))}
                      className={`px-3 py-1.5 rounded-lg border text-xs font-mono transition-colors cursor-pointer whitespace-nowrap ${stateClass}`}
                    >
                      {ch}
                    </button>
                  );
                })}
              </div>
              {picked && (
                <p className="text-xs text-[#9BA7B6]">
                  {isEn ? `Note: ${item.hintEn}` : `التوضيح: ${item.hintAr}`}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* 4. Interactive Autograd & 3x3 Tensor Explorer (Lecture 8) */
export function AutogradTensorLab() {
  const { isEn } = useLanguage();
  const [mode, setMode] = useState<'lec_example' | 'student_activity'>('lec_example');
  const [x, setX] = useState(2);

  const auto = evaluateAutogradPoly(x, mode);
  const stats = computeTensorStats([
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
  ]);

  return (
    <div className="my-6 p-5 sm:p-6 rounded-2xl border border-[#222E3E] bg-[#111821] space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h4 className="text-base font-bold text-[#E6EDF3]">
            {isEn ? 'Interactive Autograd & 3×3 Tensor Lab' : 'مختبر Autograd التفاعلي + نشاط الـ Tensor (3×3)'}
          </h4>
          <p className="text-xs text-[#9BA7B6] mt-0.5">
            {isEn
              ? 'Change x to see the forward pass and gradient computed immediately.'
              : 'جرّب تغيّر قيمة x وشوف الـ Forward Pass والـ Gradient بيتحسبوا فوراً.'}
          </p>
        </div>
        <div className="flex items-center gap-1 p-1 rounded-lg bg-[#0D1117] border border-[#222E3E]" dir="ltr">
          <button
            type="button"
            onClick={() => {
              setMode('lec_example');
              setX(2);
            }}
            className={`px-3 py-1.5 rounded-md text-xs font-mono transition-colors cursor-pointer whitespace-nowrap ${
              mode === 'lec_example' ? 'bg-[#161F2C] text-[#F0A500]' : 'text-[#9BA7B6] hover:text-[#E6EDF3]'
            }`}
          >
            y = x² + 3
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('student_activity');
              setX(5);
            }}
            className={`px-3 py-1.5 rounded-md text-xs font-mono transition-colors cursor-pointer whitespace-nowrap ${
              mode === 'student_activity' ? 'bg-[#161F2C] text-[#F0A500]' : 'text-[#9BA7B6] hover:text-[#E6EDF3]'
            }`}
          >
            y = 3x² + 2x
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-[#222E3E] bg-[#0D1117] p-4 text-sm leading-relaxed text-[#C4D0DC]">
        {isEn
          ? 'Forward pass evaluates the formula and produces y. Backward pass calls y.backward(), traverses the operations in reverse, and applies the chain rule to calculate x.grad. A tensor stores a multidimensional array; shape describes its dimensions and ndim counts those dimensions.'
          : 'Forward Pass بيحسب المعادلة وينتج y. أما Backward Pass فبيشغّل y.backward() ويرجع عكس العمليات ويطبق قاعدة السلسلة عشان يحسب x.grad. الـ Tensor عبارة عن مصفوفة متعددة الأبعاد؛ الـ shape بيقول أبعادها والـ ndim بيعد الأبعاد دي.'}
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs">
          <label htmlFor="autograd-x" className="text-[#E6EDF3] font-medium">
            {isEn ? 'Input Value x (requires_grad=True)' : 'قيمة المدخل x (requires_grad=True)'}
          </label>
          <span className="font-mono text-[#38BDF8] tabular-nums" dir="ltr">x = {x}</span>
        </div>
        <input
          id="autograd-x"
          type="range"
          min={-5}
          max={10}
          step={0.5}
          value={x}
          onChange={(e) => setX(Number(e.target.value))}
          className="w-full study-slider"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3" dir="ltr">
        <div className="p-4 rounded-xl bg-[#0D1117] border border-[#222E3E]">
          <div className="text-[11px] font-mono text-[#9BA7B6]">Forward: {auto.equation}</div>
          <div className="text-2xl font-mono font-bold text-[#38BDF8] tabular-nums mt-1" data-testid="autograd-y">
            y = {auto.y}
          </div>
          <div className="text-[11px] font-mono text-[#6E7B8B] mt-1">{auto.intermediate}</div>
        </div>

        <div className="p-4 rounded-xl bg-[#0D1117] border border-[#F0A500]/50">
          <div className="text-[11px] font-mono text-[#9BA7B6]">Backward: {auto.derivativeFormula}</div>
          <div className="text-2xl font-mono font-bold text-[#F0A500] tabular-nums mt-1" data-testid="autograd-grad">
            x.grad = {auto.gradient}
          </div>
          <div className="text-[11px] font-mono text-[#6E7B8B] mt-1">after y.backward()</div>
        </div>

        <div className="p-4 rounded-xl bg-[#0D1117] border border-[#222E3E]">
          <div className="text-[11px] font-mono text-[#9BA7B6]">Student Activity 3×3 (1..9)</div>
          <div className="text-xs font-mono text-[#E6EDF3] mt-1.5 space-y-1 tabular-nums">
            <div>shape: [{stats.shape.join(', ')}] · ndim: {stats.ndim}</div>
            <div>row_sums: [{stats.rowSums.join(', ')}]</div>
            <div>mean: <span className="text-[#34D399] font-semibold">{stats.mean}</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}
