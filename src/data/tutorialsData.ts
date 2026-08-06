export interface Tutorial {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  provider: string;
  category: 'Plataforma AVAMEC' | 'MEC Gestão Presente' | 'Geral';
  route: string;
  badge: string;
  stepCount: number;
  deadline?: string;
  isAvailable: boolean;
  imageType: string;
}

export const TUTORIALS_DATA: Tutorial[] = [
  {
    id: 'cadastro-avamec',
    title: 'Guia de Cadastro e Matrícula na Plataforma AVAMEC',
    subtitle: 'Trilha Formativa MEC Gestão Presente - Parte 1',
    description: 'Aprenda o passo a passo completo para cadastrar sua conta no AVAMEC via GOV.BR, efetuar a matrícula na turma e emitir seu certificado.',
    provider: 'Ofertado por NEES',
    category: 'Plataforma AVAMEC',
    route: '/cadastro-avamec',
    badge: 'Obrigatório',
    stepCount: 22,
    deadline: 'Até 31 de agosto de 2026',
    isAvailable: true,
    imageType: 'hero_avamec'
  },
  {
    id: 'sgp-rotinas-essenciais',
    title: 'Sistema Gestão Presente - Cadastro de Estudantes',
    subtitle: 'Navegação e Operações no SGP 2.0',
    description: 'Guia orientado para manutenção da consistência da base de dados educacionais da rede de ensino em conformidade com o CMDEB e LGPD.',
    provider: '',
    category: 'MEC Gestão Presente',
    route: '/sgp-rotinas-essenciais',
    badge: 'Em Breve',
    stepCount: 12,
    deadline: 'Consultar para esclarecer dúvidas',
    isAvailable: false,
    imageType: 'sgp_rotinas'
  },
  {
    id: 'validacao-dados-educacionais',
    title: 'Sistema Gestão Presente - Concluir Estudantes Retroativos',
    subtitle: 'Navegação e Operações no SGP 2.0',
    description: 'Guia orientado para manutenção da consistência da base de dados educacionais da rede de ensino em conformidade com o CMDEB e LGPD.',
    provider: '',
    category: 'MEC Gestão Presente',
    route: '/validacao-dados-educacionais',
    badge: 'Em Breve',
    stepCount: 10,
    deadline: 'Consultar para tirar dúvidas',
    isAvailable: false,
    imageType: 'validacao_dados'
  }
];
