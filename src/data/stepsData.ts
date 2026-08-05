export interface StepItem {
  id: number;
  section: 'cadastro' | 'matricula' | 'aviso';
  sectionTitle: string;
  title: string;
  subtitle?: string;
  description: string;
  actionText?: string;
  linkUrl?: string;
  details?: string[];
  alert?: string;
  slideNumber: number;
  secondarySlideNumber?: number;
  imageType: string;
}

export const COURSE_URL = "https://avamec.mec.gov.br/ava-mec-ws/instituicao/nees/curso/20685/compartilha";
export const DEADLINE_DATE = "31 de agosto de 2026";
export const EMAIL_SEDUC = "pedemeiato@seduc.to.gov.br";
export const EMAIL_NEES = "iagor.santos@nees.ufal.br";

export const STEPS_DATA: StepItem[] = [
  {
    id: 1,
    section: 'cadastro',
    sectionTitle: 'Parte 1: Cadastro na Plataforma AVAMEC',
    title: 'Link de Acesso ao Curso',
    description: 'Acesse o portal AVAMEC através do link direto oficial do curso Trilha Formativa MEC Gestão Presente.',
    linkUrl: COURSE_URL,
    actionText: 'Abrir Link do Curso',
    details: [
      'Utilize um navegador atualizado (Chrome, Edge ou Firefox).',
      'Caso não esteja logado, você será direcionado para a página de apresentação do curso.'
    ],
    slideNumber: 3,
    imageType: 'hero_avamec'
  },
  {
    id: 2,
    section: 'cadastro',
    sectionTitle: 'Parte 1: Cadastro na Plataforma AVAMEC',
    title: 'Iniciar Inscrição na Página do Curso',
    description: 'Na página de Informações do Curso "Trilha Formativa MEC Gestão Presente - Parte 1", clique no botão destacado "Inscrever".',
    details: [
      'Localize o card lateral direito da página.',
      'Clique no botão azul "Inscrever" para iniciar a identificação do usuário.'
    ],
    slideNumber: 4,
    imageType: 'course_info_inscrever'
  },
  {
    id: 3,
    section: 'cadastro',
    sectionTitle: 'Parte 1: Cadastro na Plataforma AVAMEC',
    title: 'Acessar com a Conta GOV.BR',
    description: 'No modal de login que aparecerá na tela, selecione a opção "Entrar com GOV.BR".',
    details: [
      'Você também pode entrar com e-mail/CPF e senha caso já possua conta AVAMEC direta.',
      'O login via GOV.BR garante a validação rápida dos dados do servidor.'
    ],
    slideNumber: 5,
    imageType: 'modal_acessar_gov'
  },
  {
    id: 4,
    section: 'cadastro',
    sectionTitle: 'Parte 1: Cadastro na Plataforma AVAMEC',
    title: 'Identificação no GOV.BR (Informe seu CPF)',
    description: 'Na página do gov.br, digite o seu CPF no campo indicado e clique no botão "Continuar".',
    details: [
      'Insira apenas os números do seu CPF.',
      'Certifique-se de que a conta gov.br está ativa.'
    ],
    slideNumber: 6,
    imageType: 'gov_cpf'
  },
  {
    id: 5,
    section: 'cadastro',
    sectionTitle: 'Parte 1: Cadastro na Plataforma AVAMEC',
    title: 'Verificação em Duas Etapas (Se ativada)',
    description: 'Se sua conta tiver a segurança de duas etapas habilitada, informe o código de verificação temporário.',
    details: [
      'Abra o aplicativo gov.br no seu smartphone.',
      'Toque na opção "Gerar código de acesso".',
      'Insira o código de 6 dígitos gerado e clique em "Confirmar".'
    ],
    slideNumber: 7,
    imageType: 'gov_2fa'
  },
  {
    id: 6,
    section: 'cadastro',
    sectionTitle: 'Parte 1: Cadastro na Plataforma AVAMEC',
    title: 'Gerar Código no Dispositivo Móvel',
    description: 'Abra o app gov.br no celular para copiar o código de acesso e colar no navegador.',
    details: [
      'O código é temporário e expira após alguns minutos.',
      'Cole na tela anterior do navegador para prosseguir.'
    ],
    slideNumber: 8,
    imageType: 'gov_app_code'
  },
  {
    id: 7,
    section: 'cadastro',
    sectionTitle: 'Parte 1: Cadastro na Plataforma AVAMEC',
    title: 'Autorizar Compartilhamento de Dados',
    description: 'Na tela de autorização do GOV.BR para o serviço AVAMEC, clique no botão "Autorizar".',
    details: [
      'Serão compartilhados dados como CPF, Nome, E-mail e Telefone para fins de cadastro.',
      'O compartilhamento é seguro e regulado pela LGPD.'
    ],
    slideNumber: 9,
    imageType: 'autorizacao_dados'
  },
  {
    id: 8,
    section: 'cadastro',
    sectionTitle: 'Parte 1: Cadastro na Plataforma AVAMEC',
    title: 'Preenchimento dos Dados Pessoais',
    description: 'Você será direcionado para a tela "Alterar perfil". Complete as informações obrigatórias solicitadas.',
    details: [
      'Verifique se o seu Nome Completo e CPF estão corretos.',
      'Preencha todos os campos com asterisco (*).'
    ],
    alert: 'Atenção: Todos os dados devem ser preenchidos corretamente para garantir a emissão correta do seu certificado.',
    slideNumber: 11,
    secondarySlideNumber: 10,
    imageType: 'alterar_perfil'
  },
  {
    id: 9,
    section: 'cadastro',
    sectionTitle: 'Parte 1: Cadastro na Plataforma AVAMEC',
    title: 'Aceite da Política de Privacidade e Salvar',
    description: 'Role até o final da página de perfil, marque a caixa "Li e estou de acordo com a Política de privacidade" e clique em "ALTERAR".',
    details: [
      'Marque também as caixas de comunicação desejadas.',
      'O botão azul "ALTERAR" salvará as informações e concluirá seu cadastro.'
    ],
    slideNumber: 12,
    secondarySlideNumber: 13,
    imageType: 'politica_privacidade'
  },

  {
    id: 10,
    section: 'matricula',
    sectionTitle: 'Parte 2: Matrícula no Curso de Formação',
    title: 'Reacessar o Link do Curso',
    description: 'Com o cadastro finalizado, acesse novamente o link do curso Trilha Formativa MEC Gestão Presente.',
    linkUrl: COURSE_URL,
    actionText: 'Abrir Link do Curso',
    details: [
      'Certifique-se de que seu nome aparece no canto superior direito do AVAMEC (logado).',
      'Acesse o link do curso para efetuar a matrícula.'
    ],
    slideNumber: 15,
    secondarySlideNumber: 14,
    imageType: 'home_avamec'
  },
  {
    id: 11,
    section: 'matricula',
    sectionTitle: 'Parte 2: Matrícula no Curso de Formação',
    title: 'Clicar no Botão "Inscrever"',
    description: 'Na página de detalhes do curso, clique novamente no botão "Inscrever" para abrir o seletor de turmas.',
    details: [
      'Agora que você está logado, o sistema abrirá a escolha de turma.'
    ],
    slideNumber: 16,
    imageType: 'course_info_inscrever'
  },
  {
    id: 12,
    section: 'matricula',
    sectionTitle: 'Parte 2: Matrícula no Curso de Formação',
    title: 'Selecionar a Turma e Confirmar Inscrição',
    description: 'No modal "Realizar inscrição no curso", selecione uma turma com vagas disponíveis (ex: turma 1 001) e clique em "Confirmar inscrição".',
    details: [
      'Escolha qualquer turma que possua vagas disponíveis.',
      'Clique em "Confirmar inscrição" para garantir a vaga.'
    ],
    slideNumber: 17,
    imageType: 'selecao_turma'
  },
  {
    id: 13,
    section: 'matricula',
    sectionTitle: 'Parte 2: Matrícula no Curso de Formação',
    title: 'Confirmação da Matrícula',
    description: 'Sua inscrição foi realizada com sucesso! Clique no botão "Fechar" no modal de confirmação.',
    details: [
      'O sistema registrará sua matrícula imediatamente.',
      'Você já está liberado para iniciar os módulos.'
    ],
    slideNumber: 18,
    imageType: 'sucesso_inscricao'
  },
  {
    id: 14,
    section: 'matricula',
    sectionTitle: 'Parte 2: Matrícula no Curso de Formação',
    title: 'Clicar no Botão "Acessar"',
    description: 'Na página do curso, o botão "Inscrever" agora mudou para "Acessar". Clique em "Acessar".',
    details: [
      'Você será redirecionado para a área de aprendizado do curso.'
    ],
    slideNumber: 19,
    imageType: 'botao_acessar'
  },
  {
    id: 15,
    section: 'matricula',
    sectionTitle: 'Parte 2: Matrícula no Curso de Formação',
    title: 'Mensagem de Boas-vindas',
    description: 'Leia o comunicado de boas-vindas da Trilha Formativa MEC Gestão Presente - Parte 1.',
    details: [
      'A trilha apresenta os fundamentos conceituais, normativos e operacionais do SGP.',
      'Você explorará rotinas de cadastro, validação e atualização de dados educacionais.'
    ],
    slideNumber: 20,
    imageType: 'boas_vindas'
  },
  {
    id: 16,
    section: 'matricula',
    sectionTitle: 'Parte 2: Matrícula no Curso de Formação',
    title: 'Iniciar o Curso',
    description: 'Clique no botão azul "INICIAR CURSO" para dar início às videoaulas e atividades do módulo.',
    details: [
      'Complete os módulos no seu próprio ritmo.',
      'Ao concluir 100% das atividades e avaliação, emita seu certificado de conclusão!'
    ],
    slideNumber: 21,
    imageType: 'iniciar_curso'
  }
];

