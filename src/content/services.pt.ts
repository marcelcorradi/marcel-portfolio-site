import type { Service, ServiceItem, ServicesHub } from "./services"

/**
 * The services in Brazilian Portuguese. Same shape and order as the English in
 * services.ts, and the same English slugs as keys: the Portuguese URL slugs
 * are in src/i18n/slugs.ts. services.ts checks at import time that the two
 * lists line up, so a service added in English and not here fails the build.
 *
 * Same rules as the English (portfolio-content): every claim traces to a
 * published case or content-drafts/services.md, no price, no promised
 * durations, no dash joining clauses. Voice and glossary:
 * .claude/skills/portfolio-content/references/pt-br-guide.md
 *
 * seoTitle and seoDescription target what Brazilian teams search, not a
 * literal translation of the English (content-drafts/pt-slugs.md).
 */
export const servicesPt: Service[] = [
  {
    slug: "ai-ready-design-systems",
    name: "Design systems prontos para IA",
    summary:
      "Tokens que vão do Figma ao código, e skills que mantêm os agentes de código dentro do seu design system.",
    seoTitle: "Design system para IA e agentes de código",
    seoDescription:
      "Design systems que agentes de código seguem: tokens que vão do Figma ao código, e skills que levaram um agente de 44% para 98% de aderência ao sistema.",
    title: "Um design system que seus agentes de IA seguem de verdade",
    intro:
      "Agentes de código já estão escrevendo a sua interface. Sem o design system no contexto, eles escrevem um input cru e uma cor hex que inventaram. Eu preparo o sistema para que os agentes construam com ele: tokens que saem do Figma como dados e chegam ao seu código, e skills que mantêm as telas geradas dentro do sistema.",
    problem: {
      heading: "Por que os agentes fogem do sistema",
      paragraphs: [
        "Dê um prompt e um link do Figma para um agente e ele vê uma imagem. Ele não vê que o espaçamento é um token, que o botão tem doze variantes, nem que o seu time já tem um componente para aquilo. Então ele preenche as lacunas chutando, e cada chute é uma pequena inconsistência que o design system deveria evitar.",
        "Velocidade que traz a inconsistência de volta não é velocidade. A solução não é um prompt melhor. É um sistema que uma máquina consegue ler: decisões guardadas como dados, componentes que o agente conhece pelo nome e regras contra as quais ele é verificado.",
      ],
    },
    deliverables: [
      {
        title: "Tokens que saem do Figma como dados",
        description:
          "Uma arquitetura de tokens em Figma Variables que exporta como JSON estruturado e converte para o formato que o seu código consome. Um designer muda um token, e o valor chega aos componentes sem ninguém redigitar nada.",
      },
      {
        title: "Skills que ensinam o seu sistema aos agentes",
        description:
          "Skills e regras que dizem a um agente de código quais componentes, props e tokens usar, escritas para a sua stack e testadas nas suas telas reais.",
      },
      {
        title: "Um ambiente ligado ao sistema",
        description:
          "Um ambiente no VS Code em que as skills leem o design system e constroem protótipos de front-end com os componentes reais, e servidores MCP como o do Figma configurados para o agente ler a fonte em vez de um print.",
      },
      {
        title: "Specs que um agente consegue implementar",
        description:
          "Specs de componente com cada variante, propriedade e nome de token, para que o agente implemente o componente e não uma imagem dele.",
      },
      {
        title: "Um número, não uma impressão",
        description:
          "Telas reais geradas com e sem o sistema, avaliadas contra critérios como \"usa o componente de input do framework\" e \"não tem nenhum hex fixo no código\". Você vê a taxa de aderência antes e depois.",
      },
    ],
    formats: [
      {
        label: "Consultoria",
        summary:
          "Eu avalio o quanto o seu sistema está pronto para agentes, e o seu time constrói com a minha orientação.",
        items: [
          "Revisão de tokens, nomenclatura e documentação do ponto de vista de um agente",
          "Um plano priorizado: o que estruturar primeiro e o que pode esperar",
          "Sessões de trabalho com seus designers e desenvolvedores",
          "Revisão das skills e regras que o seu time escrever",
        ],
      },
      {
        label: "Mão na massa",
        summary: "Eu construo junto com o seu time, nos seus arquivos e nos seus repositórios.",
        items: [
          "O pipeline de tokens do Figma até o formato do seu código",
          "Skills e regras para os seus agentes, testadas nas suas telas",
          "Configuração de editor e MCP para designers e desenvolvedores front-end",
          "Um benchmark de aderência, antes e depois",
        ],
      },
    ],
    proof: {
      items: [
        {
          slug: "onfly-design-system",
          fact: "Figma Variables para JSON para SCSS, construído como skill e script, e um agente de design cuja aderência ao sistema foi de 44% para 98%.",
        },
        {
          slug: "spec-forge",
          fact: "Um plugin do Figma que transforma um componente numa spec que um agente de código consegue ler: camadas, variantes e os nomes de token do próprio sistema.",
        },
        {
          slug: "portfolio-kit",
          fact: "Este site foi construído com skills do Claude Code que desenham e escrevem o site. O kit são essas skills, gratuitas sob licença MIT.",
        },
      ],
    },
    faq: [
      {
        question: "Com quais ferramentas de IA você trabalha?",
        answer:
          "Construo a maior parte disso com o Claude Code, no VS Code, e já configurei servidores MCP como o do Figma em trabalho real. O pipeline de tokens e as specs são dados simples, então o seu time não fica preso a uma ferramenta.",
      },
      {
        question: "Precisamos ter um design system antes?",
        answer:
          "Não. Se não existir, a base vem primeiro, e ela já nasce legível por máquinas. Esse trabalho está descrito em design tokens e bibliotecas de componentes.",
      },
      {
        question: "Isso substitui nossos designers ou desenvolvedores?",
        answer:
          "Não. O agente de design que construí na Onfly sai da máquina de propósito em três pontos: pergunta quando falta algo numa história, escala para um designer quando não consegue decidir e espera aprovação antes de qualquer coisa contar como entregue.",
      },
    ],
    related: ["design-tokens-component-libraries", "design-system-consulting"],
  },
  {
    slug: "design-tokens-component-libraries",
    name: "Design tokens e bibliotecas de componentes",
    summary:
      "Arquitetura de tokens e bibliotecas de componentes no Figma e no código, multimarca quando você precisar.",
    seoTitle: "Design tokens e bibliotecas de componentes",
    seoDescription:
      "Arquitetura de design tokens e bibliotecas de componentes no Figma e no código, multimarca quando precisa. Feito para Whirlpool, Onfly e Esfera do Santander.",
    title: "Uma base que sustenta as suas bibliotecas",
    intro:
      "Arquitetura de tokens e bibliotecas de componentes no Figma e no código, construídas para que uma decisão seja tomada uma vez e todas as telas sigam. Multimarca quando você precisar, e adotadas sem parar o seu roadmap.",
    problem: {
      heading: "Valores, mas nenhum sistema decidindo",
      paragraphs: [
        "A maioria dos produtos não tem falta de valores. Tem falta de um sistema que decida esses valores. A auditoria das telas principais da Onfly encontrou 102 variações de tipografia, 60 cores sem organização e 101 valores de espaçamento. Cada um deles já foi uma decisão local razoável.",
        "E a maioria dos times não consegue parar para reconstruir. Na Whirlpool as bibliotecas do Figma já estavam no ar e em uso diário, então a base teve que chegar como uma camada por baixo delas, linkável e adotada uma biblioteca de cada vez.",
      ],
    },
    deliverables: [
      {
        title: "Arquitetura de tokens",
        description:
          "Camadas primitiva, semântica e de componente, em que os tokens semânticos apontam para os primitivos e nada mais abaixo é dono de um número. Mude a escala e todos os layouts acompanham.",
      },
      {
        title: "Multimarca e multiplataforma",
        description:
          "Um único conjunto de nomes de token compartilhado por todas as marcas, para que adicionar uma marca seja preencher valores e não duplicar uma biblioteca. Desktop e mobile como modos dos mesmos tokens, não conjuntos duplicados.",
      },
      {
        title: "Bibliotecas de componentes no Figma",
        description:
          "Componentes com auto layout, slots e variantes, resolvidos uma vez e tematizados por tokens, em vez de um componente por marca.",
      },
      {
        title: "Componentes no código",
        description:
          "Componentes criados ou atualizados no seu framework com os seus desenvolvedores, lendo os mesmos tokens da biblioteca do Figma.",
      },
      {
        title: "Documentação e regras",
        description:
          "Documentação de uso e regras do sistema, para que a biblioteca continue funcionando depois que quem a construiu seguir em frente.",
      },
    ],
    formats: [
      {
        label: "Consultoria",
        summary:
          "Eu desenho a arquitetura e reviso o trabalho, e o seu time constrói.",
        items: [
          "Revisão dos seus tokens e bibliotecas atuais",
          "Uma arquitetura de tokens desenhada para as suas marcas e plataformas",
          "Um caminho de migração que mantém as bibliotecas atuais funcionando",
          "Revisões enquanto o seu time constrói",
        ],
      },
      {
        label: "Mão na massa",
        summary: "Eu construo a base e as bibliotecas com o seu time.",
        items: [
          "Arquitetura de tokens construída em Figma Variables",
          "Componentes feitos no Figma, com variantes e documentação",
          "Componentes no código, com os seus desenvolvedores",
          "Adoção planejada dentro do trabalho das squads de produto",
        ],
      },
    ],
    proof: {
      items: [
        {
          slug: "whirlpool-design-system",
          fact: "Uma base global em que as 7 marcas na web compartilham os mesmos 379 tokens de tema, com os mesmos nomes. No ar desde o segundo mês.",
        },
        {
          slug: "onfly-design-system",
          fact: "611 tokens e 143 componentes, conectados do Figma a um framework em Vue e Quasar, adotados por 5 designers e cerca de 40 desenvolvedores.",
        },
        {
          slug: "esfera-design-system",
          fact: "224 tokens, 59 componentes e 443 variantes para o programa de fidelidade do Santander, entregues no Figma e no código.",
        },
      ],
    },
    faq: [
      {
        question: "Você trabalha com as bibliotecas que já temos?",
        answer:
          "Sim, e geralmente esse é o melhor caminho. Na Whirlpool e na Onfly as bibliotecas e o framework já existiam. A base entrou por baixo deles, e a adoção foi incremental.",
      },
      {
        question: "Você trabalha no código, ou só no Figma?",
        answer:
          "Nos dois. Sou formado em Ciência da Computação. Na Onfly construí a conversão que transforma os tokens do Figma no SCSS que o framework consome, e na Esfera os componentes foram para o código junto com a biblioteca do Figma.",
      },
      {
        question: "Como um time adota isso sem um time dedicado ao sistema?",
        answer:
          "Na Onfly, cada entrega atualizava pelo menos um componente que ainda não tinha sido mexido. Pequeno o bastante para nenhuma squad precisar defender no planejamento, e o efeito se acumula.",
      },
    ],
    related: ["ai-ready-design-systems", "design-system-consulting"],
  },
  {
    slug: "design-system-consulting",
    name: "Consultoria e auditoria de design system",
    summary:
      "Uma auditoria do seu produto e do seu sistema, um roadmap e ajuda para o sistema ser adotado.",
    seoTitle: "Consultoria e auditoria de design system",
    seoDescription:
      "Consultoria de design system: auditoria de produto e acessibilidade comparada com concorrentes, pesquisa com stakeholders, roadmap e plano de adoção.",
    title: "Saiba do que o seu design system precisa antes de construir",
    intro:
      "Um olhar de fora sobre o seu produto e o seu sistema: o que está inconsistente, quanto isso custa e o que fazer primeiro. Depois, se você quiser, ajuda para defender a ideia internamente e fazer o sistema ser adotado.",
    problem: {
      heading: "Encontre o problema que você realmente tem",
      paragraphs: [
        "Um design system falha mais na adoção do que na execução. Times constroem uma biblioteca que ninguém pediu, ou mantêm vivo um sistema que não tem dono. Na Onfly o sistema não estava faltando. Estava órfão: um framework e uma biblioteca do Figma que nunca tinham sido conectados.",
        "Então o primeiro trabalho é descobrir qual problema você tem, e medir bem o bastante para que as pessoas que financiam o trabalho acreditem nele.",
      ],
    },
    deliverables: [
      {
        title: "Auditoria do produto",
        description:
          "Cor, tipografia, espaçamento, grid e componentes medidos nas suas telas principais, e comparados com concorrentes que resolvem o mesmo problema.",
      },
      {
        title: "Linha de base de acessibilidade",
        description:
          "Uma verificação automática da WCAG 2.1 nos níveis A e AA, com cada violação ligada ao critério que ela quebra e a correção escrita ao lado.",
      },
      {
        title: "Pesquisa com stakeholders",
        description:
          "Entrevistas com design, engenharia, produto e liderança, organizadas como evidência que você pode filtrar e mostrar em qualquer reunião.",
      },
      {
        title: "Roadmap e governança",
        description:
          "O que construir primeiro, quem é dono de quê, como os pedidos chegam ao sistema e como as squads o adotam sem parar os roadmaps delas.",
      },
      {
        title: "O argumento interno",
        description:
          "Quando ninguém pediu um design system ainda, o argumento precisa ser forte o bastante para as pessoas que ficam conseguirem levá-lo adiante.",
      },
    ],
    formats: [
      {
        label: "Consultoria",
        summary: "Eu diagnostico e planejo, e o seu time executa.",
        items: [
          "Relatório de auditoria com benchmark de concorrentes e linha de base de acessibilidade",
          "Entrevistas com stakeholders e o que elas revelaram",
          "Um roadmap e um modelo de governança",
          "Apoio para apresentar tudo à liderança",
        ],
      },
      {
        label: "Mão na massa",
        summary: "Eu faço a auditoria e depois lidero o sistema com o seu time.",
        items: [
          "A auditoria, e depois a base construída a partir do que ela encontrou",
          "Fluxos piloto redesenhados e transformados em material do sistema",
          "Um processo de entrada para os pedidos ao design system",
          "Adoção negociada dentro dos roadmaps das squads",
        ],
      },
    ],
    proof: {
      items: [
        {
          slug: "onfly-design-system",
          fact: "24 entrevistas com stakeholders e 482 insights, e depois uma auditoria que encontrou 102 variações de tipografia e 26% de conformidade com a WCAG na home.",
        },
        {
          slug: "esfera-design-system",
          fact: "Um design system que ninguém tinha pedido, defendido internamente até um time ser montado em volta dele.",
        },
        {
          slug: "design-audit",
          fact: "A extensão que criei para dar conta da auditoria da Onfly. Ela coleta os tokens, as cores, a tipografia e o espaçamento de um site em minutos, de graça na Chrome Web Store.",
        },
      ],
    },
    faq: [
      {
        question: "Já temos um design system. Uma auditoria ainda é útil?",
        answer:
          "Muitas vezes é ainda mais útil. O sistema mobile da Whirlpool tinha uma estrutura de tokens de verdade, mas 252 dos 321 tokens de cada tema eram tokens de componente e só 69 eram semânticos. Uma auditoria encontra o formato do problema, não só as lacunas.",
      },
      {
        question: "Do que você precisa da gente para começar?",
        answer:
          "Acesso ao produto e aos fluxos principais, os arquivos de design se existirem, e tempo com as pessoas que vão conviver com o sistema.",
      },
      {
        question: "Você também constrói o que a auditoria recomenda?",
        answer:
          "Sim. Esse é o formato mão na massa, e a construção em si está descrita em design tokens e bibliotecas de componentes.",
      },
    ],
    related: ["design-tokens-component-libraries", "ai-ready-design-systems"],
  },
  {
    slug: "product-design-ai-prototyping",
    name: "Product design e protótipos com IA",
    summary:
      "Fluxos e interfaces no Figma, e depois protótipos funcionando, construídos com IA na sua própria stack.",
    seoTitle: "Product design e protótipos em código com IA",
    seoDescription:
      "Product design de ponta a ponta: fluxos e interfaces no Figma, e protótipos funcionando, feitos com IA na sua stack e com os componentes do seu design system.",
    title: "De um fluxo no Figma a um protótipo que roda",
    intro:
      "Product design de ponta a ponta: fluxos e interfaces no Figma, e depois protótipos funcionando, construídos com IA na sua própria stack, usando os componentes reais do seu design system.",
    problem: {
      heading: "A imagem de um fluxo não é o fluxo",
      paragraphs: [
        "Um protótipo clicável no Figma mostra como um fluxo parece. Ele não mostra o que acontece com dados reais, estados reais e componentes reais, e é aí que está a maioria das perguntas em aberto. Tempo de front-end para respondê-las costuma ser a coisa mais escassa do time.",
        "Eu desenho o fluxo, e depois construo. Minha formação é em Ciência da Computação, então um protótipo feito por mim roda na sua stack em vez de só representá-la.",
      ],
    },
    deliverables: [
      {
        title: "Fluxos e interfaces",
        description:
          "Fluxos de usuário e design de interface em desktop e mobile, com base em pesquisa e levados aos stakeholders para aprovação.",
      },
      {
        title: "Protótipos em código",
        description:
          "Protótipos de front-end funcionando, construídos com ferramentas de código com IA, no seu framework e com os componentes do seu design system.",
      },
      {
        title: "Protótipos que respeitam o sistema",
        description:
          "Skills que fazem o agente buscar os seus componentes e tokens, para que um protótipo não se afaste do produto que ele está testando.",
      },
      {
        title: "Produtos pequenos, lançados",
        description:
          "Quando faz sentido, um produto pequeno levado até o fim: design, código, dados e deploy.",
      },
    ],
    formats: [
      {
        label: "Consultoria",
        summary: "Eu oriento o product design do seu time e o jeito como ele prototipa com IA.",
        items: [
          "Revisão de fluxos e interfaces",
          "Direção de UX para uma funcionalidade ou um produto",
          "Um fluxo de prototipação com IA, montado na sua stack",
          "Mentoria para designers que querem prototipar em código",
        ],
      },
      {
        label: "Mão na massa",
        summary: "Eu desenho e construo o protótipo.",
        items: [
          "Fluxos e interfaces desenhados no Figma",
          "Protótipos construídos em código com os seus componentes",
          "Iterações com os seus stakeholders e usuários",
          "Um handoff a partir do qual os seus desenvolvedores conseguem construir",
        ],
      },
    ],
    proof: {
      intro:
        "Dois destes são produtos que desenhei e construí sozinho, não protótipos para clientes. Eles mostram a mesma habilidade: levar uma ideia de um fluxo até algo que roda.",
      items: [
        {
          slug: "esfera-design-system",
          fact: "Onboarding e checkout redesenhados em desktop e mobile, e aprovados com os stakeholders antes de qualquer parte virar material do sistema.",
        },
        {
          slug: "atomic-colors",
          fact: "Um web app gratuito que transforma uma cor numa paleta completa, testa para daltonismo e exporta em cinco formatos. Desenhado e construído por mim.",
        },
        {
          slug: "radar-do-scoop",
          fact: "Um site no ar que confere preços de suplementos todos os dias e aponta descontos falsos. Bot, site e pipeline de dados, construídos de ponta a ponta.",
        },
      ],
    },
    faq: [
      {
        question: "Em qual stack você prototipa?",
        answer:
          "Na sua. A graça de um protótipo em código é usar o seu framework e os seus componentes. Já trabalhei com Vue e Quasar na Onfly, e com React neste site e nas minhas próprias ferramentas.",
      },
      {
        question: "O protótipo é código de produção?",
        answer:
          "É código de verdade, na sua stack, mas é um protótipo: feito para responder perguntas de design rápido. Os seus desenvolvedores decidem o que vai para produção.",
      },
      {
        question: "Você também faz pesquisa?",
        answer:
          "Sim. Pesquisa desk, benchmarking, avaliação heurística e testes de usabilidade, no tamanho que a decisão pede.",
      },
    ],
    related: ["ai-ready-design-systems", "design-tokens-component-libraries"],
  },
]

