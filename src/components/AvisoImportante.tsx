import React, { useState, useEffect } from 'react';
import { Mail, Copy, Check, Calendar, FileCheck, Info, Building2 } from 'lucide-react';
import { EMAIL_SEDUC, EMAIL_NEES, DATA_PRAZO_FINAL } from '../data/dadosPassos';

export const AvisoImportante: React.FC = () => {
  const [copiadoSeduc, setCopiadoSeduc] = useState(false);
  const [copiadoNees, setCopiadoNees] = useState(false);
  const [tempoRestante, setTempoRestante] = useState<{ dias: number; horas: number; minutos: number }>({
    dias: 0,
    horas: 0,
    minutos: 0
  });

  useEffect(() => {
    const dataAlvo = new Date('2026-08-31T23:59:59').getTime();

    const atualizarContagemRegressiva = () => {
      const agora = new Date().getTime();
      const diferenca = dataAlvo - agora;

      if (diferenca > 0) {
        const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24));
        const horas = Math.floor((diferenca % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutos = Math.floor((diferenca % (1000 * 60 * 60)) / (1000 * 60));
        setTempoRestante({ dias, horas, minutos });
      }
    };

    atualizarContagemRegressiva();
    const intervalo = setInterval(atualizarContagemRegressiva, 60000);
    return () => clearInterval(intervalo);
  }, []);

  const handleCopiar = (email: string, setCopiado: (v: boolean) => void) => {
    navigator.clipboard.writeText(email);
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2500);
  };

  return (
    <section className="max-w-6xl mx-auto px-4 py-10">
      <div className="bg-[#0f2942] border border-[#1e3a5f] rounded-3xl p-6 sm:p-10 shadow-xl text-white space-y-8">
        
        {/* Cabeçalho Institucional */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-[#1e3a5f]">
          <div className="flex items-center gap-4 text-left">
            <div className="w-12 h-12 rounded-2xl bg-[#163350] border border-[#24446b] text-white flex items-center justify-center font-bold shadow-sm shrink-0">
              <FileCheck className="w-6 h-6 text-sky-200" />
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-extrabold tracking-wider text-white uppercase bg-red-700 px-2.5 py-0.5 rounded shadow-sm">
                  CONCLUSÃO OBRIGATÓRIA
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                Aviso sobre o envio do certificado
              </h2>
            </div>
          </div>

          <div className="bg-[#1b3a5c] border border-[#264b73] px-4 py-3 rounded-2xl flex items-center gap-3 text-left shadow-sm">
            <Calendar className="w-5 h-5 text-sky-300 shrink-0" />
            <div>
              <span className="text-[10px] text-slate-300 font-bold uppercase tracking-wider block">
                Prazo Limite de Envio:
              </span>
              <span className="font-mono font-bold text-xs text-white">
                {tempoRestante.dias} dias, {tempoRestante.horas}h {tempoRestante.minutos}m restantes
              </span>
            </div>
          </div>
        </div>

        {/* Corpo do Comunicado */}
        <div className="space-y-4 text-left">
          <div className="bg-[#163350] border-l-4 border-sky-400 p-5 rounded-r-2xl space-y-2 border-y border-r border-[#24446b]">
            <p className="text-sm sm:text-base text-slate-100 font-medium leading-relaxed">
              A realização da <strong className="text-white font-extrabold">“Trilha Formativa MEC Gestão Presente - Parte 1”</strong> constitui requisito obrigatório para a concessão de acesso operacional ao Sistema Gestão Presente (SGP).
            </p>
            <p className="text-xs sm:text-sm text-slate-300 font-medium leading-relaxed">
              Após a conclusão das atividades na plataforma AVAMEC e emissão do comprovante em PDF, envie a documentação para os endereços institucionais indicados até <strong className="text-white font-bold">{DATA_PRAZO_FINAL}</strong>.
            </p>
          </div>

          {/* Alerta de Prazo de Inscrição */}
          <div className="bg-[#132d48] border-l-4 border-slate-300 p-5 rounded-r-2xl border-y border-r border-[#24446b] flex items-start gap-3.5 text-left">
            <Info className="w-5 h-5 text-sky-200 shrink-0 mt-0.5" />
            <div className="space-y-1 text-xs sm:text-sm font-medium text-slate-200 leading-relaxed">
              <span className="font-bold text-white block uppercase tracking-wider text-xs">
                Orientação sobre o Prazo de Inscrição:
              </span>
              <p>
                O certificado de conclusão é emitido pela plataforma AVAMEC decorridos <strong className="text-white">8 dias contados a partir da data de início do curso</strong>. Dessa forma, a data limite recomendada para efetuar a inscrição é <strong className="text-white font-extrabold underline">23 de agosto de 2026</strong>, assegurando tempo hábil para emissão do certificado até 31 de agosto.
              </p>
            </div>
          </div>
        </div>

        {/* Destinatários Oficiais */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left pt-2">
          
          {/* Card SEDUC */}
          <div className="bg-[#1b3a5c] p-6 rounded-2xl border border-[#264b73] space-y-4 flex flex-col justify-between shadow-sm">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-white">
                <Building2 className="w-4 h-4 text-sky-300" />
                <span className="text-xs font-black tracking-wider uppercase">
                  Secretaria da Educação do Tocantins
                </span>
              </div>
              <p className="text-xs text-slate-300 font-medium">Protocolo e validação estadual (SEDUC-TO)</p>
            </div>

            <div className="bg-[#0e243a] p-3 rounded-xl border border-[#264b73] font-mono text-xs font-bold text-sky-200 truncate flex items-center justify-between">
              <span className="truncate">{EMAIL_SEDUC}</span>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <button
                onClick={() => handleCopiar(EMAIL_SEDUC, setCopiadoSeduc)}
                className="flex-1 flex items-center justify-center gap-2 bg-[#0e243a] hover:bg-[#132c45] text-slate-200 font-bold text-xs py-2.5 px-3 rounded-xl transition-colors border border-[#264b73] cursor-pointer"
              >
                {copiadoSeduc ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-slate-300" />
                    <span>Copiar E-mail</span>
                  </>
                )}
              </button>

              <a
                href={`mailto:${EMAIL_SEDUC}?subject=Certificado%20Trilha%20Formativa%20MEC%20Gestao%20Presente`}
                className="flex-1 flex items-center justify-center gap-2 bg-[#0f2942] hover:bg-[#153452] text-white font-extrabold text-xs py-2.5 px-3 rounded-xl shadow-sm transition-colors border border-[#264b73]"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Enviar E-mail</span>
              </a>
            </div>
          </div>

          {/* Card NEES */}
          <div className="bg-[#1b3a5c] p-6 rounded-2xl border border-[#264b73] space-y-4 flex flex-col justify-between shadow-sm">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-white">
                <Building2 className="w-4 h-4 text-sky-300" />
                <span className="text-xs font-black tracking-wider uppercase">
                  NEES — UFAL
                </span>
              </div>
              <p className="text-xs text-slate-300 font-medium">Núcleo de Excelência em Tecnologias Sociais</p>
            </div>

            <div className="bg-[#0e243a] p-3 rounded-xl border border-[#264b73] font-mono text-xs font-bold text-sky-200 truncate flex items-center justify-between">
              <span className="truncate">{EMAIL_NEES}</span>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <button
                onClick={() => handleCopiar(EMAIL_NEES, setCopiadoNees)}
                className="flex-1 flex items-center justify-center gap-2 bg-[#0e243a] hover:bg-[#132c45] text-slate-200 font-bold text-xs py-2.5 px-3 rounded-xl transition-colors border border-[#264b73] cursor-pointer"
              >
                {copiadoNees ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-slate-300" />
                    <span>Copiar E-mail</span>
                  </>
                )}
              </button>

              <a
                href={`mailto:${EMAIL_NEES}?subject=Certificado%20Trilha%20Formativa%20MEC%20Gestao%20Presente`}
                className="flex-1 flex items-center justify-center gap-2 bg-[#0f2942] hover:bg-[#153452] text-white font-extrabold text-xs py-2.5 px-3 rounded-xl shadow-sm transition-colors border border-[#264b73]"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Enviar E-mail</span>
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
