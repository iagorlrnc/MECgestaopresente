import React from 'react';
import { LayoutList, Compass, Printer, CheckCircle, GraduationCap, RotateCcw } from 'lucide-react';

interface Props {
  viewMode: 'stepper' | 'full';
  setViewMode: (mode: 'stepper' | 'full') => void;
  completedCount: number;
  totalCount: number;
  onResetProgress: () => void;
}

export const Navbar: React.FC<Props> = ({
  viewMode,
  setViewMode,
  completedCount,
  totalCount,
  onResetProgress
}) => {
  const handlePrint = () => {
    window.print();
  };

  const percentage = Math.round((completedCount / totalCount) * 100);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200 text-slate-800 shadow-sm no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#004d80] flex items-center justify-center shadow-md text-white font-bold">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div className="text-left">
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-lg tracking-tight text-[#004d80] block leading-tight">
                    AVAMEC
                  </span>
                  <span className="bg-[#ffc107] text-[#004d80] text-[10px] font-black px-1.5 py-0.2 rounded uppercase">
                    Guia SGP
                  </span>
                </div>
                <span className="text-[11px] text-slate-500 block font-medium">
                  Trilha Formativa MEC Gestão Presente • SEDUC TO & NEES
                </span>
              </div>
            </div>

            <div className="hidden lg:flex items-center gap-2 border-l border-slate-200 pl-4 ml-2">
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-sky-50 text-[#004d80] border border-sky-200">
                SEDUC-TO
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200">
                UFAL / NEES
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-50 text-amber-900 border border-amber-200">
                MEC
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 bg-slate-100 px-3.5 py-1.5 rounded-full border border-slate-200 text-xs text-slate-700">
              <CheckCircle className={`w-4 h-4 ${completedCount === totalCount ? 'text-emerald-600' : 'text-[#004d80]'}`} />
              <span>
                <strong className="text-[#004d80] font-bold">{completedCount}</strong>/{totalCount} concluídos
              </span>
              <span className="bg-[#004d80] text-white px-2 py-0.5 rounded-full text-[10px] font-bold">
                {percentage}%
              </span>
            </div>

            <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
              <button
                onClick={() => setViewMode('stepper')}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  viewMode === 'stepper'
                    ? 'bg-[#004d80] text-white shadow-sm'
                    : 'text-slate-600 hover:text-[#004d80]'
                }`}
                title="Modo Guiado Passo a Passo"
              >
                <Compass className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Modo Guiado</span>
              </button>

              <button
                onClick={() => setViewMode('full')}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  viewMode === 'full'
                    ? 'bg-[#004d80] text-white shadow-sm'
                    : 'text-slate-600 hover:text-[#004d80]'
                }`}
                title="Visão Geral Completa"
              >
                <LayoutList className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Visão Completa</span>
              </button>
            </div>

            {completedCount > 0 && (
              <button
                onClick={onResetProgress}
                className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-amber-700 border border-slate-200 transition-colors"
                title="Resetar Progresso Marcado"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            )}

            <button
              onClick={handlePrint}
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-[#004d80] border border-slate-200 transition-colors"
              title="Imprimir ou Salvar PDF"
            >
              <Printer className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>
    </header>
  );
};
