import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Circle,
  ChevronDown,
  BookOpen,
  AlertTriangle,
  Lightbulb,
  Info,
  Target,
  Zap,
} from 'lucide-react';
import type { LectureData } from '../types/course';
import { useLanguage } from '../i18n/LanguageContext';
import { DiagramViewer } from './DiagramViewer';
import { CodeBlockView } from './CodeBlockView';
import { AutogradTensorLab, BayesLab, MlClassifierPractice, PriorityLab } from './InteractiveLabs';
import { MathText } from './MathText';
import { SymbolsGuidePanel } from './SymbolsGuidePanel';

interface LectureReaderProps {
  lecture: LectureData;
  prevLecture?: LectureData;
  nextLecture?: LectureData;
  completed: boolean;
  targetSectionId?: string;
  onToggleComplete: (id: string) => void;
  onSelectLecture: (id: string) => void;
  onBackHome: () => void;
}

export function LectureReader({
  lecture,
  prevLecture,
  nextLecture,
  completed,
  targetSectionId,
  onToggleComplete,
  onSelectLecture,
  onBackHome,
}: LectureReaderProps) {
  const { isEn } = useLanguage();
  const [openQuestionIdx, setOpenQuestionIdx] = useState<number | null>(0);
  const BackArrow = isEn ? ArrowLeft : ArrowRight;
  const ForwardArrow = isEn ? ArrowRight : ArrowLeft;
  const alignClass = isEn ? 'text-left' : 'text-right';
  const lecLabel = isEn ? `Lecture ${lecture.number}` : lecture.displayLabel;

  useEffect(() => {
    setOpenQuestionIdx(0);
    if (targetSectionId) {
      setTimeout(() => {
        const el = document.getElementById(targetSectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [lecture.id, targetSectionId]);

  const calloutStyles = {
    tip: { icon: Lightbulb, border: 'border-[#38BDF8]/35', bg: 'bg-[#38BDF8]/[0.06]', titleColor: 'text-[#38BDF8]' },
    trap: { icon: AlertTriangle, border: 'border-[#F0A500]/40', bg: 'bg-[#F0A500]/[0.07]', titleColor: 'text-[#F0A500]' },
    example: { icon: BookOpen, border: 'border-[#34D399]/35', bg: 'bg-[#34D399]/[0.06]', titleColor: 'text-[#34D399]' },
    note: { icon: Info, border: 'border-[#324256]', bg: 'bg-[#161F2C]/60', titleColor: 'text-[#E6EDF3]' },
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      {/* Top breadcrumb (old per-lecture EN toggle removed — global AR/EN switch is in header) */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#222E3E]">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 text-sm text-[#9BA7B6] hover:text-[#E6EDF3] transition-colors cursor-pointer"
        >
          <BackArrow className="w-4 h-4" />
          <span>{isEn ? 'Back to All Lectures' : 'الرجوع لكل المحاضرات'}</span>
        </button>

        <div className="flex flex-wrap items-center gap-3 text-xs text-[#9BA7B6]">
          <span className="tabular-nums">
            {isEn ? `${lecture.slideCount} slides` : `${lecture.slideCount} سلايد`}
          </span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">
            {isEn ? `~${lecture.readTimeMin} min read` : `~${lecture.readTimeMin} دقيقة قراءة`}
          </span>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Sticky desktop TOC */}
        <aside className="hidden lg:block lg:col-span-3 sticky top-24 space-y-6">
          <div className="space-y-3">
            <h2 className="text-xs font-semibold text-[#9BA7B6]">
              {isEn ? `${lecLabel} Contents` : `محتويات ${lecLabel}`}
            </h2>
            <nav className="space-y-1" aria-label={isEn ? 'Lecture contents' : 'فهرس المحاضرة'}>
              <a
                href="#lecture-goal"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('lecture-goal')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="flex items-baseline gap-2.5 py-1.5 px-2 rounded-lg text-xs text-[#38BDF8] hover:bg-[#111821] transition-colors"
              >
                <span className="font-mono shrink-0">00</span>
                <span>{isEn ? 'Lecture Goal' : 'هدف المحاضرة'}</span>
              </a>
              {lecture.sections.map((sec) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById(sec.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="flex items-baseline gap-2.5 py-1.5 px-2 rounded-lg text-xs text-[#9BA7B6] hover:text-[#E6EDF3] hover:bg-[#111821] transition-colors leading-relaxed"
                >
                  <span className="font-mono text-[#6E7B8B] tabular-nums shrink-0">{sec.number}</span>
                  <span>{isEn && sec.englishSubtitle ? sec.englishSubtitle : sec.title}</span>
                </a>
              ))}
              {lecture.temsahTricks && lecture.temsahTricks.length > 0 && (
                <a
                  href="#temsah-tricks"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('temsah-tricks')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="flex items-baseline gap-2.5 py-1.5 px-2 rounded-lg text-xs text-[#F0A500] hover:bg-[#111821] transition-colors"
                >
                  <span className="shrink-0">🐊</span>
                  <span>{isEn ? 'ELTMSAH Exam Tricks' : 'تريكات تمساحية'}</span>
                </a>
              )}
              <a
                href="#takeaways"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('takeaways')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="flex items-baseline gap-2.5 py-1.5 px-2 rounded-lg text-xs text-[#9BA7B6] hover:text-[#E6EDF3] hover:bg-[#111821] transition-colors"
              >
                <span className="font-mono text-[#34D399] shrink-0">✓</span>
                <span>{isEn ? 'Summary & Review Q&A' : 'الزتونة وأسئلة المراجعة'}</span>
              </a>
            </nav>
          </div>

          <button
            type="button"
            onClick={() => onToggleComplete(lecture.id)}
            className={`w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border text-sm font-medium transition-colors cursor-pointer ${
              completed
                ? 'bg-[#34D399]/10 border-[#34D399]/50 text-[#34D399]'
                : 'bg-[#111821] border-[#324256] text-[#E6EDF3] hover:border-[#F0A500]'
            }`}
          >
            {completed ? <CheckCircle2 className="w-4 h-4" /> : <Circle className="w-4 h-4" />}
            <span>
              {completed
                ? isEn ? 'Completed ✓' : 'خلصت المحاضرة دي ✓'
                : isEn ? 'Mark as Completed' : 'علّم إني خلصتها'}
            </span>
          </button>
        </aside>

        {/* Main reading column */}
        <article className="lg:col-span-9 max-w-[78ch] space-y-12">
          {/* Header */}
          <header className="space-y-5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#F0A500] font-medium">
              <span>{lecLabel}</span>
              <span aria-hidden="true" className="text-[#6E7B8B]">·</span>
              <span className="font-mono text-[#9BA7B6]" dir="ltr">{lecture.englishTitle}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#E6EDF3] leading-tight">
              <MathText text={isEn ? lecture.englishTitle : lecture.title} />
            </h1>

            <p className="text-base text-[#9BA7B6] leading-relaxed">
              <MathText text={isEn ? lecture.englishGoal ?? lecture.summary : lecture.summary} />
            </p>

            {/* Mobile complete toggle */}
            <div className="lg:hidden pt-1">
              <button
                type="button"
                onClick={() => onToggleComplete(lecture.id)}
                className={`inline-flex items-center gap-2 py-2 px-4 rounded-xl border text-xs font-medium transition-colors cursor-pointer ${
                  completed
                    ? 'bg-[#34D399]/10 border-[#34D399]/50 text-[#34D399]'
                    : 'bg-[#111821] border-[#324256] text-[#E6EDF3]'
                }`}
              >
                {completed ? <CheckCircle2 className="w-4 h-4" /> : <Circle className="w-4 h-4" />}
                <span>
                  {completed
                    ? isEn ? 'Completed' : 'خلصت المحاضرة دي'
                    : isEn ? 'Mark as Completed' : 'علّم إني خلصتها'}
                </span>
              </button>
            </div>

            {/* Dedicated Lecture Goal Box */}
            {lecture.lectureGoal && (
              <div
                id="lecture-goal"
                className="scroll-mt-24 rounded-2xl border border-[#38BDF8]/35 bg-[#0F1824] p-5 sm:p-6 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-[#38BDF8] font-bold text-base">
                    <Target className="w-5 h-5 shrink-0" />
                    <span>{isEn ? 'What is the Goal of this Lecture?' : 'هدف المحاضرة دي إيه أصلاً؟'}</span>
                  </div>
                  <span className="text-[11px] font-mono text-[#7DD3FC]" dir="ltr">Lecture Goal</span>
                </div>

                {isEn && lecture.englishGoal ? (
                  <p className="text-[15px] text-[#E6EDF3] leading-8">
                    {lecture.englishGoal}
                  </p>
                ) : (
                  <>
                    <p className="text-[15px] text-[#E6EDF3] leading-8">
                      <MathText text={lecture.lectureGoal} />
                    </p>
                    {lecture.englishGoal && (
                      <p dir="ltr" className="text-xs sm:text-[13px] text-[#9BA7B6] leading-relaxed pt-2 border-t border-[#222E3E]">
                        <span className="text-[#38BDF8] font-mono mr-1.5">EN:</span>
                        {lecture.englishGoal}
                      </p>
                    )}
                  </>
                )}
              </div>
            )}

            {/* Learning outcomes */}
            <div className="pt-4 border-t border-[#222E3E] space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-sm font-semibold text-[#E6EDF3]">
                  {isEn ? 'By the end of this lecture, you will understand:' : 'في آخر المحاضرة دي هتبقى فاهم:'}
                </h2>
                <span className="text-[11px] font-mono text-[#6E7B8B]" dir="ltr">Learning Outcomes</span>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-xs sm:text-[13px] text-[#B8C4D2] leading-relaxed">
                {(isEn && lecture.englishOutcomes && lecture.englishOutcomes.length > 0
                  ? lecture.englishOutcomes
                  : lecture.outcomes
                ).map((o, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-[#F0A500] mt-0.5 shrink-0">—</span>
                    <span><MathText text={o} /></span>
                  </li>
                ))}
              </ul>
            </div>
          </header>

          {/* Sections */}
          <div className="space-y-14">
            {lecture.sections.map((sec) => {
              const callout = sec.callout ? calloutStyles[sec.callout.kind] : null;
              const CalloutIcon = callout ? callout.icon : Info;

              return (
                <section key={sec.id} id={sec.id} className="scroll-mt-24 space-y-4">
                  <div className="space-y-1 pb-3 border-b border-[#222E3E]">
                    <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#9BA7B6]">
                      <span className="font-mono text-[#F0A500] font-semibold tabular-nums">{sec.number}</span>
                      {!isEn && sec.englishSubtitle && (
                        <>
                          <span aria-hidden="true">·</span>
                          <bdi className="font-mono text-[#7DD3FC]" dir="ltr">{sec.englishSubtitle}</bdi>
                        </>
                      )}
                    </div>
                    <h2 className="text-xl sm:text-2xl font-bold text-[#E6EDF3] leading-snug">
                      <MathText text={isEn ? sec.title : sec.title} />
                    </h2>
                  </div>

                  {/* Match reading direction strictly to active language */}
                  <div dir={isEn ? 'ltr' : 'rtl'} className={`${alignClass} space-y-4`}>
                    <p className="text-[15px] text-[#D3DCE6] leading-8">
                      <MathText text={sec.intro} />
                    </p>

                    {sec.paragraphs?.map((p, idx) => (
                      <p key={idx} className="text-[15px] text-[#C4D0DC] leading-8">
                        <MathText text={p} />
                      </p>
                    ))}
                  </div>

                  {sec.formula && (
                    <div className="my-5 p-5 sm:p-6 rounded-xl bg-[#0D1117] border border-[#38BDF8]/35 text-center space-y-4">
                      <div
                        className="font-math text-xl sm:text-2xl font-semibold text-[#7DD3FC] overflow-x-auto py-2"
                        dir="ltr"
                      >
                        {sec.formula.expression}
                      </div>
                      <div
                        dir={isEn ? 'ltr' : 'rtl'}
                        className={`grid grid-cols-1 sm:grid-cols-2 gap-2 text-start ${alignClass}`}
                      >
                        {sec.formula.explanation.split('·').filter(Boolean).map((part, idx) => (
                          <div
                            key={idx}
                            className="rounded-lg border border-[#222E3E] bg-[#111821] px-3 py-2.5 text-xs sm:text-[13px] text-[#C4D0DC] leading-7"
                          >
                            <MathText text={part.trim()} />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {sec.id === 'lec4-classical-planning' && (
                    <SymbolsGuidePanel filterLecture="Lec 4" compact />
                  )}

                  {sec.diagram && <DiagramViewer diagram={sec.diagram} />}

                  {sec.bullets && (
                    <ul dir={isEn ? 'ltr' : 'rtl'} className={`space-y-3 pt-1 ${alignClass}`}>
                      {sec.bullets.map((b, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-[15px] leading-7 text-[#C9D4E0]">
                          <span className="text-[#38BDF8] font-mono text-sm mt-1 shrink-0">•</span>
                          <span>
                            {b.lead && (
                              <strong className="text-[#E6EDF3] font-semibold">
                                <MathText text={b.lead} />{' '}
                              </strong>
                            )}
                            <MathText text={b.text} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {sec.table && (
                    <div className="my-5 space-y-2">
                      {sec.table.caption && (
                        <div dir={isEn ? 'ltr' : 'rtl'} className={`text-xs font-medium text-[#9BA7B6] ${alignClass}`}>
                          {sec.table.caption}
                        </div>
                      )}
                      <div className="overflow-x-auto rounded-xl border border-[#222E3E] bg-[#111821]">
                        <table
                          className={`w-full text-xs sm:text-sm ${isEn || sec.table.ltr ? 'text-left' : 'text-right'}`}
                          dir={isEn || sec.table.ltr ? 'ltr' : 'rtl'}
                        >
                          <thead className="bg-[#161F2C] border-b border-[#222E3E]">
                            <tr>
                              {sec.table.headers.map((h, i) => (
                                <th key={i} className="py-3 px-4 font-semibold text-[#E6EDF3] whitespace-nowrap">
                                  <MathText text={h} />
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#222E3E]">
                            {sec.table.rows.map((row, ri) => (
                              <tr key={ri} className="hover:bg-[#161F2C]/40 transition-colors">
                                {row.map((cell, ci) => (
                                  <td
                                    key={ci}
                                    className={`py-3 px-4 leading-relaxed align-top ${
                                      ci === 0 ? 'font-medium text-[#E6EDF3]' : 'text-[#C4D0DC]'
                                    }`}
                                  >
                                    <MathText text={cell} />
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {sec.code && <CodeBlockView block={sec.code} />}

                  {sec.interactiveLab === 'bayes' && <BayesLab />}
                  {sec.interactiveLab === 'priority' && <PriorityLab />}
                  {sec.interactiveLab === 'ml-classifier' && <MlClassifierPractice />}
                  {sec.interactiveLab === 'autograd' && <AutogradTensorLab />}

                  {sec.callout && callout && (
                    <div
                      dir={isEn ? 'ltr' : 'rtl'}
                      className={`my-5 p-4 sm:p-5 rounded-xl border ${callout.border} ${callout.bg} space-y-2 ${alignClass}`}
                    >
                      <div className={`flex items-center gap-2 text-sm font-semibold ${callout.titleColor}`}>
                        <CalloutIcon className="w-4 h-4 shrink-0" />
                        <span><MathText text={sec.callout.title} /></span>
                      </div>
                      <p className="text-sm text-[#DCE3EB] leading-8 overflow-wrap-anywhere [text-wrap:pretty]">
                        <MathText text={sec.callout.text} />
                      </p>
                    </div>
                  )}
                </section>
              );
            })}
          </div>

          {/* Dedicated ELTMSAH Tricks Section */}
          {lecture.temsahTricks && lecture.temsahTricks.length > 0 && (
            <section id="temsah-tricks" className="scroll-mt-24 pt-8 border-t border-[#222E3E] space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-xl sm:text-2xl font-bold text-[#F0A500] flex items-center gap-2">
                  <Zap className="w-5 h-5 shrink-0" />
                  <span>
                    {isEn
                      ? `ELTMSAH Exam Tricks · ${lecLabel}`
                      : `تريكات تمساحية في ${lecLabel} 🐊`}
                  </span>
                </h2>
                <span className="text-xs font-mono text-[#9BA7B6]" dir="ltr">ELTMSAH Exam Tricks</span>
              </div>
              <p className="text-xs sm:text-sm text-[#9BA7B6]">
                {isEn
                  ? 'High-yield traps and tricky distinctions you must lock down before the exam.'
                  : 'الحاجات التقيلة أو اللي بتوقع الناس في الامتحان — جمعنالك زتونة الفهم بتاعتها هنا.'}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {lecture.temsahTricks.map((trick, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl border border-[#F0A500]/35 bg-[#F0A500]/[0.05] space-y-2.5"
                  >
                    {isEn ? (
                      <>
                        <h3 className="text-sm sm:text-base font-bold text-[#FDE68A] leading-snug">
                          <MathText text={trick.title} />
                        </h3>
                        <p className="text-sm text-[#DCE3EB] leading-7">
                          <MathText text={trick.text} />
                        </p>
                      </>
                    ) : (
                      <>
                        <h3 className="text-sm sm:text-base font-bold text-[#FDE68A] leading-snug">
                          <MathText text={trick.title} />
                        </h3>
                        <p className="text-sm text-[#DCE3EB] leading-7">
                          <MathText text={trick.text} />
                        </p>
                        {trick.englishHint && (
                          <p dir="ltr" className="text-xs font-mono text-[#7DD3FC]/90 pt-2 border-t border-[#F0A500]/20">
                            {trick.englishHint}
                          </p>
                        )}
                      </>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Takeaways */}
          <section id="takeaways" className="scroll-mt-24 pt-8 border-t border-[#222E3E] space-y-4">
            <h2 className="text-xl font-bold text-[#34D399]">
              {isEn ? `Quick Recap · ${lecLabel}` : `ملخص سريع قبل ما تسيب ${lecLabel}`}
            </h2>
            <ul dir={isEn ? 'ltr' : 'rtl'} className={`space-y-3 p-5 rounded-2xl bg-[#111821] border border-[#222E3E] ${alignClass}`}>
              {lecture.keyTakeaways.map((t, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-[#E6EDF3] leading-7">
                  <span className="font-mono text-[#34D399] font-semibold tabular-nums shrink-0 mt-0.5">0{i + 1}.</span>
                  <span><MathText text={t} /></span>
                </li>
              ))}
            </ul>
          </section>

          {/* Structured Review Q&A Accordion */}
          <section className="space-y-4">
            <div className="space-y-1">
              <h2 className="text-xl sm:text-2xl font-bold text-[#E6EDF3]">
                {isEn ? 'Review Questions (Structured Q&A)' : 'أسئلة المراجعة (مرتبة وواضحة)'}
              </h2>
              <p className="text-xs text-[#9BA7B6]">
                {isEn
                  ? 'Click any question to expand the clean, step-by-step answer.'
                  : 'اضغط على أي سؤال عشان تشوف الإجابة متقسمة ومرتبة من غير زحمة.'}
              </p>
            </div>
            <div className="space-y-3">
              {lecture.reviewQuestions.map((item, idx) => {
                const isOpen = openQuestionIdx === idx;
                return (
                  <div
                    key={idx}
                    className={`rounded-2xl border transition-colors overflow-hidden ${
                      isOpen
                        ? 'border-[#F0A500]/45 bg-[#121A24]'
                        : 'border-[#222E3E] bg-[#111821] hover:border-[#324256]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenQuestionIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className={`w-full flex items-start justify-between gap-4 px-5 py-4 cursor-pointer ${alignClass}`}
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <span className="font-mono text-xs font-bold text-[#F0A500] bg-[#F0A500]/10 border border-[#F0A500]/30 rounded-lg px-2 py-1 shrink-0 mt-0.5 tabular-nums">
                          Q{idx + 1}
                        </span>
                        <div className="space-y-1 min-w-0">
                          <div className="text-sm sm:text-[15px] font-bold text-[#E6EDF3] leading-relaxed">
                            <MathText text={isEn && item.englishQ ? item.englishQ : item.q} />
                          </div>
                          {!isEn && item.englishQ && (
                            <div className="text-xs font-mono text-[#9BA7B6] leading-relaxed text-right" dir="ltr">
                              {item.englishQ}
                            </div>
                          )}
                        </div>
                      </div>
                      <ChevronDown
                        className={`w-4 h-4 text-[#9BA7B6] shrink-0 mt-1.5 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#F0A500]' : ''
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div
                        dir={isEn ? 'ltr' : 'rtl'}
                        className={`px-5 pb-5 pt-3 border-t border-[#222E3E]/80 bg-[#0D131B] space-y-3 ${alignClass}`}
                      >
                        <div className={`text-[11px] font-mono font-semibold text-[#34D399] ${isEn ? 'text-left' : 'text-right'}`} dir="ltr">
                          ANSWER
                        </div>
                        {item.answerPoints && item.answerPoints.length > 0 ? (
                          <ul className="space-y-2.5">
                            {item.answerPoints.map((pt, pIdx) => (
                              <li
                                key={pIdx}
                                className="flex items-start gap-3 p-3 rounded-xl bg-[#111821] border border-[#222E3E] text-sm text-[#DCE3EB] leading-7"
                              >
                                {pt.label ? (
                                  <bdi
                                    dir="ltr"
                                    className="font-math font-bold text-[#7DD3FC] bg-[#38BDF8]/10 border border-[#38BDF8]/25 rounded-md px-2 py-0.5 shrink-0 text-xs sm:text-sm mt-0.5"
                                  >
                                    {pt.label}
                                  </bdi>
                                ) : (
                                  <span className="text-[#34D399] font-mono shrink-0 mt-0.5">•</span>
                                )}
                                <span className="leading-7">
                                  <MathText text={pt.text} />
                                </span>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p className="text-sm text-[#DCE3EB] leading-8">
                            <MathText text={item.a} />
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Bottom Prev / Next Nav */}
          <nav
            className="pt-8 border-t border-[#222E3E] grid grid-cols-1 sm:grid-cols-2 gap-4"
            aria-label={isEn ? 'Lecture navigation' : 'التنقل بين المحاضرات'}
          >
            {prevLecture ? (
              <button
                type="button"
                onClick={() => onSelectLecture(prevLecture.id)}
                className={`flex flex-col items-start gap-1 p-4 rounded-xl border border-[#222E3E] bg-[#111821] hover:border-[#38BDF8]/60 transition-colors cursor-pointer ${alignClass}`}
              >
                <span className="inline-flex items-center gap-1.5 text-xs text-[#9BA7B6]">
                  <BackArrow className="w-3.5 h-3.5" />
                  <span>{isEn ? 'Previous Lecture' : 'المحاضرة اللي قبلها'}</span>
                </span>
                <span className="text-sm font-semibold text-[#E6EDF3]">
                  {isEn
                    ? `Lecture ${prevLecture.number}: ${prevLecture.englishTitle}`
                    : `${prevLecture.displayLabel}: ${prevLecture.title}`}
                </span>
              </button>
            ) : <div />}

            {nextLecture && (
              <button
                type="button"
                onClick={() => onSelectLecture(nextLecture.id)}
                className={`flex flex-col items-end gap-1 p-4 rounded-xl border border-[#222E3E] bg-[#111821] hover:border-[#F0A500]/60 transition-colors cursor-pointer ${
                  isEn ? 'text-right' : 'text-left'
                }`}
              >
                <span className="inline-flex items-center gap-1.5 text-xs text-[#F0A500]">
                  <span>{isEn ? 'Next Lecture' : 'المحاضرة اللي بعدها'}</span>
                  <ForwardArrow className="w-3.5 h-3.5" />
                </span>
                <span className="text-sm font-semibold text-[#E6EDF3]">
                  {isEn
                    ? `Lecture ${nextLecture.number}: ${nextLecture.englishTitle}`
                    : `${nextLecture.displayLabel}: ${nextLecture.title}`}
                </span>
              </button>
            )}
          </nav>
        </article>
      </div>
    </div>
  );
}
