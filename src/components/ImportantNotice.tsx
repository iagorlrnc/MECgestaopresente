import React, { useState, useEffect } from 'react';
import { Mail, Copy, Check, Calendar, ShieldAlert } from 'lucide-react';
import { EMAIL_SEDUC, EMAIL_NEES, DEADLINE_DATE } from '../data/stepsData';

export const ImportantNotice: React.FC = () => {
  const [copiedSeduc, setCopiedSeduc] = useState(false);
  const [copiedNees, setCopiedNees] = useState(false);
  const [timeLeft, setTimeLeft] = useState<{ days: number; hours: number; minutes: number }>({
    days: 0,
    hours: 0,
    minutes: 0
  });

  useEffect(() => {
    const targetDate = new Date('2026-08-31T23:59:59').getTime();

    const updateCountdown = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        setTimeLeft({ days, hours, minutes });
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 60000);
    return () => clearInterval(interval);
  }, []);

  const handleCopy = (email: string, setCopied: (v: boolean) => void) => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section className="max-w-6xl mx-auto px-4 py-10">
      <div className="bg-gradient-to-br from-[#00365a] via-[#004d80] to-[#005c99] border-2 border-amber-400 rounded-3xl p-6 sm:p-10 shadow-2xl text-white space-y-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-amber-400/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-white/20">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#ffc107] text-[#004d80] flex items-center justify-center font-black shadow-lg shrink-0">
              <ShieldAlert className="w-8 h-8" />
            </div>
            <div className="space-y-1 text-left">
              <span className="text-xs font-black tracking-widest text-[#ffc107] uppercase">
                AVISO OBRIGATÓRIO DE CONCLUSÃO
              </span>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                Submissão do Certificado SGP
              </h2>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur border border-white/20 px-4 py-3 rounded-2xl flex items-center gap-3 text-left shadow-lg">
            <Calendar className="w-6 h-6 text-[#ffc107] shrink-0" />
            <div>
              <span className="text-[10px] text-amber-200 font-bold uppercase tracking-wider block">
                PRAZO FINAL DENTRO DE:
              </span>
              <span className="font-mono font-bold text-sm text-white">
                {timeLeft.days} dias, {timeLeft.hours}h {timeLeft.minutes}m
              </span>
            </div>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur border border-white/20 p-6 rounded-2xl text-left space-y-3 leading-relaxed">
          <p className="text-base sm:text-lg text-white font-medium">
            A realização do Curso <strong className="text-[#ffc107]">“Trilha Formativa MEC Gestão Presente - Parte 1”</strong> é <span className="bg-red-600 text-white font-black text-xs uppercase px-2 py-0.5 rounded">OBRIGATÓRIA</span> para todos os servidores que terão acesso ao Sistema Gestão Presente – SGP.
          </p>
          <p className="text-sm text-sky-100">
            Após concluir a capacitação na plataforma AVAMEC e emitir seu comprovante, envie o certificado de conclusão em formato PDF para os e-mails oficiais listados abaixo <strong className="text-[#ffc107]">até o dia {DEADLINE_DATE}</strong>.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
          <div className="bg-white text-slate-800 p-5 rounded-2xl border border-slate-100 space-y-4 shadow-lg">
            <div>
              <span className="text-[11px] font-black text-[#004d80] tracking-wider uppercase block">
                SECRETARIA DA EDUCAÇÃO - TOCANTINS
              </span>
              <p className="text-xs text-slate-500">Envio para homologação estadual</p>
            </div>

            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 font-mono text-xs font-bold text-[#004d80] truncate flex items-center justify-between">
              <span className="truncate">{EMAIL_SEDUC}</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => handleCopy(EMAIL_SEDUC, setCopiedSeduc)}
                className="flex-1 flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-[#004d80] font-bold text-xs py-2.5 px-3 rounded-xl transition-all border border-slate-300"
              >
                {copiedSeduc ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Copiado!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copiar E-mail</span>
                  </>
                )}
              </button>

              <a
                href={`mailto:${EMAIL_SEDUC}?subject=Certificado%20Trilha%20Formativa%20MEC%20Gestao%20Presente`}
                className="flex-1 flex items-center justify-center gap-2 bg-[#004d80] hover:bg-[#00365a] text-white font-extrabold text-xs py-2.5 px-3 rounded-xl shadow transition-all"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Enviar E-mail</span>
              </a>
            </div>
          </div>

          <div className="bg-white text-slate-800 p-5 rounded-2xl border border-slate-100 space-y-4 shadow-lg">
            <div>
              <span className="text-[11px] font-black text-emerald-700 tracking-wider uppercase block">
                UNIVERSIDADE FEDERAL DE ALAGOAS / NEES
              </span>
              <p className="text-xs text-slate-500">Envio para validação formativa</p>
            </div>

            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 font-mono text-xs font-bold text-[#004d80] truncate flex items-center justify-between">
              <span className="truncate">{EMAIL_NEES}</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => handleCopy(EMAIL_NEES, setCopiedNees)}
                className="flex-1 flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-[#004d80] font-bold text-xs py-2.5 px-3 rounded-xl transition-all border border-slate-300"
              >
                {copiedNees ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Copiado!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copiar E-mail</span>
                  </>
                )}
              </button>

              <a
                href={`mailto:${EMAIL_NEES}?subject=Certificado%20Trilha%20Formativa%20MEC%20Gestao%20Presente`}
                className="flex-1 flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-xs py-2.5 px-3 rounded-xl shadow transition-all"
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
