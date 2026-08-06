import React, { useState } from 'react';
import { Search, CheckCircle2, Circle, ExternalLink, AlertCircle } from 'lucide-react';
import { DADOS_PASSOS } from '../data/dadosPassos';
import { CapturasDeTelaMockup } from './CapturasDeTelaMockup';

interface PropsVisualizacaoGuiaCompleto {
  passosConcluidos: Record<number, boolean>;
  alternarConclusaoPasso: (idPasso: number) => void;
}

export const VisualizacaoGuiaCompleto: React.FC<PropsVisualizacaoGuiaCompleto> = ({
  passosConcluidos,
  alternarConclusaoPasso
}) => {
  const [consultaBusca, setConsultaBusca] = useState('');
  const [filtroSecao, setFiltroSecao] = useState<'all' | 'cadastro' | 'matricula' | 'aviso'>('all');

  const passosFiltrados = DADOS_PASSOS.filter((passo) => {
    const correspondeBusca =
      passo.titulo.toLowerCase().includes(consultaBusca.toLowerCase()) ||
      passo.descricao.toLowerCase().includes(consultaBusca.toLowerCase()) ||
      (passo.detalhes && passo.detalhes.some((d) => d.toLowerCase().includes(consultaBusca.toLowerCase())));

    const correspondeSecao = filtroSecao === 'all' || passo.secao === filtroSecao;

    return correspondeBusca && correspondeSecao;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="relative w-full md:w-96">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Buscar termo no guia (ex: GOV.BR, CPF, Turma)..."
              value={consultaBusca}
              onChange={(e) => setConsultaBusca(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold focus:ring-2 focus:ring-sky-500 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            <button
              onClick={() => setFiltroSecao('all')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                filtroSecao === 'all'
                  ? 'bg-[#0f2942] text-white shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
              }`}
            >
              Todas as Etapas (22)
            </button>
            <button
              onClick={() => setFiltroSecao('cadastro')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                filtroSecao === 'cadastro'
                  ? 'bg-[#0f2942] text-white shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
              }`}
            >
              Cadastro (1-12)
            </button>
            <button
              onClick={() => setFiltroSecao('matricula')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                filtroSecao === 'matricula'
                  ? 'bg-[#0f2942] text-white shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
              }`}
            >
              Matrícula (13-20)
            </button>
            <button
              onClick={() => setFiltroSecao('aviso')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                filtroSecao === 'aviso'
                  ? 'bg-[#0f2942] text-white shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
              }`}
            >
              Aviso (21-22)
            </button>
          </div>
        </div>
      </div>

      <div className="space-y-8">
        {passosFiltrados.length === 0 ? (
          <div className="bg-white p-8 rounded-2xl text-center text-slate-500 space-y-2 border border-slate-200">
            <p className="font-bold">Nenhum passo encontrado para "{consultaBusca}"</p>
            <button
              onClick={() => {
                setConsultaBusca('');
                setFiltroSecao('all');
              }}
              className="text-xs text-[#0f2942] underline font-semibold cursor-pointer"
            >
              Limpar filtros de busca
            </button>
          </div>
        ) : (
          passosFiltrados.map((passo) => {
            const estaFeito = passosConcluidos[passo.id] || false;

            return (
              <div
                key={passo.id}
                id={`passo-${passo.id}`}
                className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative print-break-inside-avoid"
              >
                <div className="lg:col-span-6 space-y-4 text-left">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-8 h-8 rounded-xl bg-[#0f2942] text-white flex items-center justify-center font-black text-xs shadow-sm">
                        {passo.id}
                      </span>
                      <span className="text-xs font-bold text-slate-500">
                        {passo.tituloSecao}
                      </span>
                    </div>

                    <button
                      onClick={() => alternarConclusaoPasso(passo.id)}
                      className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        estaFeito
                          ? 'bg-emerald-600 text-white shadow-sm'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
                      }`}
                    >
                      {estaFeito ? <CheckCircle2 className="w-4 h-4" /> : <Circle className="w-4 h-4" />}
                      <span>{estaFeito ? 'Concluído' : 'Marcar Concluído'}</span>
                    </button>
                  </div>

                  <h3 className="text-xl font-black text-[#0f2942]">
                    {passo.titulo}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed font-medium">
                    {passo.descricao}
                  </p>

                  {passo.urlLink && (
                    <a
                      href={passo.urlLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0f2942] hover:underline"
                    >
                      <span>Acessar link do curso</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}

                  {passo.detalhes && passo.detalhes.length > 0 && (
                    <ul className="bg-slate-50 p-3.5 rounded-xl space-y-1 text-xs text-slate-600 border border-slate-200 font-medium">
                      {passo.detalhes.map((d, dIdx) => (
                        <li key={dIdx} className="flex items-start gap-1.5">
                          <span className="text-[#0f2942] font-bold">•</span>
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {passo.alerta && (
                    <div className="bg-sky-50 p-4 rounded-xl border border-sky-300 flex items-start gap-3 text-xs text-sky-900 font-semibold">
                      <AlertCircle className="w-5 h-5 text-sky-700 shrink-0 mt-0.5" />
                      <span>{passo.alerta}</span>
                    </div>
                  )}

                </div>

                <div className="lg:col-span-6">
                  <CapturasDeTelaMockup 
                    tipo={passo.tipoImagem} 
                    numeroSlide={passo.numeroSlide}
                    numeroPasso={passo.id}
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
