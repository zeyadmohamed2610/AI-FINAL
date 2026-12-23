import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, RotateCcw, Film, ArrowLeft, ArrowRight } from 'lucide-react';
import {
  MOTION_FPS,
  MOTION_TOTAL_FRAMES,
  computeAutogradTimelineValues,
  computeBayesTimelineValues,
  formatTimecode,
  getActiveAgentStage,
  getActiveStripsStep,
  getSegmentProgress,
  normalizeFrameProgress,
} from '../utils/motionMath';
import { SPRING_SNAPPY, EASE_EDITORIAL } from './MotionPrimitives';
import { useLanguage } from '../i18n/LanguageContext';

type CompositionId = 'agent' | 'strips' | 'bayes' | 'autograd';

interface CompMeta {
  id: CompositionId;
  label: string;
  labelEn: string;
  lec: string;
  title: string;
  titleEn: string;
  caption: string;
  captionEn: string;
  explanation: string;
  explanationEn: string;
}

const COMPOSITIONS: CompMeta[] = [
  {
    id: 'agent',
    label: 'حلقة الوكيل الذكي',
    labelEn: 'Agent Loop',
    lec: 'Lec 1–2',
    title: 'إزاي أي AI System بيفكّر ويتصرف في لوب؟',
    titleEn: 'How does an AI system perceive and act in a loop?',
    caption: 'الوكيل بيحس بالبيئة (Sense)، يحلل (Reason)، ياخد قرار (Act)، ويطوّر نفسه بالتغذية الراجعة (Feedback).',
    captionEn: 'An agent senses its environment, reasons over inputs, acts to achieve a goal, and improves via feedback.',
    explanation: 'الاستشعار يجمع بيانات البيئة، والتحليل يحوّلها لمعلومة، والتنفيذ ينفذ فعلًا واحدًا، والتغذية الراجعة تقارن النتيجة بالهدف لتتحسن الخطوات القادمة.',
    explanationEn: 'Sensing gathers environment data, reasoning turns it into a decision, acting executes one action, and feedback compares the result with the goal so future steps improve.',
  },
  {
    id: 'strips',
    label: 'التخطيط و STRIPS',
    labelEn: 'Planning & STRIPS',
    lec: 'Lec 4',
    title: 'ترتيب الأكشنز مهم جداً — Pre / Add / Del',
    titleEn: 'Why action order matters — Pre / Add / Del',
    caption: 'متقدرش تنفذ Escalate أو Document قبل ما ValidateLogs تتحقق كـ Precondition في الحالة s₁.',
    captionEn: 'You cannot run Escalate or Document until ValidateLogs establishes its precondition in state s₁.',
    explanation: 'Precondition هي الشروط قبل الفعل، Add تضيف حقائق بعد نجاحه، وDel تحذف حقائق قديمة. الخطة صالحة فقط إذا كل فعل متنفذ في حالة تحقق شروطه ويصل للأهداف.',
    explanationEn: 'A precondition must hold before an action. Add creates new facts after success, while Del removes old facts. A plan is valid only when every action is applicable and the result satisfies the goal.',
  },
  {
    id: 'bayes',
    label: 'تحديث بايز',
    labelEn: 'Bayes Update',
    lec: 'Lec 5',
    title: 'ليه نتيجة 90% خادعة في المرض النادر؟',
    titleEn: 'Why is 90% accuracy misleading for a rare disease?',
    caption: 'بعد ما نحسب P(B) = 0.0585 بالمعادلة المظبوطة، الاحتمال الحقيقي بيطلع 15.38% مش 90%.',
    captionEn: 'After computing P(B) = 0.0585 accurately, the real posterior probability is 15.38%, not 90%.',
    explanation: 'نبدأ بمعتقد مسبق P(A)، نضربه في دقة كشف المرض، ونقسم على احتمال الحصول على نتيجة إيجابية من كل الحالات. لذلك نادرًا ما يكون أي نتيجة إيجابية بعدها معناها المرض أكيد.',
    explanationEn: 'We start with prior belief P(A), combine it with test sensitivity, and divide by the total probability of a positive result. This prevents a test from being interpreted without the disease prevalence.',
  },
  {
    id: 'autograd',
    label: 'Autograd & Backprop',
    labelEn: 'Autograd & Backprop',
    lec: 'Lec 8',
    title: 'إزاي PyTorch بيحسب المشتقة لوحده؟',
    titleEn: 'How does PyTorch compute derivatives automatically?',
    caption: 'Forward pass بيحسب y = x² + 3 = 7، وبعدها backward() بترجع المشتقة dy/dx = 2x = 4.',
    captionEn: 'The forward pass computes y = x² + 3 = 7, then backward() propagates dy/dx = 2x = 4.',
    explanation: 'PyTorch يبني Computational Graph أثناء الحساب الأمامي، وبعد y.backward() يمشي بالعكس ويطبق قاعدة السلسلة لكل عملية، فيخزن مقدار تأثير x في x.grad.',
    explanationEn: 'PyTorch builds a computational graph during the forward pass, then y.backward() traverses it in reverse, applies the chain rule, and stores the result of how x affects y in x.grad.',
  },
];

