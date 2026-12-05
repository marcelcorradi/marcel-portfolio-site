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
