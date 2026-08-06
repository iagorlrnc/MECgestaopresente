import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { InteractiveStepper } from '../components/InteractiveStepper';
import { FullGuideView } from '../components/FullGuideView';
import { ImportantNotice } from '../components/ImportantNotice';
import { FAQSection } from '../components/FAQSection';
import { PrintGuideView } from '../components/PrintGuideView';
import { STEPS_DATA } from '../data/stepsData';
import { GraduationCap, ArrowLeft } from 'lucide-react';

export default function AvamecGuidePage() {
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
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans selection:bg-[#0f2942] selection:text-white">
      
      <div className="sticky top-0 z-50 print:hidden">
        <div className="bg-[#0b1d30] text-white py-2 px-4 no-print border-b border-[#163350]">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs font-bold text-slate-300 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Voltar ao Início</span>
            </Link>
          </div>
        </div>

        <Navbar
          viewMode={viewMode}
          setViewMode={setViewMode}
          completedCount={completedCount}
          totalCount={totalCount}
          onResetProgress={resetProgress}
        />
      </div>

      <main className="flex-1 space-y-4 print:hidden">
        <Hero />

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
          />
        )}

        <ImportantNotice />

        <FAQSection />
      </main>

      <footer className="bg-[#0b1d30] text-white py-10 px-4 text-center text-xs no-print border-t border-[#163350] print:hidden">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="flex flex-wrap items-center justify-center gap-6 text-slate-300 font-semibold">
            <span className="flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4 text-sky-400" /> Plataforma AVAMEC
            </span>
            <span>•</span>
            <span>Trilha Formativa MEC Gestão Presente - Parte 1</span>
            <span>•</span>
            <span>Sistema Gestão Presente - SGP</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-[11px] text-slate-400">
            <span>Ministério da Educação (MEC)</span>
            <span>|</span>
            <span>Universidade Federal de Alagoas (UFAL / NEES)</span>
            <span>|</span>
            <span>Secretaria da Educação do Estado do Tocantins (SEDUC-TO)</span>
          </div>

          <div className="text-[11px] text-slate-500 pt-4 border-t border-slate-800 flex flex-col items-center justify-center text-center gap-2 max-w-4xl mx-auto">
            <span>© 2026 - Guia de Orientação </span>
            {completedCount > 0 && (
              <button
                onClick={resetProgress}
                className="text-slate-400 hover:text-slate-200 underline transition-colors cursor-pointer"
              >
                Resetar meu progresso local
              </button>
            )}
          </div>
        </div>
      </footer>

      {/* Componente impresso exclusivo para gerar PDF com todas as 22 etapas e imagens */}
      <PrintGuideView />
    </div>
  );
}