export const servicesHubPt: ServicesHub = {
  seoTitle: "Serviços de design system e product design",
  seoDescription:
    "Consultoria e execução em design system: design systems prontos para IA, design tokens, bibliotecas de componentes, auditorias e protótipos em código.",
  eyebrow: "Serviços",
  title: "Design systems que funcionam no Figma, no código e para agentes de IA",
  intro:
    "Ajudo times de produto a construir, arrumar e escalar seus design systems, e a desenhar os produtos que ficam em cima deles. Como consultor do seu time, ou com a mão na massa dentro dele. Trabalho remoto, do Brasil.",
  formats: [
    {
      label: "Consultoria",
      summary:
        "Eu diagnostico, planejo e reviso. O seu time constrói, e eu mantenho tudo no rumo.",
      items: [
        "Auditorias e revisões de arquitetura",
        "Roadmaps e governança",
        "Sessões de trabalho e revisões com o seu time",
      ],
    },
    {
      label: "Mão na massa",
      summary:
        "Eu construo com o seu time, nos seus arquivos do Figma e nos seus repositórios.",
      items: [
        "Tokens, componentes e bibliotecas",
        "Pipelines e skills para agentes de IA",
        "Fluxos, interfaces e protótipos em código",
      ],
    },
  ],
  credentials:
    "Mais de 13 anos em tecnologia, formação em Ciência da Computação e design systems para Whirlpool, Onfly e Esfera do Santander.",
}

export const engagementStepsPt: ServiceItem[] = [
  {
    title: "Me escreva",
    description:
      "Algumas linhas sobre o produto, o time e o que não está funcionando. Não precisa de briefing formal.",
  },
  {
    title: "A gente conversa",
    description:
      "Respondo com perguntas, e marcamos uma call para entender o contexto.",
  },
  {
    title: "Uma proposta por escrito",
    description:
      "Escopo, formato e prazo por escrito, para combinarmos o que significa pronto.",
  },
  {
    title: "O trabalho",
    description:
      "Acompanhamentos regulares, e tudo entregue nos seus arquivos e repositórios.",
  },
]
