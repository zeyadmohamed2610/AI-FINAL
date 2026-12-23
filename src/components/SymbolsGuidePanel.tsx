import { BookText } from 'lucide-react';
import { MATH_SYMBOLS_GUIDE } from '../data/symbolsGuide';
import { useLanguage } from '../i18n/LanguageContext';
import { MathText } from './MathText';

interface SymbolsGuidePanelProps {
  filterLecture?: 'Lec 4' | 'all';
  compact?: boolean;
}

export function SymbolsGuidePanel({ filterLecture = 'all', compact = false }: SymbolsGuidePanelProps) {
  const { isEn } = useLanguage();

  const items =
    filterLecture === 'Lec 4'
      ? MATH_SYMBOLS_GUIDE.filter((s) => s.lecture.includes('Lec 4') || s.symbol === 'Π' || s.symbol === 'γ')
      : MATH_SYMBOLS_GUIDE;

  return (
    <div className="my-6 rounded-2xl border border-[#38BDF8]/30 bg-[#0D141D] p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-[#38BDF8] font-bold text-sm sm:text-base">
          <BookText className="w-4 h-4 shrink-0" />
          <span>
            {isEn
              ? 'How to Read the Math & Greek Symbols'
              : 'دليل نطق ومعنى الرموز (γ دي جاما مش Y!)'}
          </span>
        </div>
        <span className="text-[11px] font-mono text-[#7DD3FC]" dir="ltr">
          Symbol Guide
        </span>
      </div>

      <div className={`grid grid-cols-1 ${compact ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3'} gap-2.5`}>
        {items.map((entry) => (
          <div
            key={entry.symbol}
            className="p-3 rounded-xl border border-[#222E3E] bg-[#111821] space-y-1.5"
          >
            <div className="flex items-center justify-between gap-2">
              <span
                dir="ltr"
                className="font-math text-lg font-bold text-[#F0A500] bg-[#F0A500]/10 border border-[#F0A500]/25 rounded-lg px-2.5 py-0.5"
              >
                {isEn && entry.symbolEn ? entry.symbolEn : entry.symbol}
              </span>
              <span className="text-[10px] font-mono text-[#6E7B8B]" dir="ltr">
                {entry.lecture}
              </span>
            </div>

            <div className="text-xs font-semibold text-[#E6EDF3]">
              {isEn ? entry.nameEn : entry.pronunciationAr}
            </div>

            <p className="text-xs text-[#B8C4D2] leading-relaxed">
              <MathText text={isEn ? entry.meaningEn : entry.meaningAr} />
            </p>

            {(isEn ? entry.noteEn : entry.noteAr) && (
              <p className="text-[11px] text-[#7DD3FC] leading-relaxed pt-1 border-t border-[#222E3E]/70">
                {isEn ? entry.noteEn : entry.noteAr}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
