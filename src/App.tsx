import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { InteractiveStepper } from './components/InteractiveStepper';
import { FullGuideView } from './components/FullGuideView';
import { ImportantNotice } from './components/ImportantNotice';
import { FAQSection } from './components/FAQSection';
import { STEPS_DATA } from './data/stepsData';
import { GraduationCap } from 'lucide-react';

export default function App() {
  const [viewMode, setViewMode] = useState<'stepper' | 'full'>('stepper');
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  
  const [completedSteps, setCompletedSteps] = useState<Record<number, boolean>>(() => {
    try {
      const saved = localStorage.getItem('avamec_guide_progress');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('avamec_guide_progress', JSON.stringify(completedSteps));
    } catch (e) {
      console.error('Failed to save progress to localStorage', e);
    }
  }, [completedSteps]);

  const toggleStepComplete = (stepId: number) => {
    setCompletedSteps((prev) => ({
      ...prev,
      [stepId]: !prev[stepId]
    }));
  };

  const resetProgress = () => {
    if (window.confirm('Deseja realmente reiniciar todo o progresso do guia?')) {
      setCompletedSteps({});
    }
  };

  const completedCount = Object.values(completedSteps).filter(Boolean).length;
  const totalCount = STEPS_DATA.length;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans selection:bg-[#004d80] selection:text-white">
      <Navbar
        viewMode={viewMode}
        setViewMode={setViewMode}
        completedCount={completedCount}
        totalCount={totalCount}
        onResetProgress={resetProgress}
      />

      <main className="flex-1 space-y-4">
        <Hero completedCount={completedCount} totalCount={totalCount} />

        {viewMode === 'stepper' ? (
          <InteractiveStepper
            currentStepIndex={currentStepIndex}
            setCurrentStepIndex={setCurrentStepIndex}
            completedSteps={completedSteps}
            toggleStepComplete={toggleStepComplete}
          />
        ) : (
          <FullGuideView
            completedSteps={completedSteps}
            toggleStepComplete={toggleStepComplete}
            onSelectStep={(idx) => {
              setCurrentStepIndex(idx);
              setViewMode('stepper');
            }}
          />
        )}

        <ImportantNotice />

        <FAQSection />
      </main>

      <footer className="bg-[#00365a] text-white py-10 px-4 text-center text-xs no-print border-t border-[#002844]">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="flex flex-wrap items-center justify-center gap-6 text-sky-100 font-semibold">
            <span className="flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4 text-[#ffc107]" /> Plataforma AVAMEC
            </span>
            <span>•</span>
            <span>Trilha Formativa MEC Gestão Presente - Parte 1</span>
            <span>•</span>
            <span>Sistema Gestão Presente (SGP)</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-[11px] text-sky-200/80">
            <span>Ministério da Educação (MEC)</span>
            <span>|</span>
            <span>Universidade Federal de Alagoas (UFAL / NEES)</span>
            <span>|</span>
            <span>Secretaria da Educação do Estado do Tocantins (SEDUC-TO)</span>
          </div>

          <div className="text-[11px] text-sky-200/60 pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 max-w-4xl mx-auto">
            <span>Guia de Orientação Interativo © 2026 — Todos os direitos reservados.</span>
            {completedCount > 0 && (
              <button
                onClick={resetProgress}
                className="text-sky-200 hover:text-amber-300 underline transition-colors"
              >
                Resetar meu progresso local
              </button>
            )}
          </div>
        </div>
      </footer>

    </div>
  );
}
