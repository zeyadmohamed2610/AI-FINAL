import { useMemo, useState } from 'react';
import { Search, ArrowLeft, ArrowRight } from 'lucide-react';
import { GLOSSARY_TERMS } from '../data/courseIndex';
import { normalizeSearchText } from '../utils/courseMath';
import { useLanguage } from '../i18n/LanguageContext';
import type { GlossaryTerm } from '../types/course';
import { SymbolsGuidePanel } from './SymbolsGuidePanel';

interface GlossaryViewProps {
  onSelectLecture: (lectureId: string) => void;
}

export function GlossaryView({ onSelectLecture }: GlossaryViewProps) {
  const { isEn } = useLanguage();
  const [cat, setCat] = useState<'all' | GlossaryTerm['category']>('all');
  const [query, setQuery] = useState('');
  const DirArrow = isEn ? ArrowRight : ArrowLeft;

  const categories: Array<{ id: 'all' | GlossaryTerm['category']; label: string }> = isEn
    ? [
        { id: 'all', label: 'All' },
        { id: 'foundations', label: 'AI Intro (1)' },
        { id: 'agents', label: 'Agents (2)' },
        { id: 'planning', label: 'Planning (4)' },
        { id: 'probability', label: 'Probability (5)' },
        { id: 'ml', label: 'ML (7)' },
        { id: 'pytorch', label: 'PyTorch (8)' },
      ]
    : [
        { id: 'all', label: 'الكل' },
        { id: 'foundations', label: 'مقدمة AI (1)' },
        { id: 'agents', label: 'الوكلاء (2)' },
        { id: 'planning', label: 'التخطيط (4)' },
        { id: 'probability', label: 'الاحتمالات (5)' },
        { id: 'ml', label: 'تعلم الآلة (7)' },
        { id: 'pytorch', label: 'PyTorch (8)' },
      ];

  const filtered = useMemo(() => {
    const q = normalizeSearchText(query);
    return GLOSSARY_TERMS.filter((t) => {
      if (cat !== 'all' && t.category !== cat) return false;
      if (!q) return true;
      return normalizeSearchText(`${t.term} ${t.arabicLabel} ${t.definition} ${t.definitionEn ?? ''}`).includes(q);
    });
  }, [cat, query]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <header className="space-y-3">
        <h1 className="text-3xl font-extrabold text-[#E6EDF3]">
          {isEn ? 'Glossary & Formula Sheet' : 'قاموس المصطلحات وورقة القوانين'}
        </h1>
        <p className="text-sm text-[#9BA7B6]">
          {isEn
            ? 'Your exam-night quick reference — every core definition and formula across all six lectures.'
            : 'مرجعك السريع ليلة الامتحان — كل تعريف ومعادلة من المحاضرات الستة في صفحة واحدة.'}
        </p>
      </header>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-1.5">
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCat(c.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                cat === c.id
                  ? 'bg-[#F0A500] text-[#0B0F14] border-[#F0A500]'
                  : 'bg-[#111821] text-[#9BA7B6] border-[#222E3E] hover:text-[#E6EDF3]'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search
            className={`w-4 h-4 text-[#6E7B8B] absolute top-1/2 -translate-y-1/2 pointer-events-none ${
              isEn ? 'left-3' : 'right-3'
            }`}
          />
          <label htmlFor="glossary-filter" className="sr-only">
            {isEn ? 'Filter terms' : 'فلتر المصطلحات'}
          </label>
          <input
            id="glossary-filter"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={isEn ? 'Search terms...' : 'دوّر في المصطلحات...'}
            className={`w-full py-2 rounded-xl bg-[#111821] border border-[#222E3E] text-sm text-[#E6EDF3] placeholder:text-[#6E7B8B] focus:outline-none focus:border-[#38BDF8] ${
              isEn ? 'pl-9 pr-3' : 'pr-9 pl-3'
            }`}
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="py-12 text-center rounded-2xl border border-[#222E3E] bg-[#111821] text-sm text-[#9BA7B6]">
          {isEn
            ? `No glossary terms matched "${query}".`
            : `مفيش مصطلحات مطابقة لبحثك "${query}".`}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((item) => (
            <div
              key={item.term}
              className="flex flex-col justify-between p-5 rounded-2xl border border-[#222E3E] bg-[#111821] space-y-3"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 text-xs text-[#9BA7B6]">
                  <span>{isEn ? `Lecture ${item.lectureNumber}` : `محاضرة ${item.lectureNumber}`}</span>
                  {!isEn && <span>{item.arabicLabel}</span>}
                </div>
                <h2 className="text-base font-mono font-bold text-[#38BDF8]" dir="ltr">{item.term}</h2>
                <p className="text-sm text-[#C4D0DC] leading-relaxed">
                  {isEn && item.definitionEn ? item.definitionEn : item.definition}
                </p>
                {item.formula && (
                  <div className="p-2.5 rounded-lg bg-[#0D1117] border border-[#222E3E] font-math text-xs text-[#F0A500] text-center" dir="ltr">
                    {item.formula}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => onSelectLecture(item.lectureId)}
                className="inline-flex items-center gap-1.5 text-xs text-[#9BA7B6] hover:text-[#E6EDF3] transition-colors cursor-pointer self-start pt-1"
              >
                <span>{isEn ? 'Review Lecture' : 'راجع المحاضرة'}</span>
                <DirArrow className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}

      <SymbolsGuidePanel filterLecture="all" />
    </div>
  );
}