const AGENT_STAGES = [
  { key: 'Sensing', ar: 'الاستشعار', descAr: 'كاميرات · سينسورز · لوجز', descEn: 'Cameras · sensors · logs', color: '#34D399' },
  { key: 'Reasoning', ar: 'التحليل', descAr: 'قواعد · احتمالات · شبكات', descEn: 'Rules · probability · networks', color: '#38BDF8' },
  { key: 'Acting', ar: 'التنفيذ', descAr: 'رد · حركة روبوت · حجب IP', descEn: 'Response · robotics · block IP', color: '#F0A500' },
  { key: 'Feedback', ar: 'التعلم', descAr: 'تعديل الأوزان من النتيجة', descEn: 'Adjust weights from outcome', color: '#A78BFA' },
];

const STRIPS_STEPS = [
  { id: 's0', titleAr: 'الحالة الأولية s₀', titleEn: 'Initial State s₀', sub: 'Alert detected · logs unvalidated', badge: 'Start', color: '#9BA7B6' },
  { id: 'a1', titleAr: 'ValidateLogs', titleEn: 'ValidateLogs', sub: 'Pre: AlertExists → Add: Validated', badge: 'Action 1', color: '#38BDF8' },
  { id: 'a2', titleAr: 'Investigate', titleEn: 'Investigate', sub: 'Pre: Validated → Add: Investigated', badge: 'Action 2', color: '#A78BFA' },
  { id: 'a3', titleAr: 'Document', titleEn: 'Document', sub: 'Pre: Investigated → Add: Recorded', badge: 'Action 3', color: '#F0A500' },
  { id: 'G', titleAr: 'الهدف G اتحقق', titleEn: 'Goal G Satisfied', sub: 'Outcome justified & logged', badge: 'Goal', color: '#34D399' },
];

interface MotionExplainerProps {
  initialComp?: CompositionId;
}

