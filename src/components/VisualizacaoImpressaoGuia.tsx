import React from 'react';
import { DADOS_PASSOS } from '../data/dadosPassos';
import { IMAGENS_SLIDES } from '../assets/imagensSlides';
import logoImg from '../assets/logogestaopresente.png';
import logoNeesImg from '../assets/logonees.png';
import logoSeducImg from '../assets/logoseduc.png';

export const VisualizacaoImpressaoGuia: React.FC = () => {
  return (
    <div className="hidden print:block max-w-5xl mx-auto p-4 space-y-6 bg-white text-slate-900">
      <div className="border-b-2 border-[#0f2942] pb-4 space-y-3">
        <div className="flex items-center justify-between">
          <img src={logoImg} alt="MEC Gestão Presente" className="h-10 w-auto object-contain" />
          <div className="flex items-center gap-3">
            <img src={logoNeesImg} alt="NEES" className="h-8 w-auto object-contain" />
            <span className="text-slate-300 text-base">|</span>
            <img src={logoSeducImg} alt="SEDUC-TO" className="h-8 w-auto object-contain" />
          </div>
        </div>

        <div>
          <h1 className="text-xl font-black text-[#0f2942]">
            Guia Prático de Cadastro e Matrícula na Plataforma AVAMEC
          </h1>
          <p className="text-xs font-semibold text-slate-600">
            Trilha Formativa MEC Gestão Presente — Parte 1 (22 Etapas Ilustradas Passo a Passo)
          </p>
        </div>
      </div>

      <div className="space-y-6">
        {DADOS_PASSOS.map((passo) => (
          <div
            key={passo.id}
            className="print-break-inside-avoid border border-slate-300 rounded-xl p-4 space-y-3 bg-white"
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-2">
              <div className="flex items-center gap-2">
                <span className="bg-[#0f2942] text-white font-black px-2.5 py-0.5 rounded text-xs">
                  Passo {passo.id} de 22
                </span>
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  {passo.tituloSecao}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-12 gap-4 items-start">
              <div className="col-span-5 space-y-2 text-left">
                <h3 className="text-sm font-black text-[#0f2942] leading-snug">
                  {passo.titulo}
                </h3>
                <p className="text-[11px] text-slate-700 leading-relaxed font-medium">
                  {passo.descricao}
                </p>

                {passo.detalhes && passo.detalhes.length > 0 && (
                  <ul className="space-y-1 text-[10px] text-slate-600 bg-slate-50 p-2.5 rounded-lg border border-slate-200 font-medium">
                    {passo.detalhes.map((d, dIdx) => (
                      <li key={dIdx} className="flex items-start gap-1">
                        <span className="text-[#0f2942] font-bold">•</span>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {passo.alerta && (
                  <div className="bg-sky-50 p-2.5 rounded-lg border border-sky-300 text-[10px] text-sky-900 font-semibold">
                    <span>{passo.alerta}</span>
                  </div>
                )}
              </div>

              <div className="col-span-7">
                {IMAGENS_SLIDES[passo.numeroSlide] && (
                  <img
                    src={IMAGENS_SLIDES[passo.numeroSlide]}
                    alt={`Slide ${passo.numeroSlide} - ${passo.titulo}`}
                    className="w-full h-auto rounded-lg border border-slate-300 object-contain"
                  />
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-slate-300 pt-3 text-center text-[10px] text-slate-500 font-medium">
        Documento oficial impresso via Portal de Tutoriais MEC Gestão Presente — SEDUC TO & NEES / UFAL
      </div>
    </div>
  );
};
