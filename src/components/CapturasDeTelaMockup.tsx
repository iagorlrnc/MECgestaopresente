import React, { useState, useEffect } from 'react';
import { IMAGENS_SLIDES } from '../assets/imagensSlides';
import { ZoomIn, X, Maximize2 } from 'lucide-react';

interface PropsCapturasDeTelaMockup {
  tipo?: string;
  numeroSlide?: number;
  numeroSlideSecundario?: number;
  numeroPasso?: number;
}

const TIPO_PARA_SLIDE: Record<string, number> = {
  hero_avamec: 3,
  course_info_inscrever: 4,
  modal_acessar_gov: 5,
  gov_cpf: 6,
  gov_2fa: 7,
  gov_app_code: 8,
  autorizacao_dados: 9,
  alterar_perfil: 11,
  politica_privacidade: 12,
  home_avamec: 15,
  selecao_turma: 17,
  sucesso_inscricao: 18,
  botao_acessar: 19,
  boas_vindas: 20,
  iniciar_curso: 21,
  aviso_certificado: 22,
};

export const CapturasDeTelaMockup: React.FC<PropsCapturasDeTelaMockup> = ({
  tipo,
  numeroSlide,
  numeroSlideSecundario,
  numeroPasso
}) => {
  const [imagemModalAtiva, setImagemModalAtiva] = useState<string | null>(null);

  useEffect(() => {
    if (imagemModalAtiva) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [imagemModalAtiva]);

  const idSlidePrincipal = numeroSlide || (tipo ? TIPO_PARA_SLIDE[tipo] : 1) || 1;
  const numeroPassoExibicao = numeroPasso ?? (numeroSlide ? numeroSlide - 1 : idSlidePrincipal);
  const imagemPrincipalSrc = IMAGENS_SLIDES[idSlidePrincipal];
  const imagemSecundariaSrc = numeroSlideSecundario ? IMAGENS_SLIDES[numeroSlideSecundario] : null;

  return (
    <div className="space-y-4 text-left">
      {imagemSecundariaSrc && (
        <div className="bg-white rounded-2xl p-2 shadow-sm border border-slate-200 text-left overflow-hidden">
          <div className="flex items-center justify-between text-[11px] font-bold text-slate-500 px-3 py-1.5 border-b border-slate-100">
            <span>SLIDE ANTERIOR ({numeroSlideSecundario}.png)</span>
            <span className="text-[#0f2942]">Contexto da Etapa</span>
          </div>
          <div 
            onClick={() => setImagemModalAtiva(imagemSecundariaSrc)}
            className="relative group cursor-pointer overflow-hidden rounded-xl bg-slate-100 mt-2"
          >
            <img 
              src={imagemSecundariaSrc} 
              alt={`Slide ${numeroSlideSecundario}`}
              className="w-full h-auto object-cover rounded-xl transition-transform duration-300 group-hover:scale-[1.02]" 
            />
            <div className="absolute inset-0 bg-[#0f2942]/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white font-bold text-xs gap-1.5">
              <ZoomIn className="w-5 h-5" /> Ampliar Slide
            </div>
          </div>
        </div>
      )}

      <div className="bg-white rounded-2xl p-2.5 shadow-sm border border-slate-200 text-left overflow-hidden relative">
        <div className="flex items-center justify-between text-xs font-extrabold text-slate-700 px-3 py-2 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <span className="text-[#0f2942]">ETAPA {numeroPassoExibicao}</span>
          </div>
          <button 
            onClick={() => setImagemModalAtiva(imagemPrincipalSrc)}
            className="flex items-center gap-1 text-[11px] text-[#0f2942] hover:underline font-bold bg-slate-100 px-2.5 py-1 rounded-lg border border-slate-300 cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5" /> Ampliar Imagem
          </button>
        </div>

        <div 
          onClick={() => setImagemModalAtiva(imagemPrincipalSrc)}
          className="relative group cursor-pointer overflow-hidden rounded-xl bg-slate-50 mt-2 border border-slate-100"
        >
          <img 
            src={imagemPrincipalSrc} 
            alt={`Slide ${idSlidePrincipal}`}
            className="w-full h-auto object-contain rounded-xl shadow-inner transition-transform duration-300 group-hover:scale-[1.01]" 
          />
          <div className="absolute inset-0 bg-[#0f2942]/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white font-black text-sm gap-2 backdrop-blur-[2px]">
            <ZoomIn className="w-6 h-6" /> Clique para Zoom em Alta Definição
          </div>
        </div>
      </div>

      {imagemModalAtiva && (
        <div 
          onClick={() => setImagemModalAtiva(null)}
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 cursor-zoom-out animate-fadeIn"
        >
          <div 
            className="relative max-w-6xl max-h-[92vh] overflow-hidden rounded-2xl border border-slate-700 shadow-2xl bg-black cursor-default"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setImagemModalAtiva(null)}
              className="absolute top-4 right-4 z-50 bg-black/70 hover:bg-red-600 text-white p-2.5 rounded-full shadow-lg transition-colors cursor-pointer"
              title="Fechar (ESC)"
            >
              <X className="w-6 h-6" />
            </button>
            <img 
              src={imagemModalAtiva} 
              alt="Slide Ampliado"
              className="w-full h-auto max-h-[88vh] object-contain mx-auto rounded-xl" 
            />
          </div>
        </div>
      )}
    </div>
  );
};
