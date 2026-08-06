import React, { useState } from 'react';
import { 
  RotateCcw, 
  Share2, 
  Check, 
  Download, 
  LayoutList, 
  MapPin 
} from 'lucide-react';
import logoImg from '../assets/logogestaopresente.png';
import logoNeesImg from '../assets/logonees.png';
import logoSeducImg from '../assets/logoseduc.png';
import guiaPdf from '../assets/avamec/GUIA-AVAMEC.pdf';

interface PropsBarraNavegacao {
  modoVisualizacao: 'stepper' | 'full';
  definirModoVisualizacao: (modo: 'stepper' | 'full') => void;
  quantidadeConcluidos: number;
  quantidadeTotal: number;
  aoReiniciarProgresso: () => void;
}

export const BarraNavegacao: React.FC<PropsBarraNavegacao> = ({
  modoVisualizacao,
  definirModoVisualizacao,
  quantidadeConcluidos,
  quantidadeTotal,
  aoReiniciarProgresso
}) => {
  const [linkCopiado, setLinkCopiado] = useState(false);

  const handleCompartilharLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setLinkCopiado(true);
    setTimeout(() => setLinkCopiado(false), 2500);
  };

  const porcentagem = Math.round((quantidadeConcluidos / quantidadeTotal) * 100);

  return (
    <header className="bg-white border-b border-slate-200 text-slate-800 shadow-sm print:hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <img src={logoImg} alt="MEC Gestão Presente" className="h-12 w-auto object-contain" />
            </div>

            <div className="hidden lg:flex items-center gap-3 pl-4 ml-2">
              <div className="w-px h-8 bg-slate-200"></div>
              <img src={logoNeesImg} alt="NEES - UFAL" className="h-10 w-auto object-contain" />
              <div className="w-px h-8 bg-slate-200"></div>
              <img src={logoSeducImg} alt="SEDUC-TO" className="h-10 w-auto object-contain" />
            </div>
          </div>

          <div className="flex items-center gap-3">
            
            <div className="hidden md:flex items-center gap-2 bg-slate-100 border border-slate-200 px-3 py-1.5 rounded-xl text-xs text-slate-600 font-semibold">
              <span className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span>Progresso no guia</span>
              </span>
              <span className="bg-[#0f2942] text-white font-extrabold text-[10px] px-1.5 py-0.5 rounded">
                {porcentagem}%
              </span>
            </div>

            <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
              <button
                onClick={() => definirModoVisualizacao('stepper')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  modoVisualizacao === 'stepper'
                    ? 'bg-[#0f2942] text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <MapPin className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Modo Guiado</span>
              </button>

              <button
                onClick={() => definirModoVisualizacao('full')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  modoVisualizacao === 'full'
                    ? 'bg-[#0f2942] text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <LayoutList className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Visão Completa</span>
              </button>
            </div>

            <a
              href={guiaPdf}
              download="GUIA-AVAMEC.pdf"
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 border border-slate-300 transition-colors cursor-pointer flex items-center justify-center"
              title="Baixar Guia em PDF"
            >
              <Download className="w-4 h-4" />
            </a>

            <button
              onClick={handleCompartilharLink}
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 border border-slate-300 transition-colors relative cursor-pointer"
              title="Compartilhar Link do Guia"
            >
              {linkCopiado ? <Check className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4" />}
            </button>

            {quantidadeConcluidos > 0 && (
              <button
                onClick={aoReiniciarProgresso}
                className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-red-700 border border-slate-300 transition-colors cursor-pointer"
                title="Reiniciar Progresso"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            )}

          </div>

        </div>
      </div>
    </header>
  );
};
