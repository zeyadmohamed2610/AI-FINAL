import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X, ArrowLeft, ArrowRight } from 'lucide-react';
import { GLOSSARY_TERMS, LECTURES, LECTURES_EN } from '../data/courseIndex';
import { filterSearchItems, type SearchHit } from '../utils/courseMath';
import { useLanguage } from '../i18n/LanguageContext';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onNavigateLecture: (lectureId: string, sectionId?: string) => void;
  onNavigateGlossary: () => void;
}

export function SearchModal({ open, onClose, onNavigateLecture, onNavigateGlossary }: SearchModalProps) {
  const { isEn } = useLanguage();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const DirArrow = isEn ? ArrowRight : ArrowLeft;

  const allItems = useMemo<SearchHit[]>(() => {
    const items: SearchHit[] = [];
    const sourceLectures = isEn ? LECTURES_EN : LECTURES;
    for (const lec of sourceLectures) {
      items.push({
        type: 'lecture',
        id: lec.id,
        lectureId: lec.id,
        lectureNumber: lec.number,
        title: isEn ? `Lecture ${lec.number}: ${lec.englishTitle}` : `${lec.displayLabel}: ${lec.title}`,
        subtitle: isEn ? `${lec.subtitle}` : `${lec.englishTitle} · ${lec.subtitle}`,
      });
      for (const sec of lec.sections) {
        items.push({
          type: 'section',
          id: `${lec.id}-${sec.id}`,
          lectureId: lec.id,
          lectureNumber: lec.number,
          sectionId: sec.id,
          title: isEn ? sec.title : sec.title,
          subtitle: isEn
            ? `Lecture ${lec.number} · ${sec.intro.slice(0, 80)}`
            : `${lec.displayLabel} · ${sec.englishSubtitle ?? sec.intro.slice(0, 80)}`,
        });
      }
    }
    for (const g of GLOSSARY_TERMS) {
      items.push({
        type: 'glossary',
        id: `gl-${g.term}`,
        lectureId: g.lectureId,
        lectureNumber: g.lectureNumber,
        title: isEn ? g.term : `${g.term} — ${g.arabicLabel}`,
        subtitle: isEn && g.definitionEn ? g.definitionEn : g.definition,
      });
    }
    return items;
  }, [isEn]);

  const results = useMemo(() => filterSearchItems(allItems, query).slice(0, 12), [allItems, query]);

  useEffect(() => {
    if (!open) return;
    setTimeout(() => inputRef.current?.focus(), 40);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const typeLabel: Record<SearchHit['type'], string> = isEn
    ? {
        lecture: 'Lecture',
        section: 'Section',
        glossary: 'Term',
      }
    : {
        lecture: 'محاضرة',
        section: 'فقرة شرح',
        glossary: 'مصطلح',
      };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 pt-16 sm:pt-24 px-4"
      role="dialog"
      aria-modal="true"
      aria-label={isEn ? 'Search course' : 'البحث في المادة'}
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-[#111821] border border-[#324256] rounded-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#222E3E]">
          <Search className="w-4 h-4 text-[#9BA7B6] shrink-0" />
          <label htmlFor="course-search-input" className="sr-only">
            {isEn ? 'Search lectures or terms' : 'ابحث في المحاضرات أو المصطلحات'}
          </label>
          <input
            ref={inputRef}
            id="course-search-input"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              isEn
                ? 'Search: Bayes, STRIPS, PyTorch, PEAS, planning...'
                : 'ابحث عن: Bayes، STRIPS، PyTorch، PEAS، بايز، التخطيط...'
            }
            className="w-full bg-transparent text-sm text-[#E6EDF3] placeholder:text-[#6E7B8B] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-xs text-[#9BA7B6] hover:text-[#E6EDF3] cursor-pointer whitespace-nowrap"
            >
              {isEn ? 'Clear' : 'مسح'}
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#9BA7B6] hover:text-[#E6EDF3] hover:bg-[#161F2C] cursor-pointer"
            aria-label={isEn ? 'Close search' : 'إغلاق البحث'}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto divide-y divide-[#222E3E]/70">
          {results.length === 0 ? (
            <div className="py-10 px-4 text-center space-y-1">
              <p className="text-sm font-medium text-[#E6EDF3]">
                {isEn ? `No results matched "${query}"` : `مفيش نتيجة مطابقة لـ "${query}"`}
              </p>
              <p className="text-xs text-[#9BA7B6]">
                {isEn
                  ? 'Try keywords like: Bayes, planning, ML, Tensor, PEAS.'
                  : 'جرّب كلمة أبسط زي: بايز، التخطيط، ML، Tensor، PEAS.'}
              </p>
            </div>
          ) : (
            results.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  if (item.type === 'glossary') {
                    onNavigateGlossary();
                  } else {
                    onNavigateLecture(item.lectureId, item.sectionId);
                  }
                  onClose();
                }}
                className={`w-full flex items-center justify-between gap-4 px-4 py-3 hover:bg-[#161F2C] transition-colors cursor-pointer ${
                  isEn ? 'text-left' : 'text-right'
                }`}
              >
                <div className="min-w-0 space-y-0.5">
                  <div className="flex items-center gap-2 text-xs text-[#9BA7B6]">
                    <span>{typeLabel[item.type]}</span>
                    <span aria-hidden="true">·</span>
                    <span>{isEn ? `Lecture ${item.lectureNumber}` : `محاضرة ${item.lectureNumber}`}</span>
                  </div>
                  <div className="text-sm font-medium text-[#E6EDF3] truncate">{item.title}</div>
                  <div className="text-xs text-[#9BA7B6] truncate">{item.subtitle}</div>
                </div>
                <DirArrow className="w-4 h-4 text-[#6E7B8B] shrink-0" />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
