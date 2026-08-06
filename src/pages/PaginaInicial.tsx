import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight, Clock, BookOpen, Lock, GraduationCap, HelpCircle, Mail, Copy, Check, X } from 'lucide-react';
import { DADOS_TUTORIAIS } from '../data/dadosTutoriais';
import { IMAGENS_SLIDES } from '../assets/imagensSlides';
import logoImg from '../assets/logogestaopresente.png';
import logoNeesImg from '../assets/logonees.png';
import logoSeducImg from '../assets/logoseduc.png';

export default function PaginaInicial() {
  const [consultaBusca, setConsultaBusca] = useState('');
  const [modalFaqAberto, setModalFaqAberto] = useState(false);
  const [emailFaqCopiado, setEmailFaqCopiado] = useState(false);

  useEffect(() => {
    if (modalFaqAberto) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [modalFaqAberto]);

  const tutoriaisFiltrados = DADOS_TUTORIAIS.filter((tutorial) => {
    const correspondeBusca =
      tutorial.titulo.toLowerCase().includes(consultaBusca.toLowerCase()) ||
      tutorial.subtitulo.toLowerCase().includes(consultaBusca.toLowerCase()) ||
      tutorial.descricao.toLowerCase().includes(consultaBusca.toLowerCase());
    return correspondeBusca;
  });

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans selection:bg-[#0f2942] selection:text-white">
      
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200 text-slate-800 shadow-sm">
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
              <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-slate-100 border border-slate-200 rounded-xl text-xs font-bold text-[#0f2942]">
                <GraduationCap className="w-4 h-4 text-[#0f2942]" />
                <span>Portal de Capacitação SGP</span>
              </div>

              <button
                onClick={() => setModalFaqAberto(true)}
                className="inline-flex items-center gap-2 bg-[#0f2942] hover:bg-[#1a385c] text-white font-extrabold text-xs px-4 py-2.5 rounded-xl shadow-sm transition-all cursor-pointer"
              >
                <HelpCircle className="w-3.5 h-3.5 text-sky-300" />
                <span>Suporte</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1">
        
        <section className="bg-[#0f2942] text-white py-14 px-4 sm:px-6 lg:px-8 border-b border-[#1e3a5f] shadow-sm">
          <div className="max-w-5xl mx-auto space-y-6 text-center">
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight text-white">
              Guias práticos e tutoriais
            </h1>

            <p className="text-sm sm:text-base text-slate-200 max-w-4xl mx-auto font-medium">
              Acesse abaixo os materiais e tutoriais explicativos para o uso do Sistema Gestão Presente (SGP).
            </p>

            <div className="max-w-2xl mx-auto pt-2">
              <div className="relative">
                <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Buscar tutorial por nome, tema ou palavra-chave..."
                  value={consultaBusca}
                  onChange={(e) => setConsultaBusca(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 bg-white text-slate-900 placeholder:text-slate-400 rounded-2xl text-sm font-medium shadow-md focus:ring-2 focus:ring-sky-500 focus:outline-none"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
          
          <div className="flex items-center justify-between border-b border-slate-200 pb-4">
            <div>
              <h2 className="text-2xl font-black text-[#0f2942]">Guias Práticos disponíveis</h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {tutoriaisFiltrados.map((tutorial) => (
              <div
                key={tutorial.id}
                className={`bg-white rounded-2xl overflow-hidden shadow-sm border transition-all flex flex-col justify-between ${
                  tutorial.estaDisponivel
                    ? 'border-slate-200 hover:shadow-xl hover:border-[#0f2942]/40 hover:-translate-y-0.5'
                    : 'border-slate-200 opacity-80'
                }`}
              >
                <div>
                  <div className="relative bg-[#0f2942] h-48 p-4 flex flex-col justify-between overflow-hidden">
                    {tutorial.id === 'cadastro-avamec' ? (
                      <>
                        <img 
                          src={IMAGENS_SLIDES[2]} 
                          alt={tutorial.titulo} 
                          className="absolute inset-0 w-full h-full object-cover object-top" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0f2942]/90 via-[#0f2942]/30 to-[#0f2942]/60" />
                      </>
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center text-white/30">
                        <BookOpen className="w-16 h-16" />
                      </div>
                    )}

                    <div className="flex items-center justify-between relative z-10">
                      <span className="bg-sky-600 text-white text-[10px] font-bold px-2 py-0.5 rounded tracking-wide uppercase shadow-sm">
                        {tutorial.selo}
                      </span>
                      <span className="bg-[#0f2942]/80 backdrop-blur-sm text-slate-200 text-[10px] font-bold px-2 py-0.5 rounded border border-white/20">
                        {tutorial.categoria}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 space-y-3 text-left">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 block">
                      {tutorial.provedor}
                    </span>

                    <h3 className="text-lg font-black text-[#0f2942] leading-snug">
                      {tutorial.titulo}
                    </h3>

                    <p className="text-xs text-slate-600 font-medium leading-relaxed line-clamp-3">
                      {tutorial.descricao}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0 space-y-4">
                  <div className="flex items-center justify-between text-xs text-slate-500 pt-3 border-t border-slate-100 font-semibold">
                    <span className="flex items-center gap-1">
                      <BookOpen className="w-3.5 h-3.5 text-[#0f2942]" /> {tutorial.quantidadePassos} passos
                    </span>
                    {tutorial.prazoFinal && (
                      <span className="flex items-center gap-1 text-slate-700 font-bold">
                        <Clock className="w-3.5 h-3.5 text-sky-600" />{tutorial.prazoFinal}
                      </span>
                    )}
                  </div>

                  {tutorial.estaDisponivel ? (
                    <Link
                      to={tutorial.rota}
                      className="w-full flex items-center justify-center gap-2 bg-[#0f2942] hover:bg-[#1a385c] text-white font-extrabold text-xs py-3 px-4 rounded-xl shadow transition-all group"
                    >
                      <span>Acessar Guia Passo a Passo</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  ) : (
                    <button
                      disabled
                      className="w-full flex items-center justify-center gap-2 bg-slate-100 text-slate-400 font-bold text-xs py-3 px-4 rounded-xl cursor-not-allowed border border-slate-200"
                    >
                      <Lock className="w-3.5 h-3.5" />
                      <span>Conteúdo Em Breve</span>
                    </button>
                  )}
                </div>

              </div>
            ))}
          </div>

        </section>

      </main>

      <footer className="bg-[#0b1d30] text-white py-10 px-4 text-center text-xs border-t border-[#163350]">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="flex flex-wrap items-center justify-center gap-6 text-slate-300 font-semibold">
            <span>MEC Gestão Presente</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-[11px] text-slate-400">
            <span>Ministério da Educação (MEC)</span>
            <span>|</span>
            <span>Universidade Federal de Alagoas (UFAL / NEES)</span>
          </div>

          <div className="text-[11px] text-slate-500 pt-4 border-t border-slate-800 text-center">
            <span>© 2026 — Guia de Orientação</span>
          </div>
        </div>
      </footer>

      {/* Modal Dúvidas Frequentes */}
      {modalFaqAberto && (
        <div 
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setModalFaqAberto(false)}
        >
          <div 
            className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 space-y-6 shadow-2xl border border-slate-100 text-left relative animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setModalFaqAberto(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1.5 rounded-full hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#0f2942] text-white flex items-center justify-center font-bold shrink-0 shadow-sm">
                <HelpCircle className="w-6 h-6 text-sky-300" />
              </div>
              <div>
                <h3 className="text-xl font-black text-[#0f2942]">
                  Dúvidas
                </h3>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
              Caso tenha dúvidas referente ao MEC Gestão Presente, entre em contato pelo e-mail abaixo:
            </p>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2">
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">
                Consultor Territorial do Estado do Tocantins
              </span>
              <div className="font-mono text-xs sm:text-sm font-extrabold text-[#0f2942] break-all select-all">
                iagor.santos@nees.ufal.br
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => {
                  navigator.clipboard.writeText('iagor.santos@nees.ufal.br');
                  setEmailFaqCopiado(true);
                  setTimeout(() => setEmailFaqCopiado(false), 2500);
                }}
                className="flex-1 flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs py-3 px-4 rounded-xl border border-slate-300 transition-all cursor-pointer"
              >
                {emailFaqCopiado ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-600" />
                    <span>Copiado!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-slate-500" />
                    <span>Copiar E-mail</span>
                  </>
                )}
              </button>

              <a
                href="mailto:iagor.santos@nees.ufal.br?subject=Duvida%20Trilha%20Formativa%20MEC%20Gestao%20Presente"
                className="flex-1 flex items-center justify-center gap-2 bg-[#0f2942] hover:bg-[#1a385c] text-white font-extrabold text-xs py-3 px-4 rounded-xl shadow transition-all"
              >
                <Mail className="w-4 h-4" />
                <span>Enviar E-mail</span>
              </a>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
