import React from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  CheckCircle2, 
  Circle, 
  ExternalLink, 
  Info, 
  AlertCircle, 
  Sparkles
} from 'lucide-react';
import { type StepItem, STEPS_DATA } from '../data/stepsData';
import { MockupScreenshots } from './MockupScreenshots';
import confetti from 'canvas-confetti';

interface Props {
  currentStepIndex: number;
  setCurrentStepIndex: (index: number) => void;
  completedSteps: Record<number, boolean>;
  toggleStepComplete: (stepId: number) => void;
}

export const InteractiveStepper: React.FC<Props> = ({
  currentStepIndex,
  setCurrentStepIndex,
  completedSteps,
  toggleStepComplete
}) => {
  const currentStep: StepItem = STEPS_DATA[currentStepIndex];
  const totalSteps = STEPS_DATA.length;
  const isCompleted = completedSteps[currentStep.id] || false;

  const handleNext = () => {
    if (currentStepIndex < totalSteps - 1) {
      setCurrentStepIndex(currentStepIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(currentStepIndex - 1);
    }
  };

  const handleToggleCurrent = () => {
    toggleStepComplete(currentStep.id);
    
    const newCompletedCount = Object.keys({ ...completedSteps, [currentStep.id]: !isCompleted }).filter(
      (key) => ({ ...completedSteps, [currentStep.id]: !isCompleted })[Number(key)]
    ).length;

    if (!isCompleted && newCompletedCount === totalSteps) {
      confetti({
        particleCount: 120,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      <div className="bg-white rounded-2xl p-4 shadow-md border border-slate-200">
        <div className="flex items-center justify-between text-xs font-bold text-slate-500 mb-3 px-2">
          <span>ETAPAS DO GUIA PASSO A PASSO ({currentStepIndex + 1} DE {totalSteps})</span>
          <span className="text-[#004d80] font-bold">{currentStep.sectionTitle}</span>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-slate-300">
          {STEPS_DATA.map((step, idx) => {
            const isDone = completedSteps[step.id];
            const isActive = idx === currentStepIndex;

            return (
              <button
                key={step.id}
                onClick={() => setCurrentStepIndex(idx)}
                className={`flex items-center justify-center shrink-0 w-9 h-9 rounded-xl font-bold text-xs transition-all relative ${
                  isActive
                    ? 'bg-[#004d80] text-white ring-4 ring-[#004d80]/20 shadow-md scale-105'
                    : isDone
                    ? 'bg-emerald-100 text-emerald-800 border border-emerald-400 font-extrabold'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
                title={`Passo ${step.id}: ${step.title}`}
              >
                {isDone && !isActive ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                ) : (
                  step.id
                )}
                {step.id === 10 && (
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#ffc107] rounded-full border-2 border-white"></span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-2xl p-6 shadow-xl border border-slate-200 space-y-6 text-left relative overflow-hidden">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-[#f0f7fc] text-[#004d80] border border-[#b3d7f0]">
                <Sparkles className="w-3.5 h-3.5 text-[#004d80]" /> Passo {currentStep.id} de {totalSteps}
              </span>
              <span className="text-xs font-bold text-slate-400">
                {currentStep.section === 'cadastro' ? 'Parte 1: Cadastro' : 'Parte 2: Matrícula'}
              </span>
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl font-black text-[#004d80] tracking-tight">
                {currentStep.title}
              </h2>
              <p className="text-sm text-slate-700 leading-relaxed font-medium">
                {currentStep.description}
              </p>
            </div>

            {currentStep.linkUrl && (
              <div className="pt-2">
                <a
                  href={currentStep.linkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#004d80] hover:bg-[#00365a] text-white font-bold text-xs rounded-xl shadow-md transition-all"
                >
                  <span>{currentStep.actionText || 'Abrir Link'}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            )}

            {currentStep.details && currentStep.details.length > 0 && (
              <div className="bg-slate-50 p-4 rounded-xl space-y-2 border border-slate-200">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#004d80]">
                  <Info className="w-4 h-4 text-[#004d80]" /> Orientação detalhada:
                </div>
                <ul className="space-y-1.5 text-xs text-slate-600">
                  {currentStep.details.map((detail, dIdx) => (
                    <li key={dIdx} className="flex items-start gap-2">
                      <span className="text-[#004d80] font-bold">•</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {currentStep.alert && (
              <div className="bg-amber-50 p-4 rounded-xl border border-amber-300 flex items-start gap-3 text-xs text-amber-900 font-semibold">
                <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <span>{currentStep.alert}</span>
              </div>
            )}

            <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
              <button
                onClick={handleToggleCurrent}
                className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl font-bold text-xs transition-all ${
                  isCompleted
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {isCompleted ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Concluído! (Desmarcar)</span>
                  </>
                ) : (
                  <>
                    <Circle className="w-4 h-4 text-slate-400" />
                    <span>Marcar como feito</span>
                  </>
                )}
              </button>

              <span className="text-[11px] text-slate-500 font-medium">
                {isCompleted ? '✓ Etapa concluída' : 'Pendente'}
              </span>
            </div>

          </div>

          <div className="flex items-center justify-between gap-4">
            <button
              onClick={handlePrev}
              disabled={currentStepIndex === 0}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-white disabled:opacity-40 text-slate-700 font-bold text-xs rounded-xl shadow border border-slate-200 hover:bg-slate-50 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Passo Anterior</span>
            </button>

            <button
              onClick={handleNext}
              disabled={currentStepIndex === totalSteps - 1}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-[#004d80] hover:bg-[#00365a] disabled:opacity-40 text-white font-bold text-xs rounded-xl shadow-md transition-colors"
            >
              <span>Próximo Passo</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs font-bold text-slate-500 px-1">
              <span>VISUALIZAÇÃO DA TELA (SLIDE {currentStep.slideNumber})</span>
              <span className="text-red-600 font-bold">Destaque vermelho = Botão a clicar</span>
            </div>

            <MockupScreenshots 
              type={currentStep.imageType} 
              slideNumber={currentStep.slideNumber}
              secondarySlideNumber={currentStep.secondarySlideNumber}
            />
          </div>
        </div>

      </div>

    </div>
  );
};
