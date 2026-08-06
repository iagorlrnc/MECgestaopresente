import React, { useState } from 'react';
import { ExternalLink, Copy, BookOpen, CheckCircle2 } from 'lucide-react';
import { URL_CURSO } from '../data/dadosPassos';

export const ApresentacaoPrincipal: React.FC = () => {
  const [copiado, setCopiado] = useState(false);

  const handleCopiarLink = () => {
    navigator.clipboard.writeText(URL_CURSO);
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2500);
  };

  return (
    <section className="bg-[#0f2942] text-white pt-10 pb-12 px-4 sm:px-6 lg:px-8 border-b border-[#1e3a5f] shadow-sm">
      <div className="max-w-5xl mx-auto space-y-8 text-center">
        
        <div className="space-y-4">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-white">
            <span className="text-sky-300">
              Plataforma AVAMEC
            </span><br />
            Guia de Cadastro e Matrícula
          </h1>

          <p className="text-base sm:text-lg text-slate-200 max-w-3xl mx-auto font-semibold">
            Trilha Formativa MEC Gestão Presente — <span className="bg-sky-600 text-white px-2 py-0.5 rounded font-bold text-xs uppercase tracking-wider">PARTE 1</span>
          </p>
        </div>

        <div className="bg-white text-slate-800 p-5 rounded-2xl max-w-3xl mx-auto shadow-lg space-y-4 text-left border border-slate-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0f2942]">
              <BookOpen className="w-4 h-4 text-[#0f2942]" />
              Link Oficial do Curso no AVAMEC
            </div>
            <span className="text-[11px] bg-emerald-50 text-emerald-800 border border-emerald-300 px-2.5 py-0.5 rounded font-bold">
              Link Ativo
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-xs font-mono font-semibold text-slate-800 truncate flex-1">
              <span className="truncate">{URL_CURSO}</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleCopiarLink}
                className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs px-4 py-3 rounded-xl transition-all border border-slate-300 cursor-pointer"
              >
                {copiado ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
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
                href={URL_CURSO}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-[#0f2942] hover:bg-[#1a385c] text-white text-xs font-extrabold px-5 py-3 rounded-xl shadow transition-all"
              >
                <span>Acessar AVAMEC</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
