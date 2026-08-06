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
    sectionTitle: 'Parte 1: Cadastro no AVAMEC',
    title: 'Como Cadastrar na Plataforma AVAMEC?',
    description: 'Siga as etapas a seguir para realizar o seu cadastro inicial na plataforma AVAMEC e preparar sua conta para a matrícula no curso.',
    slideNumber: 2,
    imageType: 'slide_2'
  },
  {
    id: 2,
    section: 'cadastro',
    sectionTitle: 'Parte 1: Cadastro no AVAMEC',
    title: 'Link de Acesso ao Curso',
    description: 'Acesse o portal oficial do AVAMEC utilizando o link direto exclusivo do curso Trilha Formativa MEC Gestão Presente.',
    linkUrl: COURSE_URL,
    actionText: 'Abrir Link do Curso',
    details: [
      'Utilize um navegador recomendado (Chrome, Edge ou Firefox).',
      'Você será direcionado para a página oficial com informações detalhadas da formação.'
    ],
    slideNumber: 3,
    imageType: 'slide_3'
  },
  {
    id: 3,
    section: 'cadastro',
    sectionTitle: 'Parte 1: Cadastro no AVAMEC',
    title: 'Iniciar Inscrição no Curso',
    description: 'Na página de Informações do Curso "Trilha Formativa MEC Gestão Presente - Parte 1", clique no botão destacado "Inscrever".',
    details: [
      'Localize o card lateral direito da página.',
      'Clique no botão azul "Inscrever" (indicado pelo destaque em vermelho).'
    ],
    slideNumber: 4,
    imageType: 'slide_4'
  },
  {
    id: 4,
    section: 'cadastro',
    sectionTitle: 'Parte 1: Cadastro no AVAMEC',
    title: 'Modal de Acesso (Login com GOV.BR)',
    description: 'Na janela pop-up "Acessar", selecione a opção "Entrar com GOV.BR" para autenticar seus dados oficiais.',
    details: [
      'A autenticação via GOV.BR garante a validação rápida dos seus dados de servidor.',
      'Você também pode usar seu e-mail/CPF e senha caso já possua cadastro direto no AVAMEC.'
    ],
    slideNumber: 5,
    imageType: 'slide_5'
  },
  {
    id: 5,
    section: 'cadastro',
    sectionTitle: 'Parte 1: Cadastro no AVAMEC',
    title: 'Identificação no GOV.BR (CPF)',
    description: 'Na tela de acesso do portal gov.br, digite seu número de CPF no campo destacado e clique no botão "Continuar".',
    details: [
      'Insira apenas os números do seu CPF sem pontos nem hífen.',
      'Certifique-se de estar usando uma conta gov.br válida (Nível Bronze, Prata ou Ouro).'
    ],
    slideNumber: 6,
    imageType: 'slide_6'
  },
  {
    id: 6,
    section: 'cadastro',
    sectionTitle: 'Parte 1: Cadastro no AVAMEC',
    title: 'Verificação em Duas Etapas (2FA)',
    description: 'Se a verificação em duas etapas estiver habilitada em sua conta gov.br, insira o código temporário de 6 dígitos enviado ou gerado no app.',
    details: [
      'Consulte a tela do seu aplicativo gov.br no smartphone para obter o código.',
      'Digite o código e clique em "Confirmar".'
    ],
    slideNumber: 7,
    imageType: 'slide_7'
  },
  {
    id: 7,
    section: 'cadastro',
    sectionTitle: 'Parte 1: Cadastro no AVAMEC',
    title: 'Gerar Código de Acesso no Aplicativo Celular',
    description: 'Abra o aplicativo gov.br no celular, acesse a opção "Gerar código de acesso", copie os 6 dígitos e cole na tela anterior do navegador.',
    details: [
      'O código gerado é temporário e válido por alguns minutos.',
      'Essa etapa garante a segurança máxima da sua conta institucional.'
    ],
    slideNumber: 8,
    imageType: 'slide_8'
  },
  {
    id: 8,
    section: 'cadastro',
    sectionTitle: 'Parte 1: Cadastro no AVAMEC',
    title: 'Autorização de Compartilhamento de Dados Pessoais',
    description: 'Na tela de permissões do GOV.BR para o serviço AVAMEC, clique no botão azul "Autorizar".',
    details: [
      'Serão compartilhados dados como Nome, CPF, Foto e E-mail para criação do perfil.',
      'O processo atende a todas as exigências de privacidade da LGPD.'
    ],
    slideNumber: 9,
    imageType: 'slide_9'
  },
  {
    id: 9,
    section: 'cadastro',
    sectionTitle: 'Parte 1: Cadastro no AVAMEC',
    title: 'Orientações para Preenchimento dos Dados',
    description: 'A próxima etapa deve ser preenchida corretamente com seus dados pessoais para finalizar o cadastro na plataforma.',
    alert: 'Atenção: A precisão dos seus dados de perfil é fundamental para a emissão correta do seu certificado ao fim da formação.',
    slideNumber: 10,
    imageType: 'slide_10'
  },
  {
    id: 10,
    section: 'cadastro',
    sectionTitle: 'Parte 1: Cadastro no AVAMEC',
    title: 'Preenchimento e Atualização de Perfil',
    description: 'Na tela "Alterar perfil", preencha e confirme todas as informações pessoais obrigatórias sinalizadas com asterisco (*).',
    details: [
      'Confira a grafia correta do seu Nome Completo e número de CPF.',
      'Mantenha seus contatos de e-mail e telefone atualizados.'
    ],
    slideNumber: 11,
    imageType: 'slide_11'
  },
  {
    id: 11,
    section: 'cadastro',
    sectionTitle: 'Parte 1: Cadastro no AVAMEC',
    title: 'Aceite da Política de Privacidade e Salvar Perfil',
    description: 'Marque obrigatoriamente a opção "Li e estou de acordo com a Política de privacidade" e clique no botão azul "ALTERAR" para salvar seus dados.',
    details: [
      'Marque também os aceites de notificação desejados (SMS, e-mail).',
      'O clique em "ALTERAR" conclui e salva suas informações cadastrais no AVAMEC.'
    ],
    slideNumber: 12,
    imageType: 'slide_12'
  },
  {
    id: 12,
    section: 'cadastro',
    sectionTitle: 'Parte 1: Cadastro no AVAMEC',
    title: 'Página Inicial da AVAMEC (Cadastro Concluído)',
    description: 'Após salvar o perfil, você será direcionado para a página inicial da Plataforma AVAMEC. Seu cadastro foi concluído com sucesso!',
    details: [
      'Observe que o seu nome agora aparece como usuário logado na plataforma.',
      'Você já pode prosseguir para a etapa de matrícula na turma do curso.'
    ],
    slideNumber: 13,
    imageType: 'slide_13'
  },

  {
    id: 13,
    section: 'matricula',
    sectionTitle: 'Parte 2: Matrícula no Curso',
    title: 'Como Matricular no Curso de Formação?',
    description: 'Siga as etapas a seguir para realizar sua matrícula na turma do curso e dar início à capacitação.',
    slideNumber: 14,
    imageType: 'slide_14'
  },
  {
    id: 14,
    section: 'matricula',
    sectionTitle: 'Parte 2: Matrícula no Curso',
    title: 'Reacessar o Link do Curso',
    description: 'Com sua conta cadastrada e logada no AVAMEC, acesse novamente o link direto da Trilha Formativa MEC Gestão Presente.',
    linkUrl: COURSE_URL,
    actionText: 'Abrir Link do Curso',
    details: [
      'Verifique se seu usuário permanece ativo no topo do site.',
      'Abra o link direto para visualizar o botão de inscrição liberado.'
    ],
    slideNumber: 15,
    imageType: 'slide_15'
  },
  {
    id: 15,
    section: 'matricula',
    sectionTitle: 'Parte 2: Matrícula no Curso',
    title: 'Clicar no Botão "Inscrever"',
    description: 'Na página de informações do curso, clique no botão azul "Inscrever" para abrir o seletor de turmas abertas.',
    details: [
      'Como você já está autenticado, o sistema exibirá o modal com a lista de turmas com vagas.'
    ],
    slideNumber: 16,
    imageType: 'slide_16'
  },
  {
    id: 16,
    section: 'matricula',
    sectionTitle: 'Parte 2: Matrícula no Curso',
    title: 'Selecionar a Turma e Confirmar Inscrição',
    description: 'No modal "Realizar inscrição no curso", marque uma turma com vagas disponíveis (ex: turma 1 001) e clique em "Confirmar inscrição".',
    details: [
      'Caso a turma 1 001 esteja cheia, escolha a próxima turma disponível (turma 1 002, etc.).',
      'O conteúdo e o certificado emitido são exatamente os mesmos em qualquer turma.'
    ],
    slideNumber: 17,
    imageType: 'slide_17'
  },
  {
    id: 17,
    section: 'matricula',
    sectionTitle: 'Parte 2: Matrícula no Curso',
    title: 'Confirmação de Inscrição Realizada com Sucesso',
    description: 'Sua inscrição na turma foi confirmada! Visualize a mensagem "Sua inscrição foi realizada com sucesso!" e clique em "Fechar".',
    details: [
      'Sua vaga está garantida na turma selecionada.',
      'Você já está pronto para acessar todo o conteúdo pedagógico do curso.'
    ],
    slideNumber: 18,
    imageType: 'slide_18'
  },
  {
    id: 18,
    section: 'matricula',
    sectionTitle: 'Parte 2: Matrícula no Curso',
    title: 'Clicar no Botão "Acessar"',
    description: 'Na página do curso, o botão de inscrição foi atualizado para "Acessar". Clique no botão azul "Acessar" para entrar na sala do curso.',
    details: [
      'Você será direcionado para o ambiente virtual de aprendizado do SGP.'
    ],
    slideNumber: 19,
    imageType: 'slide_19'
  },
  {
    id: 19,
    section: 'matricula',
    sectionTitle: 'Parte 2: Matrícula no Curso',
    title: 'Mensagem de Boas-vindas da Formação',
    description: 'Leia o comunicado de boas-vindas apresentando os objetivos da Trilha Formativa MEC Gestão Presente - Parte 1.',
    details: [
      'A capacitação apoia os servidores no uso qualificado do Sistema Gestão Presente (SGP).',
      'Explore os conceitos normativos, operacionais e regras de cadastramento de dados educacionais.'
    ],
    slideNumber: 20,
    imageType: 'slide_20'
  },
  {
    id: 20,
    section: 'matricula',
    sectionTitle: 'Parte 2: Matrícula no Curso',
    title: 'Iniciar o Curso de Capacitação',
    description: 'Na tela do curso ativo, clique no botão destacado "INICIAR CURSO" para dar início às aulas, vídeos e atividades.',
    details: [
      'Assista aos vídeos e responda aos questionários na sequência recomendada.',
      'Ao atingir a pontuação necessária, seu certificado de conclusão estará disponível para download.'
    ],
    slideNumber: 21,
    imageType: 'slide_21'
  },
  {
    id: 21,
    section: 'aviso',
    sectionTitle: 'Envio do Certificado',
    title: 'Aviso Importante e Envio do Certificado SGP',
    description: 'A realização da formação é OBRIGATÓRIA para todos os servidores com acesso ao SGP. Envie o certificado emitido até 31 de agosto de 2026.',
    alert: 'Atenção: O certificado só é emitido 8 dias após o início do curso na AVAMEC. Inscreva-se até dia 23 de agosto para garantir a emissão e envio do comprovante até o prazo final de 31 de agosto aos e-mails pedemeiato@seduc.to.gov.br e iagor.santos@nees.ufal.br.',
    slideNumber: 22,
    imageType: 'slide_22'
  },
  {
    id: 22,
    section: 'aviso',
    sectionTitle: 'Realização e Parcerias',
    title: 'Instituições Responsáveis',
    description: 'Capacitação realizada pelo Ministério da Educação (MEC), Universidade Federal de Alagoas (UFAL / NEES) e Secretaria da Educação do Governo do Estado do Tocantins.',
    slideNumber: 23,
    imageType: 'slide_23'
  }
];

export const FAQ_ITEMS = [
  {
    question: "O curso é obrigatório?",
    answer: "SIM! A realização do Curso 'Trilha Formativa MEC Gestão Presente - Parte 1' é OBRIGATÓRIA para todos os servidores que terão acesso ao Sistema Gestão Presente (SGP)."
  },
  {
    question: "Qual o prazo final para inscrição e envio do certificado?",
    answer: `Importante: O certificado só é emitido 8 dias após o início do curso. Portanto, o prazo limite para realizar sua INSCRIÇÃO no AVAMEC é até o dia 23 de agosto de 2026, garantindo a emissão e o envio do certificado até o prazo final de 31 de agosto de 2026 para os e-mails ${EMAIL_SEDUC} e ${EMAIL_NEES}.`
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
