import React, { useState } from 'react';
import { Search, CheckCircle2, Circle, ExternalLink } from 'lucide-react';
import { STEPS_DATA } from '../data/stepsData';
import { MockupScreenshots } from './MockupScreenshots';

interface Props {
  completedSteps: Record<number, boolean>;
  toggleStepComplete: (stepId: number) => void;
  onSelectStep: (stepIndex: number) => void;
}

export const FullGuideView: React.FC<Props> = ({
  completedSteps,
  toggleStepComplete,
  onSelectStep
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sectionFilter, setSectionFilter] = useState<'all' | 'cadastro' | 'matricula'>('all');

  const filteredSteps = STEPS_DATA.filter((step) => {
    const matchesSearch =
      step.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      step.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (step.details && step.details.some((d) => d.toLowerCase().includes(searchQuery.toLowerCase())));

    const matchesSection = sectionFilter === 'all' || step.section === sectionFilter;

    return matchesSearch && matchesSection;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-200 space-y-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="relative w-full md:w-96">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Buscar termo no guia (ex: GOV.BR, CPF, Turma)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold focus:ring-2 focus:ring-[#004d80] focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2 w-full md:w-auto">
            <button
              onClick={() => setSectionFilter('all')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                sectionFilter === 'all'
                  ? 'bg-[#004d80] text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Todas as Etapas (16)
            </button>
            <button
              onClick={() => setSectionFilter('cadastro')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                sectionFilter === 'cadastro'
                  ? 'bg-[#004d80] text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Parte 1: Cadastro (1-9)
            </button>
            <button
              onClick={() => setSectionFilter('matricula')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                sectionFilter === 'matricula'
                  ? 'bg-[#004d80] text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Parte 2: Matrícula (10-16)
            </button>
          </div>
        </div>
      </div>

      <div className="space-y-8">
        {filteredSteps.length === 0 ? (
          <div className="bg-white p-8 rounded-2xl text-center text-slate-500 space-y-2 border border-slate-200">
            <p className="font-bold">Nenhum passo encontrado para "{searchQuery}"</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSectionFilter('all');
              }}
              className="text-xs text-[#004d80] underline font-semibold"
            >
              Limpar filtros de busca
            </button>
          </div>
        ) : (
          filteredSteps.map((step) => {
            const isDone = completedSteps[step.id] || false;

            return (
              <div
                key={step.id}
                id={`step-${step.id}`}
                className="bg-white rounded-2xl p-6 shadow-md border border-slate-200 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative print-break-inside-avoid"
              >
                <div className="lg:col-span-6 space-y-4 text-left">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-8 h-8 rounded-xl bg-[#004d80] text-white flex items-center justify-center font-black text-xs shadow">
                        {step.id}
                      </span>
                      <span className="text-xs font-bold text-slate-400">
                        {step.sectionTitle}
                      </span>
                    </div>

                    <button
                      onClick={() => toggleStepComplete(step.id)}
                      className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                        isDone
                          ? 'bg-emerald-600 text-white shadow-sm'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {isDone ? <CheckCircle2 className="w-4 h-4" /> : <Circle className="w-4 h-4" />}
                      <span>{isDone ? 'Concluído' : 'Marcar Concluído'}</span>
                    </button>
                  </div>

                  <h3 className="text-xl font-bold text-[#004d80]">
                    {step.title}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed font-medium">
                    {step.description}
                  </p>

                  {step.linkUrl && (
                    <a
                      href={step.linkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#004d80] hover:underline"
                    >
                      <span>Acessar link do curso</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}

                  {step.details && step.details.length > 0 && (
                    <ul className="bg-slate-50 p-3.5 rounded-xl space-y-1 text-xs text-slate-600 border border-slate-200">
                      {step.details.map((d, dIdx) => (
                        <li key={dIdx} className="flex items-start gap-1.5">
                          <span className="text-[#004d80] font-bold">•</span>
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="pt-2">
                    <button
                      onClick={() => onSelectStep(step.id - 1)}
                      className="text-xs font-semibold text-slate-500 hover:text-[#004d80] transition-colors"
                    >
                      🔍 Ver esta etapa no Modo Guiado →
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <MockupScreenshots 
                    type={step.imageType} 
                    slideNumber={step.slideNumber}
                    secondarySlideNumber={step.secondarySlideNumber}
                  />
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
