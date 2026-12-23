import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle2, FlaskConical, BookOpenCheck, Bookmark, Zap } from 'lucide-react';
import { LECTURES, LECTURES_EN } from '../data/courseIndex';
import { computeOverallProgress } from '../utils/courseMath';
import { useLanguage } from '../i18n/LanguageContext';
import type { AppView } from '../types/course';
import { AiNeuralCore3D } from './AiNeuralCore3D';
import { MotionExplainer } from './MotionExplainer';
import { EASE_EDITORIAL, RevealSection, TiltCard } from './MotionPrimitives';
import { MathText } from './MathText';

interface HomeViewProps {
  completedIds: string[];
  masteredQuestionCount: number;
  totalOfficialQuestions: number;
  onSelectLecture: (id: string, sectionId?: string) => void;
  onNavigate: (view: AppView) => void;
}

export function HomeView({
  completedIds,
  masteredQuestionCount,
  totalOfficialQuestions,
  onSelectLecture,
  onNavigate,
}: HomeViewProps) {
  const { isEn } = useLanguage();
  const activeLectures = isEn ? LECTURES_EN : LECTURES;
  const totalSlides = activeLectures.reduce((acc, l) => acc + l.slideCount, 0);
  const progressPct = computeOverallProgress(completedIds, activeLectures.length);
  const DirArrow = isEn ? ArrowRight : ArrowLeft;
  const alignClass = isEn ? 'text-left' : 'text-right';

  const temsahHighlights = [
    {
      lecId: 'lec-5',
      lecLabel: isEn ? 'Lecture 5 · Bayes' : 'محاضرة 5 · Bayes',
      title: isEn
        ? 'Rare Disease Problem: 15.38%, not 90% or 15.1%'
        : 'مسألة المرض النادر: 15.38% مش 90% ولا 15.1%',
      desc: isEn
        ? 'Slide 10 had a typo P(B) = 0.0595; the exact calculation is P(B) = 0.0585 and P(A|B) ≈ 15.38%, matching Slide 12.'
        : 'سلايد 10 كتب P(B) = 0.0595 بالغلط، لكن الحساب الصح P(B) = 0.0585 والنتيجة 15.38% زي معادلة سلايد 12.',
    },
    {
      lecId: 'lec-7',
      lecLabel: isEn ? 'Lecture 7 · ML' : 'محاضرة 7 · ML',
      title: isEn
        ? 'Logistic Regression is Classification, not Regression!'
        : 'Logistic Regression مش Regression أصلاً!',
      desc: isEn
        ? 'Classic exam trap: despite having "Regression" in its name, it solves binary/multiclass classification problems.'
        : 'دي بتتكرر كتير في الامتحان: رغم كلمة Regression في اسمها، هي بتتحل بيها مسائل Classification.',
    },
    {
      lecId: 'lec-4',
      lecLabel: isEn ? 'Lecture 4 · Planning' : 'محاضرة 4 · Planning',
      title: isEn
        ? '"Access Denied" alone does not prove an attack'
        : 'رسالة "Access Denied" لوحدها مش دليل هجوم',
      desc: isEn
        ? 'Text parsing only yields Candidate Evidence, and missing information must be recorded as Unknown — never False.'
        : 'الـ Text Parsing بيطلعلك Candidate Evidence بس، والمعلومة الناقصة تتسجل Unknown مش False.',
    },
    {
      lecId: 'lec-8',
      lecLabel: isEn ? 'Lecture 8 · PyTorch' : 'محاضرة 8 · PyTorch',
      title: isEn
        ? 'Never forget optimizer.zero_grad()'
        : 'أوعى تنسى optimizer.zero_grad()',
      desc: isEn
        ? 'In PyTorch, gradients accumulate across steps if you do not clear them before calling backward().'
        : 'في PyTorch الـ Gradients بتتجمع على بعضها لو مصفّرتهاش قبل كل backward() جديد.',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 lg:py-12 space-y-16">
      {/* Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
          className="lg:col-span-6 flex flex-col justify-center space-y-4 sm:space-y-5"
        >
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#9BA7B6]">
            <span className="font-mono text-[#F0A500] font-bold" dir="ltr">AI FINAL</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-[#E6EDF3]" dir="ltr">ZEYAD ELTMSAH</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#E6EDF3] leading-[1.22]">
            {isEn ? (
              <>
                Artificial Intelligence, the way{' '}
                <span className="text-[#F0A500]">ELTMSAH</span> understands it
              </>
            ) : (
              'مادة الذكاء الاصطناعي زي ما التمساح بيفهمها'
            )}
          </h1>

          {!isEn && (
            <p dir="ltr" className="text-sm sm:text-base font-mono text-[#7DD3FC] text-right">
              Artificial Intelligence, the way <span className="text-[#F0A500] font-semibold">ELTMSAH</span> understands it.
            </p>
          )}

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelectLecture(LECTURES[0].id)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#F0A500] text-[#0B0F14] font-semibold text-sm hover:bg-[#F5B426] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{isEn ? 'Start Lecture 1' : 'ابدأ من محاضرة 1'}</span>
              <DirArrow className="w-4 h-4" />
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onNavigate('labs')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[#324256] bg-[#111821] text-[#E6EDF3] font-medium text-sm hover:border-[#38BDF8] transition-colors cursor-pointer whitespace-nowrap"
            >
              <FlaskConical className="w-4 h-4 text-[#38BDF8]" />
              <span>{isEn ? 'Open Labs' : 'افتح المعامل'}</span>
            </motion.button>
          </div>
        </motion.div>

        {/* Right Hero 3D Interactive Neural Core */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease: EASE_EDITORIAL }}
          className="lg:col-span-6"
        >
          <AiNeuralCore3D compact initialMode="network" />
        </motion.div>
      </section>

      {/* Progress & Stats Strip */}
      <RevealSection>
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 py-6 border-y border-[#222E3E]">
          <div className="space-y-1">
            <div className="text-xs text-[#9BA7B6]">
              {isEn ? 'Available Lectures' : 'المحاضرات الموجودة'}
            </div>
            <div className="text-2xl font-mono font-bold text-[#E6EDF3] tabular-nums">
              {isEn ? `${LECTURES.length} Lectures` : `${LECTURES.length} محاضرات`}
            </div>
          </div>
          <div className="space-y-1">
            <div className="text-xs text-[#9BA7B6]">
              {isEn ? 'Total Slides' : 'عدد السلايدز'}
            </div>
            <div className="text-2xl font-mono font-bold text-[#E6EDF3] tabular-nums">
              {isEn ? `${totalSlides} Slides` : `${totalSlides} سلايد`}
            </div>
          </div>
          <div className="space-y-1">
            <div className="text-xs text-[#9BA7B6]">
              {isEn ? 'Course Progress' : 'خلصت قد إيه'}
            </div>
            <div className="flex items-center gap-3">
              <span className="text-2xl font-mono font-bold text-[#F0A500] tabular-nums">{progressPct}%</span>
              <span className="text-xs text-[#9BA7B6] tabular-nums">({completedIds.length}/{LECTURES.length})</span>
            </div>
          </div>
          <div className="space-y-1">
            <div className="text-xs text-[#9BA7B6]">
              {isEn ? 'Question Bank Mastered' : 'بنك الأسئلة'}
            </div>
            <div className="text-2xl font-mono font-bold text-[#34D399] tabular-nums">
              {masteredQuestionCount}/{totalOfficialQuestions}
            </div>
          </div>
        </section>
      </RevealSection>

      {/* Lecture Roadmap Grid */}
      <RevealSection>
        <section id="lectures" className="space-y-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#E6EDF3]">
              {isEn ? 'Lectures' : 'المحاضرات'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {activeLectures.map((lec) => {
              const isDone = completedIds.includes(lec.id);
              const cardLabel = isEn ? `Lecture ${lec.number}` : lec.displayLabel;
              const cardTitle = isEn ? lec.englishTitle : lec.title;
              const cardGoal = isEn
                ? lec.englishGoal ?? lec.subtitle
                : lec.lectureGoal ?? lec.summary;
              return (
                <TiltCard
                  key={lec.id}
                  onClick={() => onSelectLecture(lec.id)}
                  className={`group ${alignClass} p-5 sm:p-6 rounded-2xl border border-[#222E3E] bg-[#111821] hover:border-[#F0A500]/60 transition-colors cursor-pointer space-y-5`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-mono text-[#F0A500] font-semibold">
                        {cardLabel}
                      </span>
                      <span className={`inline-flex items-center gap-1 ${isDone ? 'text-[#34D399]' : 'text-[#6E7B8B]'}`}>
                        {isDone && <CheckCircle2 className="w-3.5 h-3.5" />}
                        <span className="tabular-nums">
                          {isDone
                            ? isEn ? 'Completed' : 'خلصتها'
                            : isEn ? `${lec.slideCount} slides` : `${lec.slideCount} سلايد`}
                        </span>
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="text-lg font-bold text-[#E6EDF3] group-hover:text-[#F0A500] transition-colors leading-snug">
                        {cardTitle}
                      </h3>
                      {!isEn && (
                        <p className="text-xs font-mono text-[#7DD3FC]/80" dir="ltr">{lec.englishTitle}</p>
                      )}
                    </div>

                    <p className="text-sm text-[#9BA7B6] leading-relaxed line-clamp-3">
                      <MathText text={cardGoal} />
                    </p>
                  </div>

                  <div className="pt-4 mt-5 border-t border-[#222E3E] flex items-center justify-between gap-2 text-xs">
                    <span className="text-[#9BA7B6]">
                      {lec.labBadge
                        ? isEn ? `Lab: ${lec.labBadge}` : `فيها: ${lec.labBadge}`
                        : isEn ? `~${lec.readTimeMin} min read` : `~${lec.readTimeMin} دقيقة`}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#38BDF8] font-medium whitespace-nowrap">
                      <span>{isEn ? 'Open' : 'افتح'}</span>
                      <DirArrow
                        className={`w-3.5 h-3.5 transition-transform ${
                          isEn ? 'group-hover:translate-x-1' : 'group-hover:-translate-x-1'
                        }`}
                      />
                    </span>
                  </div>
                </TiltCard>
              );
            })}
          </div>
        </section>
      </RevealSection>

      {/* Motion Graphics Studio */}
      <RevealSection>
        <section className="space-y-5">
          <div className="space-y-1">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#E6EDF3]">
              {isEn ? 'Core Concept in 12 Seconds' : 'فكرة كل موضوع في 12 ثانية'}
            </h2>
            <p className="text-sm text-[#9BA7B6]">
              {isEn
                ? 'Scrub the timeline or pause on any frame to lock the sequence into memory.'
                : 'حرك الشريط أو وقف المشهد على أي Frame عشان تثبت التسلسل في دماغك بسرعة.'}
            </p>
          </div>
          <MotionExplainer initialComp="agent" />
        </section>
      </RevealSection>

      {/* ELTMSAH Tricks Highlights */}
      <RevealSection>
        <section className="space-y-6">
          <div className="space-y-1">
            <h2 className="text-2xl font-bold text-[#F0A500] flex items-center gap-2">
              <Zap className="w-5 h-5 shrink-0" />
              <span>
                {isEn
                  ? 'ELTMSAH Exam Tricks to Check Before the Final'
                  : 'تريكات تمساحية لازم تبص عليها قبل الامتحان 🐊'}
              </span>
            </h2>
            <p className="text-sm text-[#9BA7B6]">
              {isEn
                ? 'The most common exam traps and high-yield clarifications across the syllabus.'
                : 'دي أكتر حتت بتلخبط أو بتيجي عليها أسئلة خبيثة في المنهج.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {temsahHighlights.map((trap) => (
              <TiltCard
                key={trap.title}
                onClick={() => onSelectLecture(trap.lecId)}
                maxTiltDeg={3}
                className={`${alignClass} p-5 rounded-2xl border border-[#F0A500]/30 bg-[#111821] hover:border-[#F0A500]/70 transition-colors cursor-pointer space-y-2`}
              >
                <div className="text-xs font-mono text-[#F0A500] font-medium" dir="ltr">{trap.lecLabel}</div>
                <h3 className="text-base font-bold text-[#E6EDF3] mt-1">
                  <MathText text={trap.title} />
                </h3>
                <p className="text-sm text-[#9BA7B6] leading-relaxed mt-1.5">
                  <MathText text={trap.desc} />
                </p>
              </TiltCard>
            ))}
          </div>
        </section>
      </RevealSection>

      {/* Quick Study Tools Row */}
      <RevealSection>
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <button
            type="button"
            onClick={() => onNavigate('labs')}
            className={`flex items-start gap-4 p-5 rounded-2xl border border-[#222E3E] bg-[#111821] hover:border-[#38BDF8]/60 transition-colors cursor-pointer ${alignClass}`}
          >
            <FlaskConical className="w-5 h-5 text-[#38BDF8] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h3 className="text-base font-bold text-[#E6EDF3]">
                {isEn ? 'Interactive Labs + 3D' : 'المعامل التفاعلية + 3D'}
              </h3>
              <p className="text-xs text-[#9BA7B6] leading-relaxed">
                {isEn
                  ? 'Explore Bayes, Priority, and Autograd calculations alongside interactive 3D models.'
                  : 'احسب Bayes وPriority وAutograd بإيدك وجرّب المجسمات ثلاثية الأبعاد.'}
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('quiz')}
            className={`flex items-start gap-4 p-5 rounded-2xl border border-[#222E3E] bg-[#111821] hover:border-[#F0A500]/60 transition-colors cursor-pointer ${alignClass}`}
          >
            <BookOpenCheck className="w-5 h-5 text-[#F0A500] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h3 className="text-base font-bold text-[#E6EDF3]">
                {isEn
                  ? `Official Question Bank (27 Qs + Lab)`
                  : `بنك الأسئلة الرسمي (27 سؤال + نشاط)`}
              </h3>
              <p className="text-xs text-[#9BA7B6] leading-relaxed">
                {isEn
                  ? 'All verbatim end-of-lecture PDF questions solved strictly from the slides.'
                  : 'كل أسئلة نهاية المحاضرات من السلايدز بنصها وحلها طبقاً للماتريال.'}
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('glossary')}
            className={`flex items-start gap-4 p-5 rounded-2xl border border-[#222E3E] bg-[#111821] hover:border-[#34D399]/60 transition-colors cursor-pointer ${alignClass}`}
          >
            <Bookmark className="w-5 h-5 text-[#34D399] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h3 className="text-base font-bold text-[#E6EDF3]">
                {isEn ? 'Glossary & Formulas' : 'المصطلحات والقوانين'}
              </h3>
              <p className="text-xs text-[#9BA7B6] leading-relaxed">
                {isEn
                  ? '37 core terms and formulas ready for rapid exam-night revision.'
                  : '37 مصطلح English وقانون أساسي تراجعهم بسرعة ليلة الامتحان.'}
              </p>
            </div>
          </button>
        </section>
      </RevealSection>
    </div>
  );
}
