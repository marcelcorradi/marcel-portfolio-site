import type { Messages } from "./en"

/**
 * The interface strings in Brazilian Portuguese. Typed as `Messages`, so a key
 * missing here fails the build. Voice and glossary:
 * .claude/skills/portfolio-content/references/pt-br-guide.md
 */
export const pt: Messages = {
  meta: {
    defaultTitle: "Product Designer especialista em Design Systems",
    defaultDescription:
      "Product Designer especialista em Design Systems, formado em Ciência da Computação. Design systems para Onfly, Whirlpool e Esfera, e cinco produtos feitos do zero.",
    pageNotFound: "Página não encontrada",
    caseNotFound: "Case não encontrado",
    serviceNotFound: "Serviço não encontrado",
    toolsTitle: "Ferramentas gratuitas para design systems",
    toolsDescription:
      "Ferramentas gratuitas para design systems: extensão do Chrome que audita pela WCAG, gerador de paletas semânticas, plugin de specs no Figma e kit de portfólio.",
  },

  nav: {
    home: "Início",
    work: "Trabalhos",
    services: "Serviços",
    tools: "Ferramentas",
    about: "Sobre",
    contact: "Contato",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    menu: "Menu",
    theme: "Tema",
    language: "Idioma",
    toLight: "Mudar para o tema claro",
    toDark: "Mudar para o tema escuro",
    otherLanguageShort: "EN",
    otherLanguageName: "English",
    otherLanguageLabel: "Read in English",
  },

  hero: {
    role: "Product Designer especialista em Design Systems",
    intro:
      "Cuido de design systems de ponta a ponta, dos design tokens e da arquitetura de componentes até a governança. E construo as ferramentas que colocam esses sistemas em produção, com código e IA.",
    seeWork: "Ver trabalhos",
    getInTouch: "Fale comigo",
  },

  work: {
    heading: "Trabalhos selecionados",
    designSystems: "Design Systems",
    builtWithAI: "Construídos com IA",
    viewCase: "Ver case",
  },

  whatIDo: {
    heading: "O que eu faço",
    seeService: "Ver o serviço",
    areas: [
      {
        title: "Design Systems",
        description:
          "Design tokens, arquitetura de componentes e governança. Construo sistemas que os times realmente adotam, das primitivas ao Design Ops.",
      },
      {
        title: "Product Design",
        description:
          "Fluxos, protótipos e design de interface. UX/UI de ponta a ponta, com base em pesquisa e usabilidade.",
      },
      {
        title: "Design Engineering",
        description:
          "Formação em Ciência da Computação, que me faz falar a língua dos desenvolvedores, cuidar do handoff de design para código e prototipar em código de verdade.",
      },
      {
        title: "IA aplicada ao design",
        description:
          "Crio ferramentas, agentes e automações que aceleram o trabalho de design, sem depender da engenharia.",
      },
    ],
  },

  about: {
    heading: "Sobre",
    text: "Sou o Marcel, Product Designer especialista em Design Systems, com mais de 13 anos em tecnologia e formação em Ciência da Computação. Construo a base técnica que deixa design e engenharia andarem rápido juntos.",
  },

  contact: {
    heading: "Contato",
    available: "Disponível para trabalho",
    text: "Vamos conversar. Estou aberto a vagas de Design Systems e Product Design, e a projetos com times que precisam criar, arrumar ou preparar um design system para IA. O jeito mais rápido de falar comigo é por email ou LinkedIn.",
    seeServices: "Veja como trabalho com times",
    email: "Email",
    mailtoBody: [
      "Oi, Marcel,",
      "",
      "Empresa:",
      "O que estamos construindo:",
      "O que não está funcionando hoje:",
      "Prazo:",
      "",
    ],
  },

  footer: {
    builtWith: "Feito com React & shadcn/ui",
  },

  case: {
    role: "Papel",
    when: "Quando",
    scope: "Escopo",
    outcome: "Resultado",
    onThisPage: "Nesta página",
    needThis: "Precisa disso no seu time?",
    seeService: "Ver o serviço",
    backHome: "Voltar ao início",
    notFound: "Case não encontrado",
    seeWork: "Ver os trabalhos",
    logoOf: (company: string) => `Logo da ${company}`,
    caseOf: (name: string) => `Case ${name}`,
    enlarge: (title: string) => `Ampliar: ${title}`,
    problem: "Problema",
    fix: "Correção",
    viewport: "Tamanho de tela",
    steps: "Etapas",
    variant: "Variação",
    previousSlide: "Slide anterior",
    nextSlide: "Próximo slide",
    close: "Fechar",
    brands: "marcas",
  },

  tools: {
    eyebrow: "Ferramentas",
    title: "Ferramentas que criei, de graça",
    intro:
      "Prefiro mostrar quanto minhas ferramentas valem dando elas de graça. Estas são as que criei para o trabalho de design, cada uma com o case que conta como.",
    free: "Grátis",
    howBuilt: "Como eu fiz",
    supportHeading: "Apoie as ferramentas",
    supportText:
      "Elas são gratuitas, sem nada bloqueado atrás de pagamento. Se alguma ajuda no seu trabalho, você pode apoiar mandando qualquer valor pelo PayPal para este email:",
    copy: "Copiar email do PayPal",
    copied: "Copiado",
    copyFailed: "Não deu para copiar o email. Copie manualmente, por favor.",
    copiedAnnounce: "Email do PayPal copiado para a área de transferência.",
  },

  services: {
    back: "Serviços",
    startProject: "Começar um projeto",
    whatIDeliver: "O que eu entrego",
    twoWays: "Dois jeitos de trabalhar",
    twoWaysIntro:
      "Orientar o seu time, ou construir junto com ele. Um projeto pode começar de um jeito e virar o outro.",
    whereDone: "Onde eu já fiz isso",
    howItWorks: "Como funciona",
    questions: "Perguntas",
    related: "Relacionados",
    relatedLabel: "Serviços relacionados",
    allServices: "Todos os serviços",
    seeAll: "Ver todos os serviços",
    notFound: "Serviço não encontrado",
    whatICanDo: "O que posso fazer pelo seu time",
    seeService: "Ver o serviço",
    projectSubject: (name: string) => `Projeto: ${name}`,
    inquirySubject: "Consulta sobre projeto",
    ctaHeading: "Me conte sobre o seu projeto",
    ctaBadge: "Aceitando novos projetos",
    ctaText:
      "Email funciona melhor. Conte o que vocês estão construindo, o que não está funcionando hoje e para quando precisam. O email já abre com essas perguntas.",
    ctaEmail: "Me mande um email sobre o projeto",
  },

  notFound: {
    title: "Esta página não existe",
    text: "O link pode estar desatualizado, ou o endereço um pouco errado. Todos os trabalhos estão na página inicial.",
    seeWork: "Ver os trabalhos",
    backHome: "Voltar ao início",
  },

  wcag: {
    seoTitle: "Checklist WCAG 2.2 em português",
    seoDescription:
      "Todos os critérios da WCAG 2.2 em linguagem simples, com quem cada um ajuda e como testar. Filtre por nível e papel e exporte os passos de teste como checklist.",
    eyebrow: "Ferramenta gratuita · WCAG 2.2",
    title: "Checklist WCAG 2.2",
    intro:
      "Os 86 critérios de sucesso da WCAG 2.2, mais o que ela removeu, em linguagem simples. Filtre por nível, papel ou por quem cada critério ajuda, abra um critério para ver como atender e como testar, e exporte os passos de teste como checklist para um ticket.",
    credit:
      "Texto original baseado na WCAG 2.2 do W3C, com os nomes dos critérios da tradução autorizada em português. Não é um documento oficial do W3C: para conformidade, a referência é o texto do W3C.",
    readSpec: "Ler a WCAG 2.2 no W3C",

    toolName: "Checklist WCAG 2.2",
    toolKind: "Referência",
    toolDescription:
      "Todos os critérios da WCAG 2.2 em linguagem simples, com quem cada um ajuda, como testar, exemplos que passam e que falham, ferramentas ao vivo de contraste e tamanho de alvo, e passos de teste que dá para exportar como checklist.",
    toolAction: "Abrir o checklist",

    filters: "Filtrar os critérios",
    search: "Buscar",
    searchPlaceholder: "Contraste, teclado, 2.4.7",
    level: "Nível",
    principle: "Princípio",
    role: "Papel",
    affects: "Ajuda",
    any: "Todos",
    newIn22: "Novo na 2.2",
    automatable: "Em parte automatizável",
    clearFilters: "Limpar filtros",
    results: (shown: number, total: number) =>
      shown === total ? `${total} critérios` : `${shown} de ${total} critérios`,
    noResults: "Nenhum critério bate com esses filtros.",

    exportHeading: "Checklist de teste",
    exportText: (count: number) =>
      `Transforma os ${count} critérios na tela nos passos de teste deles, num checklist em Markdown para um ticket ou um documento de revisão. Filtre antes para focar.`,
    copyMarkdown: "Copiar em Markdown",
    downloadMarkdown: "Baixar .md",
    copied: "Copiado. Cole no seu ticket ou documento.",
    copyFailed: "Este navegador bloqueou a cópia. Use o download.",
    exportTitle: "Checklist de teste WCAG 2.2",
    exportAll: "Todos os critérios",
    exportNote: (scope: string, url: string, date: string) => `${scope}. Gerado em ${url} em ${date}.`,
    exportFile: "checklist-teste-wcag-2-2",

    roles: { design: "Design", dev: "Desenvolvimento", content: "Conteúdo" },
    disabilities: {
      blind: "Pessoas cegas",
      "low-vision": "Baixa visão",
      "color-vision": "Daltonismo",
      deaf: "Surdez e deficiência auditiva",
      motor: "Deficiência motora",
      cognitive: "Deficiência cognitiva",
      "seizures-motion": "Convulsões e movimento",
    },
    principles: {
      perceivable: "Perceptível",
      operable: "Operável",
      understandable: "Compreensível",
      robust: "Robusto",
    },
    guidelines: {
      "1.1": "Alternativas em Texto",
      "1.2": "Mídias com base em tempo",
      "1.3": "Adaptável",
      "1.4": "Discernível",
      "2.1": "Acessível por Teclado",
      "2.2": "Tempo Suficiente",
      "2.3": "Convulsões e Reações Físicas",
      "2.4": "Navegável",
      "2.5": "Modalidades de Entrada",
      "3.1": "Legível",
      "3.2": "Previsível",
      "3.3": "Assistência de Entrada",
      "4.1": "Compatível",
    },
    levelName: (level: string) => `Nível ${level}`,
    removed: "Removido na 2.2",
    since: (version: string) => `Desde a WCAG ${version}`,
    newBadge: (version: string) => `Novo na ${version}`,
    readAtW3c: "Ler no W3C",

    breadcrumb: "Trilha de navegação",
    tools: "Ferramentas",
    hubCrumb: "WCAG 2.2",
    plain: "Em linguagem simples",
    helps: "Quem ele ajuda",
    meet: "Como atender",
    tryIt: "Teste aqui",
    test: "Como testar",
    fails: "Falhas comuns",
    example: "Exemplo",
    failsCode: "Falha",
    passesCode: "Passa",
    related: "Critérios relacionados",
    source: "Fonte oficial",
    sourceText: (id: string) =>
      `O texto normativo do ${id}, a intenção, os exemplos e as técnicas estão no documento Understanding do W3C, em inglês.`,
    sourceLink: (id: string) => `Understanding ${id} no W3C`,
    previous: "Anterior",
    next: "Próximo",
    allCriteria: "Todos os critérios",
    pageNav: "Critério anterior e próximo",
    notFound: "Critério não encontrado",

    designAuditHeading: "Cheque com o Design Audit",
    designAuditText:
      "O Design Audit, minha extensão gratuita para o Chrome, roda o axe-core nas páginas que você navega. Estas regras do axe checam parte deste critério automaticamente:",
    designAuditNote:
      "Checagem automática nunca cobre um critério inteiro. Teste o resto à mão, com os passos acima.",
    designAuditCta: "Usar o Design Audit no Chrome",
    hubAuditHeading: "Audite qualquer página com o Design Audit",
    hubAuditText: (count: number) =>
      `O Design Audit, minha extensão gratuita para o Chrome, audita a página aberta contra a WCAG com o axe-core e lê os tokens de design, as cores, a tipografia e o espaçamento dela. Ele checa parte de ${count} critérios desta lista automaticamente.`,
    hubAuditNote:
      "Checagem automática nunca cobre um critério inteiro: os passos de teste da página de cada critério cobrem o resto.",
    hubAuditFilter: (count: number) => `Ver os ${count} critérios que ele checa`,

    contrast: {
      heading: "Verificador de contraste",
      foreground: "Cor do texto ou do primeiro plano",
      background: "Cor do fundo",
      ratio: "Razão de contraste",
      sample: "Texto de exemplo nas cores escolhidas",
      invalid: "Digite uma cor hex como #1a2b3c.",
      swap: "Inverter as cores",
      checks: [
        { label: "Texto normal, AA", min: 4.5 },
        { label: "Texto grande, AA", min: 3 },
        { label: "Partes da interface e gráficos, AA", min: 3 },
        { label: "Texto normal, AAA", min: 7 },
        { label: "Texto grande, AAA", min: 4.5 },
      ],
      passes: "Passa",
      failsLabel: "Falha",
    },
    target: {
      heading: "Prévia de tamanho de alvo",
      size: "Tamanho do alvo",
      gap: "Espaço entre os alvos",
      minimum: "2.5.8 Tamanho do Alvo (Mínimo), AA",
      enhanced: "2.5.5 Tamanho do Alvo (Melhorado), AAA",
      passes: "Passa",
      failsLabel: "Falha",
      explain:
        "Os círculos tracejados têm 24 px e ficam centrados em cada alvo. No nível AA, um alvo menor que 24 px ainda passa se o círculo dele não encosta num vizinho nem no círculo do vizinho.",
      figure: (size: number, gap: number) =>
        `Três alvos de ${size} px com ${gap} px entre eles`,
    },
    spacing: {
      heading: "Teste de espaçamento de texto",
      apply: "Aplicar o espaçamento do 1.4.12",
      values:
        "Altura de linha 1,5, espaço entre parágrafos 2 vezes a fonte, espaço entre letras 0,12 e entre palavras 0,16 vezes a fonte.",
      cardTitle: "Resumo do pedido",
      cardText:
        "Dois itens, enviados juntos. Entrega em três a cinco dias úteis, com rastreio enviado por email.",
      button: "Pagar agora",
      fixedLabel: "Altura fixa, corta o texto",
      flexibleLabel: "Cresce com o texto",
    },
    reflow: {
      heading: "Prévia de realinhamento",
      caption:
        "Os dois quadros têm 320 px de largura, a largura de uma página de desktop com zoom de 400%. Role dentro de cada um.",
      fixed: "Largura fixa: rola para o lado",
      responsive: "Responsivo: uma coluna",
      itemTitle: "Mouse sem fio",
      itemPrice: "R$ 249",
      itemText: "Clique silencioso, dois anos de bateria.",
    },
  },

  schema: {
    jobTitle: "Product Designer, Design Systems",
    personDescription:
      "Product Designer especialista em Design Systems. Cuida de design systems de ponta a ponta, dos design tokens e da arquitetura de componentes até a governança, e constrói as ferramentas que os colocam em produção, com código e IA.",
    knowsAbout: [
      "Design systems",
      "Design tokens",
      "Arquitetura de componentes",
      "Governança de design system",
      "Design Ops",
      "Product design",
      "Prototipação",
      "Design engineering",
      "Acessibilidade",
    ],
  },
}
