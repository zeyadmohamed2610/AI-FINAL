import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import type { CodeBlock } from '../types/course';
import { useLanguage } from '../i18n/LanguageContext';

export function CodeBlockView({ block }: { block: CodeBlock }) {
  const { isEn } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(block.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="my-5 rounded-xl border border-[#222E3E] bg-[#0D1117] overflow-hidden">
      <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-[#222E3E] bg-[#111821]">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-xs font-medium text-[#E6EDF3] truncate">{block.label}</span>
          <span className="text-[#6E7B8B]" aria-hidden="true">·</span>
          <span className="text-[11px] font-mono text-[#9BA7B6] shrink-0">{block.language}</span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs text-[#9BA7B6] hover:text-[#E6EDF3] hover:bg-[#161F2C] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          aria-label={isEn ? `Copy code: ${block.label}` : `نسخ الكود: ${block.label}`}
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#34D399]" />
              <span className="text-[#34D399]">{isEn ? 'Copied' : 'اتنسخ'}</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>{isEn ? 'Copy' : 'نسخ'}</span>
            </>
          )}
        </button>
      </div>
      <pre className="p-4 overflow-x-auto text-xs sm:text-[13px] leading-relaxed text-[#E6EDF3] font-mono" dir="ltr">
        <code>{block.code}</code>
      </pre>
      {block.note && (
        <div className="px-4 py-2.5 border-t border-[#222E3E] bg-[#111821]/70 text-xs text-[#9BA7B6] leading-relaxed">
          {block.note}
        </div>
      )}
    </div>
  );
}
