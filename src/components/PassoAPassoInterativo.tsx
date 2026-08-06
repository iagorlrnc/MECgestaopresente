import React from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  CheckCircle2, 
  Circle, 
  ExternalLink, 
  Info, 
  AlertCircle,
} from 'lucide-react';
import { type ItemPasso, DADOS_PASSOS } from '../data/dadosPassos';
import { CapturasDeTelaMockup } from './CapturasDeTelaMockup';
import confetti from 'canvas-confetti';

interface PropsPassoAPassoInterativo {
  indicePassoAtual: number;
  definirIndicePassoAtual: (indice: number) => void;
  passosConcluidos: Record<number, boolean>;
  alternarConclusaoPasso: (idPasso: number) => void;
}

export const PassoAPassoInterativo: React.FC<PropsPassoAPassoInterativo> = ({
  indicePassoAtual,
  definirIndicePassoAtual,
  passosConcluidos,
  alternarConclusaoPasso
}) => {
  const passoAtual: ItemPasso = DADOS_PASSOS[indicePassoAtual];
  const totalPassos = DADOS_PASSOS.length;
  const estaConcluido = passosConcluidos[passoAtual.id] || false;

  const handleProximo = () => {
    if (!estaConcluido) {
      alternarConclusaoPasso(passoAtual.id);
      
      const novoEstadoConcluido = { ...passosConcluidos, [passoAtual.id]: true };
      const quantidadeConcluidos = Object.keys(novoEstadoConcluido).filter(
        (chave) => novoEstadoConcluido[Number(chave)]
      ).length;

      if (quantidadeConcluidos === totalPassos) {
        confetti({
          particleCount: 120,
          spread: 70,
          origin: { y: 0.6 }
        });
      }
    }
    if (indicePassoAtual < totalPassos - 1) {
      definirIndicePassoAtual(indicePassoAtual + 1);
    }
  };

  const handleAnterior = () => {
    if (indicePassoAtual > 0) {
      definirIndicePassoAtual(indicePassoAtual - 1);
    }
  };

  const handleAlternarAtual = () => {
    alternarConclusaoPasso(passoAtual.id);
    
    const novaQuantidadeConcluidos = Object.keys({ ...passosConcluidos, [passoAtual.id]: !estaConcluido }).filter(
      (chave) => ({ ...passosConcluidos, [passoAtual.id]: !estaConcluido })[Number(chave)]
    ).length;

    if (!estaConcluido && novaQuantidadeConcluidos === totalPassos) {
      confetti({
        particleCount: 120,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
      
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200">
        <div className="flex items-center justify-between text-xs font-bold text-slate-500 mb-3 px-2">
          <span>ETAPAS DO GUIA PASSO A PASSO ({indicePassoAtual + 1} DE {totalPassos})</span>
          <span className="text-[#0f2942] font-bold">{passoAtual.tituloSecao}</span>
        </div>

        <div className="flex flex-wrap items-center gap-2 p-2 py-3 overflow-x-auto max-w-full">
          {DADOS_PASSOS.map((passo, idx) => {
            const estaFeito = passosConcluidos[passo.id];
            const estaAtivo = idx === indicePassoAtual;

            return (
              <button
                key={passo.id}
                onClick={() => definirIndicePassoAtual(idx)}
                className={`flex items-center justify-center shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-xl font-extrabold text-xs sm:text-sm transition-all relative cursor-pointer ${
                  estaAtivo
                    ? 'bg-[#0f2942] text-white ring-4 ring-[#0f2942]/20 shadow-md scale-105 z-10'
                    : estaFeito
                    ? 'bg-emerald-100 text-emerald-800 border border-emerald-400 font-black hover:bg-emerald-200'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
                }`}
                title={`Passo ${passo.id}: ${passo.titulo}`}
              >
                {estaFeito && !estaAtivo ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                ) : (
                  passo.id
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Botões para telas >= 1024px (lg) acima do card */}
      <div className="hidden lg:flex items-center justify-between gap-4 bg-white p-3 sm:p-4 rounded-2xl shadow-sm border border-slate-200">
        <button
          onClick={handleAnterior}
          disabled={indicePassoAtual === 0}
          className="flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 bg-slate-100 disabled:opacity-40 text-slate-700 font-extrabold text-xs sm:text-sm rounded-xl shadow-sm border border-slate-300 hover:bg-slate-200 transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          <span>Passo Anterior</span>
        </button>
        <button
          onClick={handleProximo}
          disabled={indicePassoAtual === totalPassos - 1}
          className="flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 bg-[#0f2942] hover:bg-[#1a385c] disabled:opacity-40 text-white font-extrabold text-xs sm:text-sm rounded-xl shadow transition-colors cursor-pointer"
        >
          <span>Próximo Passo</span>
          <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-2xl p-6 shadow-md border border-slate-200 space-y-6 text-left relative overflow-hidden">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-slate-100 text-[#0f2942] border border-slate-300">
                Passo {passoAtual.id} de {totalPassos}
              </span>
              <span className="text-xs font-bold text-slate-500">
                {passoAtual.secao === 'cadastro' ? 'Parte 1: Cadastro' : 'Parte 2: Matrícula'}
              </span>
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl font-black text-[#0f2942] tracking-tight">
                {passoAtual.titulo}
              </h2>
              <p className="text-sm text-slate-700 leading-relaxed font-medium">
                {passoAtual.descricao}
              </p>
            </div>

            {passoAtual.urlLink && (
              <div className="pt-2">
                <a
                  href={passoAtual.urlLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0f2942] hover:bg-[#1a385c] text-white font-bold text-xs rounded-xl shadow transition-all"
                >
                  <span>{passoAtual.textoAcao || 'Abrir Link'}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            )}

            {passoAtual.detalhes && passoAtual.detalhes.length > 0 && (
              <div className="bg-slate-50 p-4 rounded-xl space-y-2 border border-slate-200">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#0f2942]">
                  <Info className="w-4 h-4 text-[#0f2942]" /> Orientação detalhada:
                </div>
                <ul className="space-y-1.5 text-xs text-slate-600 font-medium">
                  {passoAtual.detalhes.map((detalhe, dIdx) => (
                    <li key={dIdx} className="flex items-start gap-2">
                      <span className="text-[#0f2942] font-bold">•</span>
                      <span>{detalhe}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {passoAtual.alerta && (
              <div className="bg-sky-50 p-4 rounded-xl border border-sky-300 flex items-start gap-3 text-xs text-sky-900 font-semibold">
                <AlertCircle className="w-5 h-5 text-sky-700 shrink-0 mt-0.5" />
                <span>{passoAtual.alerta}</span>
              </div>
            )}

            <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
              <button
                onClick={handleAlternarAtual}
                className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl font-bold text-xs transition-all cursor-pointer ${
                  estaConcluido
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-300'
                }`}
              >
                {estaConcluido ? (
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
                {estaConcluido ? '✓ Etapa concluída' : 'Pendente'}
              </span>
            </div>

          </div>
        </div>

        <div className="lg:col-span-7 space-y-6">
          <CapturasDeTelaMockup 
            tipo={passoAtual.tipoImagem} 
            numeroSlide={passoAtual.numeroSlide}
            numeroPasso={passoAtual.id}
          />
        </div>

      </div>

      {/* Botões para telas < 1024px abaixo do slide */}
      <div className="flex lg:hidden items-center justify-between gap-4 bg-white p-3 sm:p-4 rounded-2xl shadow-sm border border-slate-200">
        <button
          onClick={handleAnterior}
          disabled={indicePassoAtual === 0}
          className="flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 bg-slate-100 disabled:opacity-40 text-slate-700 font-extrabold text-xs sm:text-sm rounded-xl shadow-sm border border-slate-300 hover:bg-slate-200 transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          <span>Passo Anterior</span>
        </button>
        <button
          onClick={handleProximo}
          disabled={indicePassoAtual === totalPassos - 1}
          className="flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 bg-[#0f2942] hover:bg-[#1a385c] disabled:opacity-40 text-white font-extrabold text-xs sm:text-sm rounded-xl shadow transition-colors cursor-pointer"
        >
          <span>Próximo Passo</span>
          <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>
      </div>

    </div>
  );
};