export const FAQ_ITEMS = [
  {
    question: "O curso é obrigatório?",
    answer: "SIM! A realização do Curso 'Trilha Formativa MEC Gestão Presente - Parte 1' é OBRIGATÓRIA para todos os servidores que terão acesso ao Sistema Gestão Presente (SGP)."
  },
  {
    question: "Qual o prazo final para envio do certificado?",
    answer: `O certificado de conclusão deve ser enviado até o dia 31 de agosto de 2026 para os e-mails ${EMAIL_SEDUC} e ${EMAIL_NEES}.`
  },
  {
    question: "O que fazer se a Turma 1 001 estiver sem vagas?",
    answer: "Você pode selecionar qualquer outra turma da lista que apresente vagas disponíveis (por exemplo: turma 1 002, turma 1 003, etc.). O conteúdo e o certificado são idênticos."
  },
  {
    question: "Como faço para recuperar minha senha do GOV.BR?",
    answer: "Na tela de login do GOV.BR, clique em 'Esqueci minha senha' ou utilize a biometria/reconhecimento facial no aplicativo do gov.br no celular para redefinir sua senha."
  },
  {
    question: "Como obtenho meu certificado após concluir o curso?",
    answer: "Após concluir todas as aulas e atividades com aproveitamento mínimo na plataforma AVAMEC, acesse a aba 'Certificado' no menu lateral do curso para realizar o download em PDF."
  }
];
