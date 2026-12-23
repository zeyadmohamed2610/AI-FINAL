import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Circle,
  ChevronDown,
  Search,
  BookOpenCheck,
  ChevronsUpDown,
  FlaskConical,
} from 'lucide-react';
import {
  LECTURES,
  LECTURES_WITHOUT_OFFICIAL_QUESTIONS,
  OFFICIAL_QUESTION_BANK,
} from '../data/courseIndex';
import { normalizeSearchText } from '../utils/courseMath';
import { useLanguage } from '../i18n/LanguageContext';
import { MathText } from './MathText';

interface QuizViewProps {
  masteredIds: string[];
  onToggleMastered: (id: string) => void;
}

export function QuizView({ masteredIds, onToggleMastered }: QuizViewProps) {
  const { isEn } = useLanguage();
  const [filterLec, setFilterLec] = useState<string>('all');
  const [query, setQuery] = useState('');
  const [openIds, setOpenIds] = useState<string[]>(() =>
    OFFICIAL_QUESTION_BANK.slice(0, 2).map((q) => q.id)
  );

  const filteredQuestions = useMemo(() => {
    const q = normalizeSearchText(query);
    return OFFICIAL_QUESTION_BANK.filter((item) => {
      if (filterLec !== 'all' && item.lectureId !== filterLec) return false;
      if (!q) return true;
      const haystack = `${item.questionEn} ${item.questionAr} ${item.summaryEn} ${item.summaryAr} ${item.sourceSlide} ${item.points
        .map((p) => `${p.label ?? ''} ${p.ar} ${p.en}`)
        .join(' ')}`;
      return normalizeSearchText(haystack).includes(q);
    });
  }, [filterLec, query]);

  const totalQuestionsOnly = OFFICIAL_QUESTION_BANK.filter((i) => i.kind === 'question').length;
  const totalActivities = OFFICIAL_QUESTION_BANK.filter((i) => i.kind === 'activity').length;
  const masteredCount = OFFICIAL_QUESTION_BANK.filter((i) => masteredIds.includes(i.id)).length;
  const allFilteredOpen =
    filteredQuestions.length > 0 && filteredQuestions.every((item) => openIds.includes(item.id));

  const toggleOpen = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleAllFiltered = () => {
    if (allFilteredOpen) {
      const filteredSet = new Set(filteredQuestions.map((i) => i.id));
      setOpenIds((prev) => prev.filter((id) => !filteredSet.has(id)));
    } else {
      const merged = new Set([...openIds, ...filteredQuestions.map((i) => i.id)]);
      setOpenIds(Array.from(merged));
    }
  };

  const selectedLectureNoSlide =
    filterLec !== 'all' &&
    LECTURES_WITHOUT_OFFICIAL_QUESTIONS.includes(
      Number(filterLec.replace('lec-', '')) as (typeof LECTURES_WITHOUT_OFFICIAL_QUESTIONS)[number]
    );

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <header className="space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2 max-w-[66ch]">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-[#F0A500] font-semibold">
              <BookOpenCheck className="w-4 h-4" />
              <span>
                {isEn
                  ? `${totalQuestionsOnly} Official Questions + ${totalActivities} Lab Activity`
                  : `${totalQuestionsOnly} سؤال رسمي من السلايدز + نشاط عملي واحد`}
              </span>
            </div>
            <h1 className="text-3xl font-extrabold text-[#E6EDF3]">
              {isEn ? 'Official Solved Question Bank' : 'بنك الأسئلة الرسمي (محلول من الماتريال)'}
            </h1>
            <p className="text-sm text-[#9BA7B6] leading-relaxed">
              {isEn
                ? 'Every end-of-lecture question taken verbatim from the uploaded PDF slides and solved strictly from the lecture material.'
                : 'كل أسئلة نهاية المحاضرات اللي الدكتور حطها في السلايدز بنصها الأصلي ومحلولة طبقاً للماتريال بس.'}
            </p>
          </div>

          <div className="px-4 py-3 rounded-xl border border-[#222E3E] bg-[#111821] text-xs space-y-1 shrink-0">
            <div className="text-[#9BA7B6]">{isEn ? 'Mastered Progress' : 'اللي ذاكرته وفهمته'}</div>
            <div className="text-xl font-mono font-bold text-[#34D399] tabular-nums">
              {masteredCount} / {OFFICIAL_QUESTION_BANK.length}
            </div>
          </div>
        </div>

        {/* Lecture filter tabs */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          <button
            type="button"
            onClick={() => setFilterLec('all')}
            className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap border ${
              filterLec === 'all'
                ? 'bg-[#F0A500] text-[#0B0F14] border-[#F0A500]'
                : 'bg-[#111821] text-[#9BA7B6] border-[#222E3E] hover:text-[#E6EDF3]'
            }`}
          >
            {isEn
              ? `All (${OFFICIAL_QUESTION_BANK.length})`
              : `الكل (${OFFICIAL_QUESTION_BANK.length})`}
          </button>

          {LECTURES.map((lec) => {
            const count = OFFICIAL_QUESTION_BANK.filter((q) => q.lectureId === lec.id).length;
            const label = isEn ? `Lec ${lec.number}` : lec.displayLabel;
            return (
              <button
                key={lec.id}
                type="button"
                onClick={() => setFilterLec(lec.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap border ${
                  filterLec === lec.id
                    ? 'bg-[#F0A500] text-[#0B0F14] border-[#F0A500]'
                    : count === 0
                      ? 'bg-[#111821]/50 text-[#6E7B8B] border-[#222E3E] hover:text-[#9BA7B6]'
                      : 'bg-[#111821] text-[#9BA7B6] border-[#222E3E] hover:text-[#E6EDF3]'
                }`}
              >
                {label} ({count})
              </button>
            );
          })}
        </div>

        {/* Search + Expand/Collapse All */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search
              className={`w-4 h-4 text-[#6E7B8B] absolute top-1/2 -translate-y-1/2 pointer-events-none ${
                isEn ? 'left-3' : 'right-3'
              }`}
            />
            <label htmlFor="question-bank-search" className="sr-only">
              {isEn ? 'Search official questions' : 'ابحث في بنك الأسئلة'}
            </label>
            <input
              id="question-bank-search"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                isEn
                  ? 'Search: PEAS, STRIPS, backward, DataLoader...'
                  : 'دوّر في الأسئلة: PEAS، STRIPS، backward، DataLoader...'
              }
              className={`w-full py-2 rounded-xl bg-[#111821] border border-[#222E3E] text-sm text-[#E6EDF3] placeholder:text-[#6E7B8B] focus:outline-none focus:border-[#38BDF8] ${
                isEn ? 'pl-9 pr-3' : 'pr-9 pl-3'
              }`}
            />
          </div>

          {filteredQuestions.length > 0 && (
            <button
              type="button"
              onClick={toggleAllFiltered}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl border border-[#324256] bg-[#111821] text-xs font-medium text-[#E6EDF3] hover:border-[#F0A500] transition-colors cursor-pointer whitespace-nowrap"
            >
              <ChevronsUpDown className="w-3.5 h-3.5 text-[#F0A500]" />
              <span>
                {allFilteredOpen
                  ? isEn ? 'Collapse All Answers' : 'اقفل كل الإجابات'
                  : isEn ? 'Expand All Answers' : 'افتح كل الإجابات'}
              </span>
            </button>
          )}
        </div>
      </header>

      {/* Content */}
      {selectedLectureNoSlide ? (
        <div className="p-8 rounded-2xl border border-[#222E3E] bg-[#111821] text-center space-y-2">
          <h2 className="text-base font-bold text-[#E6EDF3]">
            {isEn
              ? 'No end-of-lecture question slide in this PDF'
              : 'مفيش سلايد أسئلة في نهاية المحاضرة دي'}
          </h2>
          <p className="text-sm text-[#9BA7B6] max-w-md mx-auto">
            {isEn
              ? 'As requested, we do not invent questions. Switch to Lectures 2, 4, 7, or 8 to view the official solved questions.'
              : 'زي ما طلبت، مش بنألف أسئلة من دماغنا. اختار محاضرة 2 أو 4 أو 7 أو 8 عشان تشوف الأسئلة الرسمية المحلولة.'}
          </p>
        </div>
      ) : filteredQuestions.length === 0 ? (
        <div className="p-10 rounded-2xl border border-[#222E3E] bg-[#111821] text-center text-sm text-[#9BA7B6]">
          {isEn
            ? `No questions matched "${query}".`
            : `مفيش أسئلة مطابقة لبحثك "${query}".`}
        </div>
      ) : (
        <div className="space-y-3.5">
          {filteredQuestions.map((item) => {
            const isOpen = openIds.includes(item.id);
            const isMastered = masteredIds.includes(item.id);
            const primaryQ = isEn ? item.questionEn : item.questionAr;
            const secondaryQ = isEn ? item.questionAr : item.questionEn;
            const summary = isEn ? item.summaryEn : item.summaryAr;

            return (
              <article
                key={item.id}
                className={`rounded-2xl border transition-colors overflow-hidden ${
                  isMastered
                    ? 'border-[#34D399]/40 bg-[#111A1E]'
                    : isOpen
                      ? 'border-[#F0A500]/45 bg-[#121A24]'
                      : 'border-[#222E3E] bg-[#111821] hover:border-[#324256]'
                }`}
              >
                {/* Header trigger */}
                <div className="flex items-start gap-2 px-4 sm:px-5 py-4">
                  <button
                    type="button"
                    onClick={() => toggleOpen(item.id)}
                    aria-expanded={isOpen}
                    className={`flex-1 flex items-start justify-between gap-3 cursor-pointer min-w-0 ${
                      isEn ? 'text-left' : 'text-right'
                    }`}
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <span
                        className={`font-mono text-xs font-bold rounded-lg px-2 py-1 shrink-0 mt-0.5 tabular-nums border ${
                          item.kind === 'activity'
                            ? 'text-[#7DD3FC] bg-[#38BDF8]/10 border-[#38BDF8]/30 inline-flex items-center gap-1'
                            : 'text-[#F0A500] bg-[#F0A500]/10 border-[#F0A500]/30'
                        }`}
                      >
                        {item.kind === 'activity' && <FlaskConical className="w-3 h-3" />}
                        <span>{item.questionNumberLabel}</span>
                      </span>

                      <div className="space-y-1.5 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-[#9BA7B6]">
                          <span className="text-[#F0A500]">
                            {isEn ? `Lecture ${item.lectureNumber}` : `محاضرة ${item.lectureNumber}`}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span dir="ltr">{item.sourceSlide}</span>
                        </div>

                        <h2 className="text-sm sm:text-[15px] font-bold text-[#E6EDF3] leading-relaxed">
                          <MathText text={primaryQ} />
                        </h2>

                        {!isEn && (
                          <p
                            dir="ltr"
                            className="text-xs font-mono text-[#9BA7B6] leading-relaxed text-left"
                          >
                            {secondaryQ}
                          </p>
                        )}
                      </div>
                    </div>

                    <ChevronDown
                      className={`w-4 h-4 text-[#9BA7B6] shrink-0 mt-2 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#F0A500]' : ''
                      }`}
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleMastered(item.id)}
                    aria-label={
                      isMastered
                        ? isEn ? 'Unmark as mastered' : 'إلغاء علامة فهمته'
                        : isEn ? 'Mark as mastered' : 'علم إني فهمته'
                    }
                    title={
                      isMastered
                        ? isEn ? 'Mastered' : 'فهمته ✓'
                        : isEn ? 'Mark mastered' : 'علّم إنك فهمته'
                    }
                    className={`p-2 rounded-lg border shrink-0 mt-0.5 transition-colors cursor-pointer ${
                      isMastered
                        ? 'border-[#34D399]/50 bg-[#34D399]/10 text-[#34D399]'
                        : 'border-[#222E3E] bg-[#0D1117] text-[#6E7B8B] hover:text-[#E6EDF3] hover:border-[#324256]'
                    }`}
                  >
                    {isMastered ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : (
                      <Circle className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {/* Expanded Answer */}
                {isOpen && (
                  <div className="px-4 sm:px-5 pb-5 pt-4 border-t border-[#222E3E]/80 bg-[#0D131B] space-y-3">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                      <span className="text-[#34D399] font-semibold">
                        {isEn ? 'MATERIAL-BASED SOLUTION' : 'الإجابة النموذجية من الماتريال'}
                      </span>
                    </div>

                    <p className="text-sm text-[#E6EDF3] leading-7">
                      <MathText text={summary} />
                    </p>

                    {item.points.length > 0 && (
                      <ul className="space-y-2">
                        {item.points.map((pt, pIdx) => (
                          <li
                            key={pIdx}
                            className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-3 p-3 rounded-xl bg-[#111821] border border-[#222E3E] text-sm text-[#DCE3EB] leading-7"
                          >
                            {pt.label ? (
                              <bdi
                                dir="ltr"
                                className="font-math font-bold text-[#7DD3FC] bg-[#38BDF8]/10 border border-[#38BDF8]/25 rounded-md px-2 py-0.5 self-start shrink-0 text-xs mt-0.5"
                              >
                                {pt.label}
                              </bdi>
                            ) : (
                              <span className="text-[#34D399] font-mono shrink-0 mt-0.5">•</span>
                            )}
                            <span className="leading-7 min-w-0">
                              <MathText text={isEn ? pt.en : pt.ar} />
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
