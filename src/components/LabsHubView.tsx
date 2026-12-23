import { AutogradTensorLab, BayesLab, MlClassifierPractice, PriorityLab } from './InteractiveLabs';
import { AiNeuralCore3D } from './AiNeuralCore3D';
import { MotionExplainer } from './MotionExplainer';
import { RevealSection } from './MotionPrimitives';
import { useLanguage } from '../i18n/LanguageContext';

export function LabsHubView() {
  const { isEn } = useLanguage();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <header className="space-y-2">
        <h1 className="text-3xl font-extrabold text-[#E6EDF3]">
          {isEn ? 'Interactive Labs & 3D Studio' : 'المعامل التفاعلية + 3D'}
        </h1>
        <p className="text-sm text-[#9BA7B6] leading-relaxed max-w-[65ch]">
          {isEn
            ? 'Instead of memorizing static numbers, drag the sliders and watch every formula and 3D model update live.'
            : 'بدل ما تقعد تحفظ الأرقام، جرّب تغيّر السلايدرز وتشوف الحسابات والمجسمات بتتحرك قدامك على طول.'}
        </p>
      </header>

      <RevealSection className="space-y-2">
        <div className="text-xs font-mono text-[#F0A500]">3D WebGL Lab · Neural Core / Tensor / Agent Loop</div>
        <AiNeuralCore3D initialMode="tensor" />
      </RevealSection>

      <RevealSection className="space-y-2">
        <div className="text-xs font-mono text-[#F0A500]">
          {isEn ? 'Interactive Explainer · Step-by-Step Concepts' : 'شرح تفاعلي · خطوات المفاهيم بالتفصيل'}
        </div>
        <MotionExplainer initialComp="bayes" />
      </RevealSection>

      <RevealSection className="space-y-2">
        <div className="text-xs font-mono text-[#F0A500]">
          {isEn ? 'Lecture 5 · Probabilistic Reasoning' : 'محاضرة 5 · Probabilistic Reasoning'}
        </div>
        <BayesLab />
      </RevealSection>

      <RevealSection className="space-y-2">
        <div className="text-xs font-mono text-[#F0A500]">
          {isEn ? 'Lecture 4 · Planning & Priority Heuristic' : 'محاضرة 4 · Planning & Priority Heuristic'}
        </div>
        <PriorityLab />
      </RevealSection>

      <RevealSection className="space-y-2">
        <div className="text-xs font-mono text-[#F0A500]">
          {isEn ? 'Lecture 8 · PyTorch Autograd & Tensors' : 'محاضرة 8 · PyTorch Autograd & Tensors'}
        </div>
        <AutogradTensorLab />
      </RevealSection>

      <RevealSection className="space-y-2">
        <div className="text-xs font-mono text-[#F0A500]">
          {isEn ? 'Lecture 7 · Machine Learning In-Class Practice' : 'محاضرة 7 · Machine Learning In-Class Practice'}
        </div>
        <MlClassifierPractice />
      </RevealSection>
    </div>
  );
}
