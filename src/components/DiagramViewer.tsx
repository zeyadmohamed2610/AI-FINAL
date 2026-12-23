import { useState } from 'react';
import { Maximize2, X, ImageOff } from 'lucide-react';
import type { DiagramRef } from '../types/course';
import { useLanguage } from '../i18n/LanguageContext';
import timelineImg from '../assets/images/diagram_ai_timeline_1798036896164.jpg';
import agentImg from '../assets/images/diagram_intelligent_agent_1798036896383.jpg';
import planningImg from '../assets/images/diagram_planning_layers_1798036897446.jpg';
import bayesImg from '../assets/images/diagram_bayes_network_1798036896793.jpg';
import pytorchImg from '../assets/images/diagram_pytorch_workflow_1798036898701.jpg';

const IMAGE_MAP: Record<string, string> = {
  timeline: timelineImg,
  agent: agentImg,
  planning: planningImg,
  bayes: bayesImg,
  pytorch: pytorchImg,
};

function MlMapInteractiveSvg() {
  const { isEn } = useLanguage();
  const [selected, setSelected] = useState<'classification' | 'regression' | 'clustering' | 'pca'>('classification');

  const details: Record<typeof selected, { title: string; arabic: string; english: string; examples: string; color: string }> = {
    classification: {
      title: 'Classification (Supervised · Category)',
      arabic: 'عندك داتا فيها Labels وعايز تتنبأ بفئة منفصلة (نعم/لأ أو نوع معين).',
      english: 'You have labeled data and want to predict a discrete category (e.g., Yes/No or class type).',
      examples: 'KNN · Logistic Regression · SVM · CART · Decision Tree · Random Forest',
      color: 'text-[#38BDF8] border-[#38BDF8]/40 bg-[#38BDF8]/5',
    },
    regression: {
      title: 'Regression (Supervised · Quantity)',
      arabic: 'عندك داتا فيها Labels وعايز تتنبأ برقم مستمر أو كمية.',
      english: 'You have labeled data and want to predict a continuous numeric value or quantity.',
      examples: 'Linear Regression · Ridge · Lasso · CART · Polynomial · RF Regressor',
      color: 'text-[#34D399] border-[#34D399]/40 bg-[#34D399]/5',
    },
    clustering: {
      title: 'Clustering (Unsupervised · Grouping)',
      arabic: 'مفيش Labels! بتحاول تجمع الحالات المتشابهة في مجموعات لوحدها.',
      english: 'No labels! Group similar observations together into clusters automatically.',
      examples: 'K-means · Hierarchical Clustering',
      color: 'text-[#F0A500] border-[#F0A500]/40 bg-[#F0A500]/5',
    },
    pca: {
      title: 'Dimensionality Reduction (Unsupervised)',
      arabic: 'مفيش Labels ومش عايز تجميع؛ عايز تضغط متغيرات كتيرة لبُعدين أو تلاتة.',
      english: 'No labels and no clustering; compress many features down into 2D or 3D.',
      examples: 'PCA (Principal Component Analysis)',
      color: 'text-[#A78BFA] border-[#A78BFA]/40 bg-[#A78BFA]/5',
    },
  };

  const info = details[selected];

  return (
    <div className="p-5 sm:p-6 bg-[#0D1117] border border-[#222E3E] rounded-xl space-y-6" dir="ltr">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left: AI > ML > DL concentric hierarchy */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center">
          <div className="w-full max-w-[320px] rounded-2xl border border-[#38BDF8]/40 bg-[#38BDF8]/[0.04] p-4">
            <div className="text-xs font-mono font-semibold text-[#38BDF8] mb-2">Artificial Intelligence (AI)</div>
            <div className="rounded-xl border border-[#34D399]/40 bg-[#34D399]/[0.05] p-4">
              <div className="text-xs font-mono font-semibold text-[#34D399] mb-2">Machine Learning (ML)</div>
              <div className="rounded-lg border border-[#F0A500]/50 bg-[#F0A500]/[0.08] p-4">
                <div className="text-xs font-mono font-semibold text-[#F0A500]">Deep Learning (DL)</div>
                <p className="text-[11px] text-[#9BA7B6] mt-1 leading-relaxed">
                  Multi-layer neural networks for images, speech & complex data.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Exact decision tree from Lecture 7 Slide 13 */}
        <div className="lg:col-span-7 space-y-4">
          <div className="text-center">
            <span className="inline-block px-4 py-1.5 rounded-lg border border-[#324256] bg-[#161F2C] text-xs font-semibold text-[#E6EDF3]">
              Do you have labeled data?
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 text-center">
            <div className="space-y-2.5 p-3 rounded-xl border border-[#222E3E] bg-[#111821]">
              <div className="text-[11px] font-mono text-[#38BDF8]">Yes → Supervised</div>
              <div className="text-[11px] text-[#9BA7B6]">Predict category or quantity?</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setSelected('classification')}
                  className={`px-3 py-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                    selected === 'classification'
                      ? 'bg-[#38BDF8]/15 border-[#38BDF8] text-[#E6EDF3]'
                      : 'bg-[#161F2C] border-[#222E3E] text-[#9BA7B6] hover:text-[#E6EDF3]'
                  }`}
                >
                  Classification
                </button>
                <button
                  type="button"
                  onClick={() => setSelected('regression')}
                  className={`px-3 py-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                    selected === 'regression'
                      ? 'bg-[#34D399]/15 border-[#34D399] text-[#E6EDF3]'
                      : 'bg-[#161F2C] border-[#222E3E] text-[#9BA7B6] hover:text-[#E6EDF3]'
                  }`}
                >
                  Regression
                </button>
              </div>
            </div>

            <div className="space-y-2.5 p-3 rounded-xl border border-[#222E3E] bg-[#111821]">
              <div className="text-[11px] font-mono text-[#F0A500]">No → Unsupervised</div>
              <div className="text-[11px] text-[#9BA7B6]">Group data or reduce dims?</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setSelected('clustering')}
                  className={`px-3 py-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                    selected === 'clustering'
                      ? 'bg-[#F0A500]/15 border-[#F0A500] text-[#E6EDF3]'
                      : 'bg-[#161F2C] border-[#222E3E] text-[#9BA7B6] hover:text-[#E6EDF3]'
                  }`}
                >
                  Clustering
                </button>
                <button
                  type="button"
                  onClick={() => setSelected('pca')}
                  className={`px-3 py-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                    selected === 'pca'
                      ? 'bg-[#A78BFA]/15 border-[#A78BFA] text-[#E6EDF3]'
                      : 'bg-[#161F2C] border-[#222E3E] text-[#9BA7B6] hover:text-[#E6EDF3]'
                  }`}
                >
                  PCA / Dim. Red.
                </button>
              </div>
            </div>
          </div>

          <div className={`p-4 rounded-xl border transition-colors ${info.color}`} dir={isEn ? 'ltr' : 'rtl'}>
            <div className="font-mono text-xs font-semibold mb-1" dir="ltr">{info.title}</div>
            <p className="text-sm text-[#E6EDF3] leading-relaxed">{isEn ? info.english : info.arabic}</p>
            <p className="text-xs text-[#9BA7B6] mt-2 font-mono" dir="ltr">Algorithms: {info.examples}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function CpuGpuSvg() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-5 bg-[#0D1117] border border-[#222E3E] rounded-xl" dir="ltr">
      <div className="p-4 rounded-xl bg-[#111821] border border-[#222E3E] space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="font-display font-bold text-base text-[#38BDF8]">CPU</h4>
          <span className="text-xs font-mono text-[#9BA7B6]">Serial · General Purpose</span>
        </div>
        <div className="grid grid-cols-2 gap-2.5 max-w-[180px] mx-auto py-3">
          {[1, 2, 3, 4].map((c) => (
            <div key={c} className="h-12 rounded-lg border border-[#38BDF8]/50 bg-[#38BDF8]/10 flex items-center justify-center font-mono text-xs text-[#E6EDF3]">
              Core {c}
            </div>
          ))}
        </div>
        <p className="text-xs text-[#9BA7B6] text-center">Few powerful cores handling tasks one after another.</p>
      </div>

      <div className="p-4 rounded-xl bg-[#111821] border border-[#222E3E] space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="font-display font-bold text-base text-[#34D399]">GPU</h4>
          <span className="text-xs font-mono text-[#9BA7B6]">Parallel · Matrix Math</span>
        </div>
        <div className="grid grid-cols-8 gap-1.5 max-w-[260px] mx-auto py-3">
          {Array.from({ length: 32 }).map((_, i) => (
            <div key={i} className="h-4 rounded-[3px] border border-[#34D399]/40 bg-[#34D399]/15" />
          ))}
        </div>
        <p className="text-xs text-[#9BA7B6] text-center">Thousands of smaller cores computing tensors in parallel.</p>
      </div>
    </div>
  );
}

function GrayscaleTensorSvg() {
  const pixels = [
    [20, 80, 140, 200],
    [40, 100, 160, 220],
    [60, 120, 180, 240],
  ];
  return (
    <div className="p-5 bg-[#0D1117] border border-[#222E3E] rounded-xl space-y-4" dir="ltr">
      <div className="max-w-[360px] mx-auto space-y-2">
        <div className="flex items-center justify-between text-xs font-mono text-[#9BA7B6]">
          <span>image.shape = [3, 4]</span>
          <span>dtype = float32</span>
        </div>
        <div className="grid grid-cols-4 gap-2">
          {pixels.flat().map((val, idx) => {
            const textLight = val < 130;
            return (
              <div
                key={idx}
                className="aspect-square rounded-lg border border-[#324256] flex items-center justify-center font-mono text-sm font-semibold tabular-nums"
                style={{
                  backgroundColor: `rgb(${val}, ${val}, ${val})`,
                  color: textLight ? '#E6EDF3' : '#0B0F14',
                }}
              >
                {val}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function StripsFlowSvg() {
  return (
    <div className="p-5 bg-[#0D1117] border border-[#222E3E] rounded-xl overflow-x-auto" dir="ltr">
      <div className="min-w-[600px] grid grid-cols-5 items-center gap-2 text-xs">
        <div className="p-3 rounded-lg border border-[#324256] bg-[#111821] space-y-1">
          <div className="font-mono font-semibold text-[#9BA7B6]">s₀ (Initial)</div>
          <div className="text-[11px] text-[#E6EDF3]">Critical(A103)</div>
          <div className="text-[11px] text-[#E6EDF3]">NeedsValidation</div>
          <div className="text-[11px] text-[#F87171]">✗ Validated(A103)</div>
        </div>

        <div className="p-3 rounded-lg border border-[#38BDF8]/50 bg-[#38BDF8]/10 text-center space-y-1">
          <div className="font-mono font-semibold text-[#38BDF8]">Action 1 →</div>
          <div className="font-semibold text-[#E6EDF3]">ValidateEvidence</div>
          <div className="text-[11px] text-[#9BA7B6]">Add: Validated</div>
        </div>

        <div className="p-3 rounded-lg border border-[#324256] bg-[#111821] space-y-1">
          <div className="font-mono font-semibold text-[#9BA7B6]">s₁ (After A1)</div>
          <div className="text-[11px] text-[#E6EDF3]">Critical(A103)</div>
          <div className="text-[11px] text-[#34D399]">✓ Validated(A103)</div>
        </div>

        <div className="p-3 rounded-lg border border-[#F0A500]/50 bg-[#F0A500]/10 text-center space-y-1">
          <div className="font-mono font-semibold text-[#F0A500]">Action 2 →</div>
          <div className="font-semibold text-[#E6EDF3]">Escalate(A103)</div>
          <div className="text-[11px] text-[#9BA7B6]">Pre: Validated + Critical</div>
        </div>

        <div className="p-3 rounded-lg border border-[#34D399]/50 bg-[#34D399]/10 space-y-1">
          <div className="font-mono font-semibold text-[#34D399]">Goal G</div>
          <div className="text-[11px] text-[#E6EDF3]">✓ Validated(A103)</div>
          <div className="text-[11px] text-[#E6EDF3]">✓ Escalated(A103)</div>
        </div>
      </div>
    </div>
  );
}

export function DiagramViewer({ diagram }: { diagram: DiagramRef }) {
  const { isEn } = useLanguage();
  const [zoomed, setZoomed] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const isSvg = diagram.key.endsWith('-svg');
  const src = IMAGE_MAP[diagram.key];

  return (
    <figure className="my-6 space-y-2.5">
      <div className="flex items-center justify-between gap-4">
        <h4 className="text-sm font-semibold text-[#E6EDF3]">{diagram.title}</h4>
        {!isSvg && src && !imgFailed && (
          <button
            type="button"
            onClick={() => setZoomed(true)}
            className="inline-flex items-center gap-1.5 text-xs text-[#38BDF8] hover:text-[#7DD3FC] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            aria-label={isEn ? `Zoom image: ${diagram.title}` : `تكبير صورة ${diagram.title}`}
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>{isEn ? 'Zoom Image' : 'تكبير الصورة'}</span>
          </button>
        )}
      </div>

      {diagram.key === 'ml-map-svg' && <MlMapInteractiveSvg />}
      {diagram.key === 'cpu-gpu-svg' && <CpuGpuSvg />}
      {diagram.key === 'grayscale-svg' && <GrayscaleTensorSvg />}
      {diagram.key === 'strips-svg' && <StripsFlowSvg />}

      {!isSvg && (
        <div className="relative overflow-hidden rounded-xl border border-[#222E3E] bg-[#0D1117]">
          {!imgFailed && src ? (
            <button
              type="button"
              onClick={() => setZoomed(true)}
              className="block w-full cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0A500]"
              aria-label={isEn ? `View ${diagram.title} full size` : `عرض ${diagram.title} بالحجم الكامل`}
            >
              <img
                src={src}
                alt={diagram.alt}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full h-auto object-contain max-h-[520px] mx-auto"
              />
            </button>
          ) : (
            <div className="flex flex-col items-center justify-center gap-2 py-12 px-4 text-center text-[#9BA7B6]">
              <ImageOff className="w-7 h-7 text-[#6E7B8B]" />
              <p className="text-sm font-medium text-[#E6EDF3]">{diagram.title}</p>
              <p className="text-xs max-w-md">{diagram.caption}</p>
            </div>
          )}
        </div>
      )}

      <figcaption className="text-xs text-[#9BA7B6] leading-relaxed">{diagram.caption}</figcaption>

      {zoomed && src && !imgFailed && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={diagram.title}
          onClick={() => setZoomed(false)}
        >
          <div className="relative max-w-6xl w-full bg-[#0D1117] border border-[#222E3E] rounded-2xl p-4 sm:p-5 space-y-3" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-base font-bold text-[#E6EDF3]">{diagram.title}</h3>
              <button
                type="button"
                onClick={() => setZoomed(false)}
                className="p-2 rounded-lg border border-[#222E3E] text-[#9BA7B6] hover:text-[#E6EDF3] hover:bg-[#161F2C] cursor-pointer"
                aria-label={isEn ? 'Close preview' : 'إغلاق المعاينة'}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <img
              src={src}
              alt={diagram.alt}
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[75vh] object-contain rounded-lg"
            />
            <p className="text-xs text-[#9BA7B6]">{diagram.caption}</p>
          </div>
        </div>
      )}
    </figure>
  );
}