export function MotionExplainer({ initialComp = 'agent' }: MotionExplainerProps) {
  const { isEn } = useLanguage();
  const [compId, setCompId] = useState<CompositionId>(initialComp);
  const [frame, setFrame] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState<0.75 | 1 | 1.5>(1);

  const activeComp = COMPOSITIONS.find((c) => c.id === compId) ?? COMPOSITIONS[0];
  const progress = normalizeFrameProgress(frame, MOTION_TOTAL_FRAMES);

  const switchComp = useCallback((id: CompositionId) => {
    setCompId(id);
    setFrame(0);
    setPlaying(true);
  }, []);

  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();

    const step = (now: number) => {
      const dt = Math.max(0, Math.min(0.1, (now - last) / 1000));
      last = now;
      setFrame((prev) => {
        const next = prev + dt * MOTION_FPS * speed;
        return next >= MOTION_TOTAL_FRAMES ? 0 : next;
      });
      raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [playing, speed]);

  const roundedFrame = Math.max(0, Math.min(MOTION_TOTAL_FRAMES, Math.floor(frame)));

  return (
    <div
      data-testid="motion-explainer"
      className="rounded-2xl border border-[#222E3E] bg-[#0D1219] overflow-hidden shadow-2xl"
    >
      {/* Top Studio Header Bar */}
      <div className="px-4 sm:px-6 py-3.5 border-b border-[#222E3E] bg-[#111821] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-sm">
          <Film className="w-4 h-4 text-[#F0A500] shrink-0" />
          <span className="font-bold text-[#E6EDF3]">
            {isEn ? 'Interactive AI Concept Explainer' : 'شرح مفاهيم الذكاء الاصطناعي التفاعلي'}
          </span>
          <span className="hidden sm:inline text-xs font-mono text-[#6E7B8B]" dir="ltr">Step-by-step Timeline</span>
        </div>

        {/* Composition Tabs with shared layoutId indicator */}
        <div className="flex flex-wrap items-center gap-1" role="tablist" aria-label={isEn ? 'Motion scenes' : 'مشاهد الموشن جرافيك'}>
          {COMPOSITIONS.map((c) => {
            const active = compId === c.id;
            return (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => switchComp(c.id)}
                className={`relative px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer whitespace-nowrap transition-colors ${
                  active ? 'text-[#0B0F14]' : 'text-[#9BA7B6] hover:text-[#E6EDF3]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="motion-comp-pill"
                    transition={SPRING_SNAPPY}
                    className="absolute inset-0 rounded-lg bg-[#F0A500]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{isEn ? c.labelEn : c.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Stage Area (16:9-ish kinetic canvas) */}
      <div className="relative min-h-[300px] sm:min-h-[340px] p-5 sm:p-8 flex flex-col justify-between bg-[radial-gradient(ellipse_at_top,_rgba(56,189,248,0.08),_transparent_62%)]">
        {/* Top stage subtitle */}
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
          <div className="space-y-0.5">
            <span className="text-[11px] font-mono text-[#F0A500]" dir="ltr">{activeComp.lec}</span>
            <h3 className="text-lg sm:text-xl font-bold text-[#E6EDF3]">
              {isEn ? activeComp.titleEn : activeComp.title}
            </h3>
          </div>
          <span
            data-testid="motion-frame-readout"
            className="text-xs font-mono text-[#9BA7B6] tabular-nums bg-[#111821] px-2.5 py-1 rounded-md border border-[#222E3E]"
            dir="ltr"
          >
            {formatTimecode(roundedFrame)} / {formatTimecode(MOTION_TOTAL_FRAMES)} · F{roundedFrame}
          </span>
        </div>

        {/* Dynamic Composition Canvas */}
        <AnimatePresence mode="wait">
          <motion.div
            key={compId}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
            className="my-auto py-3"
          >
            {compId === 'agent' && <AgentLoopStage progress={progress} />}
            {compId === 'strips' && <StripsStage progress={progress} />}
            {compId === 'bayes' && <BayesStage progress={progress} />}
            {compId === 'autograd' && <AutogradStage progress={progress} />}
          </motion.div>
        </AnimatePresence>

        {/* Bottom kinetic caption */}
        <p className="mt-4 text-xs sm:text-sm text-[#9BA7B6] leading-relaxed border-t border-[#222E3E]/80 pt-3">
          {isEn ? activeComp.captionEn : activeComp.caption}
        </p>
        <p className="mt-2 text-sm text-[#C4D0DC] leading-relaxed">
          {isEn ? activeComp.explanationEn : activeComp.explanation}
        </p>
      </div>

      {/* Remotion-Style Transport Bar */}
      <div className="px-4 sm:px-6 py-3.5 border-t border-[#222E3E] bg-[#111821] flex flex-col sm:flex-row items-center gap-3">
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setPlaying((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#F0A500] text-[#0B0F14] font-semibold text-xs hover:bg-[#F5B426] cursor-pointer whitespace-nowrap"
            aria-label={
              playing
                ? isEn ? 'Pause explainer' : 'إيقاف الفيديو التوضيحي'
                : isEn ? 'Play explainer' : 'تشغيل الفيديو التوضيحي'
            }
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{playing ? (isEn ? 'Pause' : 'إيقاف') : (isEn ? 'Play' : 'تشغيل')}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setFrame(0);
              setPlaying(true);
            }}
            className="p-1.5 rounded-lg border border-[#324256] bg-[#161F2C] text-[#9BA7B6] hover:text-[#E6EDF3] cursor-pointer"
            aria-label={isEn ? 'Restart scene' : 'إعادة المشهد من البداية'}
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Scrubber */}
        <div className="flex-1 w-full flex items-center gap-3">
          <input
            type="range"
            min={0}
            max={MOTION_TOTAL_FRAMES}
            step={1}
            value={roundedFrame}
            onChange={(e) => {
              setPlaying(false);
              setFrame(Number(e.target.value));
            }}
            className="study-slider w-full"
            aria-label={isEn ? 'Timeline scrubber' : 'شريط تقديم المشهد'}
          />
        </div>

        {/* Speed Selector */}
        <div className="flex items-center gap-1 shrink-0" dir="ltr">
          {([0.75, 1, 1.5] as const).map((sp) => (
            <button
              key={sp}
              type="button"
              onClick={() => setSpeed(sp)}
              className={`px-2 py-1 rounded text-[11px] font-mono cursor-pointer border ${
                speed === sp
                  ? 'border-[#38BDF8] bg-[#38BDF8]/15 text-[#38BDF8]'
                  : 'border-[#222E3E] bg-[#161F2C] text-[#9BA7B6] hover:text-[#E6EDF3]'
              }`}
            >
              {sp}x
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function AgentLoopStage({ progress }: { progress: number }) {
  const { isEn } = useLanguage();
  const activeIdx = getActiveAgentStage(progress);
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {AGENT_STAGES.map((st, idx) => {
          const isCurrent = idx === activeIdx;
          const isReached = idx <= activeIdx;
          return (
            <div
              key={st.key}
              className="rounded-xl p-4 border transition-all duration-300"
              style={{
                borderColor: isCurrent ? st.color : isReached ? `${st.color}55` : '#222E3E',
                backgroundColor: isCurrent ? `${st.color}16` : '#111821',
                transform: isCurrent ? 'translateY(-4px) scale(1.02)' : 'translateY(0) scale(1)',
              }}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-[11px] font-semibold" style={{ color: st.color }} dir="ltr">
                  0{idx + 1} · {st.key}
                </span>
              </div>
              <div className="text-base font-bold text-[#E6EDF3]">{isEn ? st.key : st.ar}</div>
              <div className="text-xs text-[#9BA7B6] mt-1">{isEn ? st.descEn : st.descAr}</div>
            </div>
          );
        })}
      </div>

      {/* Continuous kinetic loop bar */}
      <div className="h-2 rounded-full bg-[#161F2C] overflow-hidden border border-[#222E3E]">
        <div
          className="h-full rounded-full transition-none"
          style={{
            width: `${Math.max(3, progress * 100)}%`,
            background: 'linear-gradient(90deg, #34D399, #38BDF8, #F0A500, #A78BFA)',
          }}
        />
      </div>
    </div>
  );
}

function StripsStage({ progress }: { progress: number }) {
  const { isEn } = useLanguage();
  const stepIdx = getActiveStripsStep(progress);
  const StepArrow = isEn ? ArrowRight : ArrowLeft;
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5 items-stretch">
        {STRIPS_STEPS.map((step, i) => {
          const isCurrent = i === stepIdx;
          const isDone = i < stepIdx;
          return (
            <div key={step.id} className="relative flex items-center">
              <div
                className="w-full h-full rounded-xl p-3.5 border transition-all duration-300 flex flex-col justify-between"
                style={{
                  borderColor: isCurrent ? step.color : isDone ? '#34D39966' : '#222E3E',
                  backgroundColor: isCurrent ? `${step.color}18` : '#111821',
                  opacity: i <= stepIdx + 1 ? 1 : 0.45,
                  transform: isCurrent ? 'scale(1.03)' : 'scale(1)',
                }}
              >
                <div className="flex items-center justify-between text-[11px] font-mono mb-1.5" dir="ltr">
                  <span style={{ color: step.color }}>{step.id}</span>
                  <span className="text-[#6E7B8B]">{isDone ? '✓' : step.badge}</span>
                </div>
                <div className="text-sm font-bold text-[#E6EDF3] leading-snug">
                  {isEn ? step.titleEn : step.titleAr}
                </div>
                <div className="text-[11px] font-mono text-[#9BA7B6] mt-1.5 leading-relaxed" dir="ltr">
                  {step.sub}
                </div>
              </div>
              {i < STRIPS_STEPS.length - 1 && (
                <StepArrow className="hidden sm:block w-3.5 h-3.5 text-[#324256] shrink-0 mx-0.5" />
              )}
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-[#9BA7B6]" dir="ltr">
        <span className="px-2.5 py-1 rounded bg-[#161F2C] border border-[#222E3E]">
          s&apos; = (s − Del(a)) ∪ Add(a)
        </span>
        <span className="text-[#38BDF8]">
          {stepIdx === 0 && 'Pre(ValidateLogs) = AlertExists ⊆ s₀'}
          {stepIdx === 1 && 'Executing a₁ → Validated added!'}
          {stepIdx === 2 && 'Executing a₂ → Investigated added!'}
          {stepIdx === 3 && 'Executing a₃ → Outcome recorded!'}
          {stepIdx === 4 && 'G ⊆ s₃ ✓ Plan Valid!'}
        </span>
      </div>
    </div>
  );
}

function BayesStage({ progress }: { progress: number }) {
  const { isEn } = useLanguage();
  const b = computeBayesTimelineValues(progress);
  const trapReveal = getSegmentProgress(progress, 0.46, 0.72);

  return (
    <div className="space-y-4">
      <div className="space-y-3">
        <KineticBar
          label={isEn ? 'Prior P(A) — Disease Prevalence' : 'الاحتمال المبدئي P(A) — انتشار المرض'}
          valueText={`${b.priorPct.toFixed(2)}%`}
          pct={Math.max(1.5, b.priorPct)}
          color="#9BA7B6"
        />
        <KineticBar
          label={isEn ? 'Marginal Positive P(B) — Exact Calculation' : 'إجمالي الإيجابيات P(B) — الحساب الدقيق'}
          valueText={`${b.marginalPct.toFixed(2)}%`}
          pct={Math.max(1.5, b.marginalPct)}
          color="#38BDF8"
        />
        <KineticBar
          label={isEn ? 'True Posterior P(A|B) — Updated Belief' : 'النتيجة الصح P(A|B) — بعد التحديث'}
          valueText={`${b.posteriorPct.toFixed(2)}%`}
          pct={Math.max(1.5, b.posteriorPct)}
          color="#34D399"
          highlight
        />
        <KineticBar
          label={isEn ? 'Common Trap (Test Accuracy Ignoring Base Rate)' : 'الفخ الشائع (دقة الاختبار فقط بدون Base Rate)'}
          valueText={`${Math.round(b.naiveTrapPct * trapReveal)}%`}
          pct={Math.max(1.5, b.naiveTrapPct * trapReveal)}
          color="#F87171"
          dashed
        />
      </div>

      <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#C4D0DC]" dir="ltr">
        <span>P(A|B) = (0.90 × 0.01) / 0.0585</span>
        <span className="text-[#34D399] font-bold">≈ 15.38% (Slide 12 Exact)</span>
      </div>
    </div>
  );
}

function KineticBar({
  label,
  valueText,
  pct,
  color,
  highlight = false,
  dashed = false,
}: {
  label: string;
  valueText: string;
  pct: number;
  color: string;
  highlight?: boolean;
  dashed?: boolean;
}) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-xs gap-3">
        <span className={highlight ? 'font-bold text-[#E6EDF3]' : 'text-[#9BA7B6]'}>{label}</span>
        <span className="font-mono font-bold tabular-nums shrink-0" style={{ color }} dir="ltr">
          {valueText}
        </span>
      </div>
      <div
        className={`h-4 rounded-lg bg-[#161F2C] overflow-hidden ${
          dashed ? 'border border-dashed border-[#F87171]/50' : 'border border-[#222E3E]'
        }`}
      >
        <div
          className="h-full rounded-md"
          style={{
            width: `${Math.min(100, pct)}%`,
            backgroundColor: color,
            opacity: dashed ? 0.45 : 0.92,
          }}
        />
      </div>
    </div>
  );
}

function AutogradStage({ progress }: { progress: number }) {
  const ag = computeAutogradTimelineValues(progress);
  const nodes = [
    { top: 'x = 2', sub: 'requires_grad=True', color: '#34D399', grad: 'x.grad = 4' },
    { top: 'x² = 4', sub: 'PowBackward', color: '#38BDF8', grad: 'd/d(x²) = 1' },
    { top: '+ 3', sub: 'AddBackward', color: '#A78BFA', grad: 'd/d(+3) = 1' },
    { top: 'y = 7', sub: 'Scalar Output', color: '#F0A500', grad: 'dy/dy = 1' },
  ];

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between text-xs font-medium">
        <span className="text-[#38BDF8]">
          → Forward Pass ({Math.round(ag.forwardPct * 100)}%)
        </span>
        <span className="font-mono text-[#E6EDF3]" dir="ltr">
          {ag.phase === 'forward' ? 'Building graph...' : ag.phase === 'backward' ? 'Running y.backward()' : 'Gradients ready ✓'}
        </span>
        <span className="text-[#F0A500]">
          ← Backward ({Math.round(ag.backwardPct * 100)}%)
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3" dir="ltr">
        {nodes.map((node, i) => {
          const fLit = ag.forwardPct >= i / 3.4;
          const bLit = ag.backwardPct >= (3 - i) / 3.4;
          return (
            <div
              key={node.top}
              className="rounded-xl p-4 border text-center transition-all duration-300"
              style={{
                borderColor: bLit ? '#F0A500' : fLit ? node.color : '#222E3E',
                backgroundColor: bLit ? 'rgba(240, 165, 0, 0.12)' : fLit ? `${node.color}14` : '#111821',
                transform: bLit || (fLit && ag.phase === 'forward') ? 'translateY(-3px)' : 'none',
              }}
            >
              <div className="text-lg font-mono font-bold text-[#E6EDF3]">{node.top}</div>
              <div className="text-[11px] font-mono text-[#9BA7B6] mt-0.5">{node.sub}</div>
              <div
                className="mt-2.5 pt-2 border-t border-[#222E3E] text-[11px] font-mono font-semibold"
                style={{ color: bLit ? '#F0A500' : '#6E7B8B' }}
              >
                {bLit ? node.grad : 'waiting...'}
              </div>
            </div>
          );
        })}
      </div>

      {/* Dual animated pass indicator */}
      <div className="space-y-1.5" dir="ltr">
        <div className="h-1.5 rounded-full bg-[#161F2C] overflow-hidden">
          <div className="h-full bg-[#38BDF8] rounded-full" style={{ width: `${ag.forwardPct * 100}%` }} />
        </div>
        <div className="h-1.5 rounded-full bg-[#161F2C] overflow-hidden flex justify-end">
          <div className="h-full bg-[#F0A500] rounded-full" style={{ width: `${ag.backwardPct * 100}%` }} />
        </div>
      </div>
    </div>
  );
}
