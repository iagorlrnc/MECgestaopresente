export interface ItemPasso {
  id: number;
  secao: 'cadastro' | 'matricula' | 'aviso';
  tituloSecao: string;
  titulo: string;
  subtitulo?: string;
  descricao: string;
  textoAcao?: string;
  urlLink?: string;
  detalhes?: string[];
  alerta?: string;
  numeroSlide: number;
  tipoImagem: string;
}

export const URL_CURSO = "https://avamec.mec.gov.br/ava-mec-ws/instituicao/nees/curso/20685/compartilha";
export const DATA_PRAZO_FINAL = "31 de agosto de 2026";
export const EMAIL_SEDUC = "pedemeiato@seduc.to.gov.br";
export const EMAIL_NEES = "iagor.santos@nees.ufal.br";

export const DADOS_PASSOS: ItemPasso[] = [
  {
    id: 1,
    secao: 'cadastro',
    tituloSecao: 'Parte 1: Cadastro no AVAMEC',
    titulo: 'Como Cadastrar na Plataforma AVAMEC?',
    descricao: 'Siga as etapas a seguir para realizar o seu cadastro inicial na plataforma AVAMEC e preparar sua conta para a matrícula no curso.',
    numeroSlide: 2,
    tipoImagem: 'slide_2'
  },
  {
    id: 2,
    secao: 'cadastro',
    tituloSecao: 'Parte 1: Cadastro no AVAMEC',
    titulo: 'Link de Acesso ao Curso',
    descricao: 'Acesse o portal oficial do AVAMEC utilizando o link direto exclusivo do curso Trilha Formativa MEC Gestão Presente.',
    urlLink: URL_CURSO,
    textoAcao: 'Abrir Link do Curso',
    detalhes: [
      'Utilize um navegador recomendado (Chrome, Edge ou Firefox).',
      'Você será direcionado para a página oficial com informações detalhadas da formação.'
    ],
    numeroSlide: 3,
    tipoImagem: 'slide_3'
  },
  {
    id: 3,
    secao: 'cadastro',
    tituloSecao: 'Parte 1: Cadastro no AVAMEC',
    titulo: 'Iniciar Inscrição no Curso',
    descricao: 'Na página de Informações do Curso "Trilha Formativa MEC Gestão Presente - Parte 1", clique no botão destacado "Inscrever".',
    detalhes: [
      'Localize o card lateral direito da página.',
      'Clique no botão azul "Inscrever" (indicado pelo destaque em vermelho).'
    ],
    numeroSlide: 4,
    tipoImagem: 'slide_4'
  },
  {
    id: 4,
    secao: 'cadastro',
    tituloSecao: 'Parte 1: Cadastro no AVAMEC',
    titulo: 'Modal de Acesso (Login com GOV.BR)',
    descricao: 'Na janela pop-up "Acessar", selecione a opção "Entrar com GOV.BR" para autenticar seus dados oficiais.',
    detalhes: [
      'A autenticação via GOV.BR garante a validação rápida dos seus dados de servidor.',
      'Você também pode usar seu e-mail/CPF e senha caso já possua cadastro direto no AVAMEC.'
    ],
    numeroSlide: 5,
    tipoImagem: 'slide_5'
  },
  {
    id: 5,
    secao: 'cadastro',
    tituloSecao: 'Parte 1: Cadastro no AVAMEC',
    titulo: 'Identificação no GOV.BR (CPF)',
    descricao: 'Na tela de acesso do portal gov.br, digite seu número de CPF no campo destacado e clique no botão "Continuar".',
    detalhes: [
      'Insira apenas os números do seu CPF sem pontos nem hífen.',
      'Certifique-se de estar usando uma conta gov.br válida (Nível Bronze, Prata ou Ouro).'
    ],
    numeroSlide: 6,
    tipoImagem: 'slide_6'
  },
  {
    id: 6,
    secao: 'cadastro',
    tituloSecao: 'Parte 1: Cadastro no AVAMEC',
    titulo: 'Verificação em Duas Etapas (2FA)',
    descricao: 'Se a verificação em duas etapas estiver habilitada em sua conta gov.br, insira o código temporário de 6 dígitos enviado ou gerado no app.',
    detalhes: [
      'Consulte a tela do seu aplicativo gov.br no smartphone para obter o código.',
      'Digite o código e clique em "Confirmar".'
    ],
    numeroSlide: 7,
    tipoImagem: 'slide_7'
  },
  {
    id: 7,
    secao: 'cadastro',
    tituloSecao: 'Parte 1: Cadastro no AVAMEC',
    titulo: 'Gerar Código de Acesso no Aplicativo Celular',
    descricao: 'Abra o aplicativo gov.br no celular, acesse a opção "Gerar código de acesso", copie os 6 dígitos e cole na tela anterior do navegador.',
    detalhes: [
      'O código gerado é temporário e válido por alguns minutos.',
      'Essa etapa garante a segurança máxima da sua conta institucional.'
    ],
    numeroSlide: 8,
    tipoImagem: 'slide_8'
  },
  {
    id: 8,
    secao: 'cadastro',
    tituloSecao: 'Parte 1: Cadastro no AVAMEC',
    titulo: 'Autorização de Compartilhamento de Dados Pessoais',
    descricao: 'Na tela de permissões do GOV.BR para o serviço AVAMEC, clique no botão azul "Autorizar".',
    detalhes: [
      'Serão compartilhados dados como Nome, CPF, Foto e E-mail para criação do perfil.',
      'O processo atende a todas as exigências de privacidade da LGPD.'
    ],
    numeroSlide: 9,
    tipoImagem: 'slide_9'
  },
  {
    id: 9,
    secao: 'cadastro',
    tituloSecao: 'Parte 1: Cadastro no AVAMEC',
    titulo: 'Orientações para Preenchimento dos Dados',
    descricao: 'A próxima etapa deve ser preenchida corretamente com seus dados pessoais para finalizar o cadastro na plataforma.',
    alerta: 'Atenção: A precisão dos seus dados de perfil é fundamental para a emissão correta do seu certificado ao fim da formação.',
    numeroSlide: 10,
    tipoImagem: 'slide_10'
  },
  {
    id: 10,
    secao: 'cadastro',
    tituloSecao: 'Parte 1: Cadastro no AVAMEC',
    titulo: 'Preenchimento e Atualização de Perfil',
    descricao: 'Na tela "Alterar perfil", preencha e confirme todas as informações pessoais obrigatórias sinalizadas com asterisco (*).',
    detalhes: [
      'Confira a grafia correta do seu Nome Completo e número de CPF.',
      'Mantenha seus contatos de e-mail e telefone atualizados.'
    ],
    numeroSlide: 11,
    tipoImagem: 'slide_11'
  },
  {
    id: 11,
    secao: 'cadastro',
    tituloSecao: 'Parte 1: Cadastro no AVAMEC',
    titulo: 'Aceite da Política de Privacidade e Salvar Perfil',
    descricao: 'Marque obrigatoriamente a opção "Li e estou de acordo com a Política de privacidade" e clique no botão azul "ALTERAR" para salvar seus dados.',
    detalhes: [
      'Marque também os aceites de notificação desejados (SMS, e-mail).',
      'O clique em "ALTERAR" conclui e salva suas informações cadastrais no AVAMEC.'
    ],
    numeroSlide: 12,
    tipoImagem: 'slide_12'
  },
  {
    id: 12,
    secao: 'cadastro',
    tituloSecao: 'Parte 1: Cadastro no AVAMEC',
    titulo: 'Página Inicial da AVAMEC (Cadastro Concluído)',
    descricao: 'Após salvar o perfil, você será direcionado para a página inicial da Plataforma AVAMEC. Seu cadastro foi concluído com sucesso!',
    detalhes: [
      'Observe que o seu nome agora aparece como usuário logado na plataforma.',
      'Você já pode prosseguir para a etapa de matrícula na turma do curso.'
    ],
    numeroSlide: 13,
    tipoImagem: 'slide_13'
  },
  {
    id: 13,
    secao: 'matricula',
    tituloSecao: 'Parte 2: Matrícula no Curso',
    titulo: 'Como Matricular no Curso de Formação?',
    descricao: 'Siga as etapas a seguir para realizar sua matrícula na turma do curso e dar início à capacitação.',
    numeroSlide: 14,
    tipoImagem: 'slide_14'
  },
  {
    id: 14,
    secao: 'matricula',
    tituloSecao: 'Parte 2: Matrícula no Curso',
    titulo: 'Reacessar o Link do Curso',
    descricao: 'Com sua conta cadastrada e logada no AVAMEC, acesse novamente o link direto da Trilha Formativa MEC Gestão Presente.',
    urlLink: URL_CURSO,
    textoAcao: 'Abrir Link do Curso',
    detalhes: [
      'Verifique se seu usuário permanece ativo no topo do site.',
      'Abra o link direto para visualizar o botão de inscrição liberado.'
    ],
    numeroSlide: 15,
    tipoImagem: 'slide_15'
  },
  {
    id: 15,
    secao: 'matricula',
    tituloSecao: 'Parte 2: Matrícula no Curso',
    titulo: 'Clicar no Botão "Inscrever"',
    descricao: 'Na página de informações do curso, clique no botão azul "Inscrever" para abrir o seletor de turmas abertas.',
    detalhes: [
      'Como você já está autenticado, o sistema exibirá o modal com a lista de turmas com vagas.'
    ],
    numeroSlide: 16,
    tipoImagem: 'slide_16'
  },
  {
    id: 16,
    secao: 'matricula',
    tituloSecao: 'Parte 2: Matrícula no Curso',
    titulo: 'Selecionar a Turma e Confirmar Inscrição',
    descricao: 'No modal "Realizar inscrição no curso", marque uma turma com vagas disponíveis (ex: turma 1 001) e clique em "Confirmar inscrição".',
    detalhes: [
      'Caso a turma 1 001 esteja cheia, escolha a próxima turma disponível (turma 1 002, etc.).',
      'O conteúdo e o certificado emitido são exatamente os mesmos em qualquer turma.'
    ],
    numeroSlide: 17,
    tipoImagem: 'slide_17'
  },
  {
    id: 17,
    secao: 'matricula',
    tituloSecao: 'Parte 2: Matrícula no Curso',
    titulo: 'Confirmação de Inscrição Realizada com Sucesso',
    descricao: 'Sua inscrição na turma foi confirmada! Visualize a mensagem "Sua inscrição foi realizada com sucesso!" e clique em "Fechar".',
    detalhes: [
      'Sua vaga está garantida na turma selecionada.',
      'Você já está pronto para acessar todo o conteúdo pedagógico do curso.'
    ],
    numeroSlide: 18,
    tipoImagem: 'slide_18'
  },
  {
    id: 18,
    secao: 'matricula',
    tituloSecao: 'Parte 2: Matrícula no Curso',
    titulo: 'Clicar no Botão "Acessar"',
    descricao: 'Na página do curso, o botão de inscrição foi atualizado para "Acessar". Clique no botão azul "Acessar" para entrar na sala do curso.',
    detalhes: [
      'Você será direcionado para o ambiente virtual de aprendizado do SGP.'
    ],
    numeroSlide: 19,
    tipoImagem: 'slide_19'
  },
  {
    id: 19,
    secao: 'matricula',
    tituloSecao: 'Parte 2: Matrícula no Curso',
    titulo: 'Mensagem de Boas-vindas da Formação',
    descricao: 'Leia o comunicado de boas-vindas apresentando os objetivos da Trilha Formativa MEC Gestão Presente - Parte 1.',
    detalhes: [
      'A capacitação apoia os servidores no uso qualificado do Sistema Gestão Presente (SGP).',
      'Explore os conceitos normativos, operacionais e regras de cadastramento de dados educacionais.'
    ],
    numeroSlide: 20,
    tipoImagem: 'slide_20'
  },
  {
    id: 20,
    secao: 'matricula',
    tituloSecao: 'Parte 2: Matrícula no Curso',
    titulo: 'Iniciar o Curso de Capacitação',
    descricao: 'Na tela do curso ativo, clique no botão destacado "INICIAR CURSO" para dar início às aulas, vídeos e atividades.',
    detalhes: [
      'Assista aos vídeos e responda aos questionários na sequência recomendada.',
      'Ao atingir a pontuação necessária, seu certificado de conclusão estará disponível para download.'
    ],
    numeroSlide: 21,
    tipoImagem: 'slide_21'
  },
  {
    id: 21,
    secao: 'aviso',
    tituloSecao: 'Envio do Certificado',
    titulo: 'Aviso Importante e Envio do Certificado SGP',
    descricao: 'A realização da formação é OBRIGATÓRIA para todos os servidores com acesso ao SGP. Envie o certificado emitido até 31 de agosto de 2026.',
    alerta: 'Atenção: O certificado só é emitido 8 dias após o início do curso na AVAMEC. Inscreva-se até dia 23 de agosto para garantir a emissão e envio do comprovante até o prazo final de 31 de agosto aos e-mails pedemeiato@seduc.to.gov.br e iagor.santos@nees.ufal.br.',
    numeroSlide: 22,
    tipoImagem: 'slide_22'
  },
  {
    id: 22,
    secao: 'aviso',
    tituloSecao: 'Realização e Parcerias',
    titulo: 'Instituições Responsáveis',
    descricao: 'Capacitação realizada pelo Ministério da Educação (MEC), Universidade Federal de Alagoas (UFAL / NEES) e Secretaria da Educação do Governo do Estado do Tocantins.',
    numeroSlide: 23,
    tipoImagem: 'slide_23'
  }
];

