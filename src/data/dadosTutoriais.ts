export interface Tutorial {
  id: string;
  titulo: string;
  subtitulo: string;
  descricao: string;
  provedor: string;
  categoria: 'Plataforma AVAMEC' | 'MEC Gestão Presente' | 'Geral';
  rota: string;
  selo: string;
  quantidadePassos: number;
  prazoFinal?: string;
  estaDisponivel: boolean;
  tipoImagem: string;
}

export const DADOS_TUTORIAIS: Tutorial[] = [
  {
    id: 'cadastro-avamec',
    titulo: 'Guia de Cadastro e Matrícula na Plataforma AVAMEC',
    subtitulo: 'Trilha Formativa MEC Gestão Presente - Parte 1',
    descricao: 'Aprenda o passo a passo completo para cadastrar sua conta no AVAMEC via GOV.BR, efetuar a matrícula na turma e emitir seu certificado.',
    provedor: 'Ofertado por NEES',
    categoria: 'Plataforma AVAMEC',
    rota: '/cadastro-avamec',
    selo: 'Obrigatório',
    quantidadePassos: 22,
    prazoFinal: 'Até 31 de agosto de 2026',
    estaDisponivel: true,
    tipoImagem: 'hero_avamec'
  },
  {
    id: 'sgp-rotinas-essenciais',
    titulo: 'Sistema Gestão Presente - Cadastro de Estudantes',
    subtitulo: 'Navegação e Operações no SGP 2.0',
    descricao: 'Guia orientado para manutenção da consistência da base de dados educacionais da rede de ensino em conformidade com o CMDEB e LGPD.',
    provedor: '',
    categoria: 'MEC Gestão Presente',
    rota: '/sgp-rotinas-essenciais',
    selo: 'Em Breve',
    quantidadePassos: 12,
    prazoFinal: 'Consultar para esclarecer dúvidas',
    estaDisponivel: false,
    tipoImagem: 'sgp_rotinas'
  },
  {
    id: 'validacao-dados-educacionais',
    titulo: 'Sistema Gestão Presente - Concluir Estudantes Retroativos',
    subtitulo: 'Navegação e Operações no SGP 2.0',
    descricao: 'Guia orientado para manutenção da consistência da base de dados educacionais da rede de ensino em conformidade com o CMDEB e LGPD.',
    provedor: '',
    categoria: 'MEC Gestão Presente',
    rota: '/validacao-dados-educacionais',
    selo: 'Em Breve',
    quantidadePassos: 10,
    prazoFinal: 'Consultar para tirar dúvidas',
    estaDisponivel: false,
    tipoImagem: 'validacao_dados'
  }
];
