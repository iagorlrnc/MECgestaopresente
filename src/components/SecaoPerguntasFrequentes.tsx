import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { ITENS_PERGUNTAS_FREQUENTES } from '../data/dadosPassos';

export const SecaoPerguntasFrequentes: React.FC = () => {
  const [indiceAberto, setIndiceAberto] = useState<number | null>(0);

  const alternarPergunta = (indice: number) => {
    setIndiceAberto(indiceAberto === indice ? null : indice);
  };

  return (
    <section className="max-w-4xl mx-auto px-4 py-10 no-print">
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200 space-y-6 text-left">
        
        <div className="flex items-center gap-3 border-b border-slate-200 pb-4">
          <div className="p-2.5 bg-slate-100 text-[#0f2942] rounded-xl font-bold border border-slate-200">
            <HelpCircle className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-black text-[#0f2942]">
              Dúvidas Frequentes (FAQ)
            </h3>
            <p className="text-xs text-slate-500 font-medium">
              Respostas rápidas para as dúvidas mais comuns durante o processo de cadastro e matrícula na AVAMEC.
            </p>
          </div>
        </div>

        <div className="space-y-3">
          {ITENS_PERGUNTAS_FREQUENTES.map((item, idx) => {
            const estaAberto = indiceAberto === idx;

            return (
              <div
                key={idx}
                className="border border-slate-200 rounded-2xl overflow-hidden transition-all"
              >
                <button
                  onClick={() => alternarPergunta(idx)}
                  className="w-full flex items-center justify-between p-4 text-left font-bold text-sm text-[#0f2942] hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <span>{item.pergunta}</span>
                  {estaAberto ? (
                    <ChevronUp className="w-4 h-4 text-[#0f2942] shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                  )}
                </button>

                {estaAberto && (
                  <div className="p-4 text-xs text-slate-700 border-t border-slate-100 leading-relaxed bg-slate-50 font-medium">
                    {item.resposta}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
