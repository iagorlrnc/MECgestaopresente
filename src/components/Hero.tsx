import React, { useState } from 'react';
import { ExternalLink, Copy, Check, Sparkles, BookOpen } from 'lucide-react';
import { COURSE_URL, DEADLINE_DATE } from '../data/stepsData';

interface Props {
  completedCount: number;
  totalCount: number;
}

export const Hero: React.FC<Props> = ({ completedCount, totalCount }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(COURSE_URL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const percentage = Math.round((completedCount / totalCount) * 100);

  return (
    <section className="bg-gradient-to-b from-[#003d66] via-[#004d80] to-[#005c99] text-white pt-10 pb-14 px-4 sm:px-6 lg:px-8 shadow-md relative overflow-hidden">
      <div className="absolute -top-10 -right-10 w-96 h-96 bg-white/5 rounded-full blur-2xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-400/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-5xl mx-auto space-y-8 relative z-10 text-center">
        <div className="inline-flex flex-wrap items-center justify-center gap-2 bg-white/10 backdrop-blur border border-white/20 px-4 py-1.5 rounded-full text-xs font-semibold text-white">
          <span className="flex items-center gap-1 text-[#ffc107] font-bold">
            <Sparkles className="w-3.5 h-3.5" /> Guia de Orientação Oficial
          </span>
          <span className="text-white/40">•</span>
          <span>Plataforma AVAMEC</span>
          <span className="text-white/40">•</span>
          <span className="text-amber-200 font-bold">Prazo Limite: {DEADLINE_DATE}</span>
        </div>

        <div className="space-y-3">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight text-white">
            GUIA DE CADASTRO E MATRÍCULA <br />
            <span className="text-[#ffc107]">
              PLATAFORMA AVAMEC
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-sky-100 max-w-3xl mx-auto font-semibold leading-relaxed">
            Trilha Formativa MEC Gestão Presente — <span className="bg-[#ffc107] text-[#004d80] px-2 py-0.5 rounded font-black">PARTE 1</span>
          </p>
          <p className="text-sm text-sky-200/90 max-w-2xl mx-auto font-medium">
            Passo a passo visual e interativo para efetuar seu cadastro na plataforma AVAMEC, realizar sua matrícula na turma do curso e enviar seu certificado de conclusão SGP.
          </p>
        </div>

        <div className="bg-white text-slate-800 p-4 sm:p-6 rounded-2xl max-w-3xl mx-auto shadow-2xl space-y-4 text-left border border-slate-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#004d80]">
              <BookOpen className="w-4 h-4 text-[#004d80]" />
              Link Direto Oficial do Curso na AVAMEC
            </div>
            <span className="text-[11px] bg-emerald-100 text-emerald-800 border border-emerald-300 px-2 py-0.5 rounded font-bold">
              Link Ativo
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs font-mono text-slate-700 truncate flex-1 flex items-center justify-between">
              <span className="truncate">{COURSE_URL}</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleCopyLink}
                className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-[#004d80] text-xs font-bold px-4 py-3 rounded-xl transition-all border border-slate-300"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-600" />
                    <span>Copiado!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copiar Link</span>
                  </>
                )}
              </button>

              <a
                href={COURSE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-[#004d80] hover:bg-[#00365a] text-white text-xs font-extrabold px-5 py-3 rounded-xl shadow-md transition-all transform hover:-translate-y-0.5"
              >
                <span>Acessar AVAMEC</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="max-w-3xl mx-auto bg-white/10 backdrop-blur p-4 rounded-xl border border-white/20 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-white">
            <span>Seu Progresso no Guia:</span>
            <span>
              <strong className="text-[#ffc107] font-black">{completedCount}</strong> de {totalCount} etapas concluídas ({percentage}%)
            </span>
          </div>
          <div className="w-full h-3 bg-black/20 rounded-full overflow-hidden p-0.5 border border-white/20">
            <div
              className="h-full bg-gradient-to-r from-amber-400 via-yellow-400 to-emerald-400 rounded-full transition-all duration-500 shadow-sm"
              style={{ width: `${percentage}%` }}
            ></div>
          </div>
        </div>

      </div>
    </section>
  );
};