export const ITENS_PERGUNTAS_FREQUENTES = [
  {
    pergunta: "O curso é obrigatório?",
    resposta: "SIM! A realização do Curso 'Trilha Formativa MEC Gestão Presente - Parte 1' é OBRIGATÓRIA para todos os servidores que terão acesso ao Sistema Gestão Presente (SGP)."
  },
  {
    pergunta: "Qual o prazo final para inscrição e envio do certificado?",
    resposta: `Importante: O certificado só é emitido 8 dias após o início do curso. Portanto, o prazo limite para realizar sua INSCRIÇÃO no AVAMEC é até o dia 23 de agosto de 2026, garantindo a emissão e o envio do certificado até o prazo final de 31 de agosto de 2026 para os e-mails ${EMAIL_SEDUC} e ${EMAIL_NEES}.`
  },
  {
    pergunta: "O que fazer se a Turma 1 001 estiver sem vagas?",
    resposta: "Você pode selecionar qualquer outra turma da lista que apresente vagas disponíveis (por exemplo: turma 1 002, turma 1 003, etc.). O conteúdo e o certificado são idênticos."
  },
  {
    pergunta: "Como faço para recuperar minha senha do GOV.BR?",
    resposta: "Na tela de login do GOV.BR, clique em 'Esqueci minha senha' ou utilize a biometria/reconhecimento facial no aplicativo do gov.br no celular para redefinir sua senha."
  },
  {
    pergunta: "Como obtenho meu certificado após concluir o curso?",
    resposta: "Após concluir todas as aulas e atividades com aproveitamento mínimo na plataforma AVAMEC, acesse a aba 'Certificado' no menu lateral do curso para realizar o download em PDF."
  }
];
