import { splitBidiSegments } from '../utils/bidiText';

interface MathTextProps {
  text: string;
  className?: string;
}

/**
 * Renders Arabic + inline English/Math text with strict BiDi isolation
 * and STIX Two Text font for mathematical symbols so expressions never scramble.
 */
export function MathText({ text, className = '' }: MathTextProps) {
  const segments = splitBidiSegments(text);
  return (
    <span className={className}>
      {segments.map((seg, i) => {
        if (seg.kind === 'math') {
          return (
            <bdi key={i} dir="ltr" className="math-inline">
              {seg.text}
            </bdi>
          );
        }
        if (seg.kind === 'tech') {
          return (
            <bdi key={i} dir="ltr" className="tech-inline">
              {seg.text}
            </bdi>
          );
        }
        return <span key={i}>{seg.text}</span>;
      })}
    </span>
  );
}
