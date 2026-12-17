import type { CopyTable } from "../types"

/**
 * Princípio 1, Perceptível. Mesmo conteúdo de en/perceivable.ts, escrito em português.
 * Os títulos são os nomes oficiais da tradução autorizada do W3C (pt-BR, 2025).
 */
export const perceivable: CopyTable = {
  "1.1.1": {
    title: "Conteúdo Não Textual",
    summary:
      "Toda imagem, ícone ou controle com significado precisa de uma alternativa em texto com a mesma função. Imagens decorativas ficam ocultas do leitor de tela.",
    plain: [
      "Tudo o que não é texto, como uma imagem, um ícone, um gráfico ou um botão com imagem, precisa de uma alternativa em texto com o mesmo propósito. O leitor de tela lê esse texto, a linha braille mostra, e ele aparece quando a imagem não carrega.",
      "A alternativa descreve a função, não os pixels. Uma lupa que dispara a busca é \"Buscar\", não \"lupa\". Decoração recebe alternativa vazia, para a tecnologia assistiva pular.",
    ],
    helps:
      "Pessoas cegas que usam leitor de tela ou braille, pessoas com baixa visão que dependem do texto, e quem está numa conexão lenta em que as imagens não chegam.",
    meet: {
      design: [
        "Marque cada imagem no arquivo de design como informativa, funcional ou decorativa, e escreva o texto alternativo das duas primeiras na spec.",
        "Dê nome aos botões só de ícone na spec do componente, do mesmo jeito que você nomeia uma variante.",
      ],
      dev: [
        "Use alt no img, um nome acessível (aria-label ou texto visualmente oculto) nos botões de ícone, e alt=\"\" nas imagens decorativas.",
        "Dê role=\"img\" e um title ou aria-label ao SVG inline quando ele tem significado, e aria-hidden=\"true\" quando não tem.",
      ],
      content: [
        "Descreva o que a imagem diz para quem lê naquele contexto, em uma frase ou menos.",
        "Em gráficos e diagramas, coloque a conclusão principal no alt e os dados completos no texto ou numa tabela ao lado.",
      ],
    },
    test: [
      "Rode uma checagem automática (axe ou Design Audit) para achar imagens e controles sem nenhuma alternativa.",
      "Leia cada alternativa no contexto: ela entrega a mesma informação ou função da imagem?",
      "Ligue um leitor de tela e passe pelos botões de ícone com Tab: cada um deve anunciar o que faz.",
    ],
    fails: [
      "Botões de ícone sem nome acessível, anunciados só como \"botão\".",
      "Texto alternativo que repete o nome do arquivo (\"IMG_2041.jpg\") ou diz \"imagem de\".",
      "Imagens decorativas com alt descritivo, que viram ruído em todas as páginas.",
    ],
  },

  "1.2.1": {
    title: "Apenas Áudio e Apenas Vídeo (Pré-gravado)",
    summary:
      "Áudio pré-gravado sem vídeo precisa de transcrição. Vídeo pré-gravado sem áudio precisa de descrição em texto ou de uma faixa de áudio que conte o que aparece.",
    plain: [
      "Um episódio de podcast ou um áudio gravado precisa de uma transcrição com tudo o que é dito e todo som relevante. Um vídeo mudo, como uma animação de produto ou uma gravação de tela sem narração, precisa de uma descrição em texto ou de uma faixa de áudio que explique o que acontece.",
      "Só vale quando a mídia não é ela mesma uma alternativa a um texto que já está na página.",
    ],
    helps:
      "Pessoas surdas e com deficiência auditiva no caso do áudio, pessoas cegas no caso do vídeo mudo, e quem prefere ler a ouvir.",
    meet: {
      content: [
        "Publique a transcrição ao lado de cada áudio, com o nome de quem fala e os sons relevantes.",
        "Para um vídeo mudo, escreva o que acontece passo a passo, ou grave uma versão curta narrada.",
      ],
      dev: ["Coloque o link da transcrição logo ao lado do player, não numa página separada difícil de achar."],
    },
    test: [
      "Liste todos os arquivos só de áudio e só de vídeo da página.",
      "Confira se cada um tem transcrição ou descrição que cubra toda a informação.",
    ],
    fails: [
      "Página de podcast só com o player e um resumo de duas linhas.",
      "Demo muda de produto sem nenhuma descrição dos passos mostrados.",
    ],
  },

  "1.2.2": {
    title: "Legendas (Pré-gravadas)",
    summary:
      "Vídeo pré-gravado com som precisa de legendas sincronizadas com as falas, quem está falando e os sons que importam, para funcionar também com o áudio desligado.",
    plain: [
      "Legendas mostram o que é dito, em sincronia com o vídeo, quem diz e os sons que mudam o sentido, como uma campainha ou risadas. Legendas precisam ser precisas, então as automáticas raramente servem até alguém revisar.",
      "A exceção é o vídeo que é ele mesmo uma alternativa a um texto da página e está identificado assim.",
    ],
    helps:
      "Pessoas surdas e com deficiência auditiva, quem assiste sem som, e quem está lendo numa segunda língua.",
    meet: {
      content: [
        "Revise as legendas automáticas antes de publicar: nomes, jargões e números são onde elas erram.",
        "Inclua a identificação de quem fala e os efeitos sonoros relevantes entre colchetes.",
      ],
      dev: [
        "Use um player com legendas ocultas (elemento track com WebVTT, ou as legendas da plataforma) e com o botão de legenda acessível por teclado.",
      ],
    },
    test: [
      "Assista a cada vídeo com legenda ligada e som desligado: dá para acompanhar tudo?",
      "Confira o tempo por amostragem: a legenda aparece junto com a fala, não segundos depois.",
    ],
    fails: [
      "Legendas automáticas sem revisão, cheias de palavras erradas.",
      "Legendas gravadas na imagem que ignoram falas fora de cena e sons.",
    ],
  },

  "1.2.3": {
    title: "Audiodescrição ou Mídia Alternativa (Pré-gravada)",
    summary:
      "Vídeo pré-gravado precisa de audiodescrição do que só aparece na tela, ou de uma alternativa completa em texto, para pessoas cegas terem a mesma informação.",
    plain: [
      "Quando um vídeo mostra coisas que o áudio nunca diz, como um gráfico na tela, um nome num slide ou uma ação sem narração, a pessoa cega perde essa parte. No nível A você resolve com uma faixa de audiodescrição ou com uma alternativa completa em texto.",
      "Se a narração já diz tudo o que importa, não é preciso descrição extra.",
    ],
    helps: "Pessoas cegas e pessoas com baixa visão que não enxergam os detalhes na tela.",
    meet: {
      content: [
        "Escreva o roteiro para que a narração diga o que aparece (\"o gráfico mostra as vendas dobrando em março\").",
        "Quando isso não der, publique uma alternativa em texto que cubra as falas e o que é mostrado.",
      ],
    },
    test: [
      "Ouça o vídeo sem olhar: falta alguma coisa importante?",
      "Se faltar, procure uma faixa de audiodescrição ou uma alternativa completa em texto.",
    ],
    fails: [
      "Um tutorial que diz \"clica aqui, depois aqui\" enquanto a tela mostra onde.",
      "Números importantes que só aparecem como texto na tela.",
    ],
  },

  "1.2.4": {
    title: "Legendas (Ao Vivo)",
    summary:
      "Vídeo ao vivo com áudio, como webinars, eventos e lives, precisa de legenda em tempo real, feita por um legendista ou por uma ferramenta precisa o bastante.",
    plain: [
      "Conteúdo ao vivo precisa de legenda enquanto acontece, não depois. Isso costuma significar um legendista profissional em tempo real (estenotipia) ou um serviço de reconhecimento de fala testado com quem vai falar e com o vocabulário do evento.",
    ],
    helps: "Pessoas surdas e com deficiência auditiva que querem participar enquanto o evento acontece.",
    meet: {
      content: [
        "Contrate a legenda ao vivo junto com o planejamento do evento, e passe nomes e jargões para o legendista antes.",
        "Escolha uma plataforma de transmissão que mostre legenda ao vivo para todo mundo.",
      ],
    },
    test: ["Entre numa sessão ao vivo com o som desligado e confira se a legenda aparece e dá para ler."],
    fails: [
      "Legenda colocada só na gravação, dias depois.",
      "Legenda automática crua que embaralha nomes e termos técnicos.",
    ],
  },

  "1.2.5": {
    title: "Audiodescrição (Pré-gravada)",
    summary:
      "No nível AA, vídeo pré-gravado precisa de audiodescrição da informação visual que o áudio não cobre. Só uma alternativa em texto já não basta aqui.",
    plain: [
      "É o degrau AA do 1.2.3: a opção de alternativa em texto sai, e o próprio vídeo precisa descrever o que é mostrado, no áudio principal ou numa versão com audiodescrição.",
      "O caminho mais fácil é a descrição integrada: roteirizar e narrar o vídeo para que ele nunca dependa só do visual.",
    ],
    helps: "Pessoas cegas e pessoas com baixa visão que acompanham o vídeo pelo áudio.",
    meet: {
      content: [
        "Planeje a descrição já no roteiro: diga o que está na tela como parte da narração.",
        "Para vídeos que já existem, produza uma versão com audiodescrição e ofereça no mesmo player.",
      ],
    },
    test: ["Ouça de olhos fechados: toda informação que importa precisa ser audível."],
    fails: ["Vídeos de marketing só com música e a mensagem em texto na tela."],
  },

  "1.2.6": {
    title: "Língua de sinais (Pré-gravada)",
    summary:
      "No nível AAA, vídeo pré-gravado com áudio também oferece interpretação em língua de sinais, para pessoas surdas cuja primeira língua é sinalizada, não escrita.",
    plain: [
      "Legenda é língua escrita, e para muitas pessoas surdas a primeira língua é a de sinais. Este critério pede um intérprete no vídeo ou uma versão sinalizada.",
      "Use a língua de sinais do seu público: Libras no Brasil, ASL nos Estados Unidos.",
    ],
    helps: "Pessoas surdas que leem melhor uma língua de sinais do que o texto escrito.",
    meet: {
      content: [
        "Grave o intérprete junto com o vídeo, grande o bastante para ler a configuração das mãos e a expressão facial.",
        "Priorize os vídeos que mais importam: onboarding, serviços e informação pública.",
      ],
    },
    test: ["Confira se cada vídeo pré-gravado tem versão em língua de sinais, com o intérprete visível e grande."],
    fails: ["Janela de intérprete tão pequena que não dá para ler as mãos."],
  },

  "1.2.7": {
    title: "Audiodescrição Estendida (Pré-gravada)",
    summary:
      "No nível AAA, quando as pausas do áudio são curtas demais para descrever o que importa, o vídeo pausa para uma audiodescrição estendida e depois continua.",
    plain: [
      "A audiodescrição comum cabe nas pausas naturais do áudio. Quando o vídeo é denso e não sobra espaço, a descrição estendida pausa o vídeo, descreve e retoma.",
    ],
    helps: "Pessoas cegas assistindo a vídeos densos em informação, como treinamentos e tutoriais.",
    meet: { content: ["Produza uma versão descrita que congela a imagem onde a descrição precisa de mais tempo."] },
    test: ["Ouça a versão descrita: todo visual importante está coberto, mesmo nas cenas rápidas?"],
    fails: ["Descrições que pulam detalhes porque não havia pausa para encaixar."],
  },

  "1.2.8": {
    title: "Mídia Alternativa (Pré-gravada)",
    summary:
      "No nível AAA, todo vídeo pré-gravado tem uma alternativa completa em texto, como um roteiro com falas e descrição do visual, que dá para seguir sem assistir.",
    plain: [
      "Mídia alternativa é um documento que conta o vídeo inteiro em texto: quem diz o quê, o que é mostrado e o que acontece. É o único jeito de algumas pessoas, como pessoas surdocegas que usam braille, acessarem o conteúdo.",
    ],
    helps: "Pessoas surdocegas que usam braille, e quem prefere ler a assistir.",
    meet: {
      content: [
        "Escreva a alternativa a partir do roteiro e da edição, e confira com o vídeo final.",
        "Coloque o link logo ao lado do player.",
      ],
    },
    test: ["Leia a alternativa sem assistir, depois assista: o texto deixou algo de fora?"],
    fails: ["Uma transcrição só das falas, sem nada sobre o que é mostrado."],
  },

  "1.2.9": {
    title: "Apenas Áudio (Ao Vivo)",
    summary:
      "No nível AAA, áudio ao vivo sem vídeo, como uma rádio ou uma transmissão só de voz, tem alternativa em texto ao vivo, em geral legenda em tempo real ou roteiro.",
    plain: [
      "Uma transmissão ao vivo só de áudio, como um webinar sem vídeo ou uma rádio, precisa de texto que acompanhe em tempo real. Um roteiro serve se quem fala segue o roteiro à risca.",
    ],
    helps: "Pessoas surdas e com deficiência auditiva que querem acompanhar áudio ao vivo.",
    meet: { content: ["Ofereça texto em tempo real por um serviço de legenda, ou publique o roteiro quando a fala for lida."] },
    test: ["Acompanhe uma sessão ao vivo só pelo texto: ele acompanha a fala?"],
    fails: ["Uma transmissão de áudio ao vivo com transcrição publicada dias depois."],
  },

  "1.3.1": {
    title: "Informações e Relações",
    summary:
      "A estrutura que se vê, como títulos, listas, tabelas, rótulos e grupos, precisa existir no código, para a tecnologia assistiva transmitir as mesmas relações.",
    plain: [
      "Quando o design mostra que algo é um título, uma lista, uma tabela, um campo obrigatório ou um grupo de opções, esse significado precisa estar na marcação, não só no estilo. Texto em negrito com cara de título é só texto para um leitor de tela.",
      "É o critério que faz o HTML semântico importar: h1 a h6, ul e ol, table com th, label ligado ao seu input, fieldset e legend.",
    ],
    helps:
      "Pessoas cegas que usam leitor de tela e navegam por títulos, listas e landmarks, e pessoas com deficiência cognitiva que usam ferramentas que reformatam o conteúdo.",
    meet: {
      design: [
        "Anote os níveis de título, os landmarks e os grupos de formulário na spec, para não depender do palpite de quem desenvolve.",
        "Desenhe os componentes pensando na semântica: abas, tabela e lista têm, cada uma, o seu papel.",
      ],
      dev: [
        "Use elementos nativos primeiro: títulos, listas, tabelas com th e scope, label com for, fieldset e legend.",
        "Ao criar um widget próprio, adicione os papéis e relações ARIA que o elemento nativo teria.",
      ],
    },
    test: [
      "Confira a hierarquia de títulos com uma extensão ou pela árvore de acessibilidade: ela bate com a hierarquia visual?",
      "Desligue o CSS: a página continua com uma estrutura que faz sentido?",
      "Rode o axe ou o Design Audit para achar listas quebradas, tabelas sem cabeçalho e papéis ARIA órfãos.",
    ],
    fails: [
      "Títulos feitos com div em negrito, e tags de título usadas só pelo tamanho da fonte.",
      "Grids de layout montados como tabela de dados, e tabelas de dados montadas com div.",
      "Campos de formulário cujo rótulo visível não está ligado ao input.",
    ],
  },

  "1.3.2": {
    title: "Sequência com Significado",
    summary:
      "Quando a ordem do conteúdo muda o sentido, a ordem de leitura no código precisa acompanhar, para leitores de tela apresentarem tudo na sequência certa.",
    plain: [
      "Leitores de tela leem o DOM em ordem. Se o CSS posiciona as coisas de um jeito que a ordem visual difere da ordem do código, e essa ordem importa, a pessoa ouve o conteúdo embaralhado.",
    ],
    helps: "Pessoas cegas que usam leitor de tela, e quem vê a página sem estilo ou ampliada numa coluna só.",
    meet: {
      dev: ["Mantenha a ordem do DOM igual à ordem visual. Cuidado com order no flex, posicionamento no grid e position absolute."],
      design: ["Quando o layout se reorganiza no mobile, defina a ordem dos blocos explicitamente, para o código seguir."],
    },
    test: [
      "Leia a página com leitor de tela ou sem CSS e compare com a ordem visual de leitura.",
      "Navegue com Tab: a sequência acompanha o layout.",
    ],
    fails: [
      "Um preço posicionado ao lado do produto mas que vem muito depois no código.",
      "Colunas que são lidas na horizontal, linha por linha, em vez de coluna por coluna.",
    ],
  },

  "1.3.3": {
    title: "Características Sensoriais",
    summary:
      "Instruções não podem depender só de forma, cor, tamanho, posição ou som. \"Clique no botão redondo à direita\" falha para quem não vê o layout.",
    plain: [
      "Instruções como \"aperte o botão verde\", \"veja a caixa à esquerda\" ou \"aguarde o bipe\" pressupõem um sentido que a pessoa pode não ter. Acrescente uma referência que funcione sem esse sentido, em geral o rótulo visível.",
    ],
    helps:
      "Pessoas cegas, pessoas com baixa visão que veem só parte da tela, pessoas com daltonismo e quem depende de referências claras em texto.",
    meet: {
      content: [
        "Refira-se aos controles pelo rótulo: \"selecione Continuar\", não \"a seta abaixo\".",
        "Quando citar uma posição, diga o nome também: \"use o painel Filtros, à esquerda\".",
      ],
      design: ["Dê a todo controle um rótulo em texto visível que as instruções possam citar."],
    },
    test: [
      "Procure na interface e nos textos de ajuda palavras como esquerda, direita, acima, abaixo, redondo, quadrado, vermelho, verde e bipe, e confira se cada uma tem outro jeito de identificar a coisa.",
    ],
    fails: [
      "\"Os campos obrigatórios estão em vermelho\" como única forma de saber.",
      "\"Clique no ícone no canto superior direito\" sem nome para o ícone.",
    ],
  },

  "1.3.4": {
    title: "Orientação",
    summary:
      "O conteúdo funciona em retrato e em paisagem e não trava a tela numa orientação, a não ser que uma orientação seja essencial, como num app de piano.",
    plain: [
      "Algumas pessoas têm o aparelho preso numa posição fixa, numa cadeira de rodas por exemplo, e não conseguem girá-lo. Se o site força retrato ou paisagem, elas ficam de fora.",
    ],
    helps: "Pessoas com deficiência motora com o aparelho fixo, e qualquer pessoa que não consegue girar o celular.",
    meet: {
      design: ["Desenhe cada tela para funcionar nas duas orientações, mesmo que uma seja a principal."],
      dev: ["Não trave a orientação com a Screen Orientation API nem com transforms de CSS que giram a página."],
    },
    test: ["Abra cada tela num celular e num tablet em retrato e em paisagem: tudo precisa estar disponível nas duas."],
    fails: [
      "Um aviso \"gire o seu aparelho\" que bloqueia o conteúdo.",
      "Manifest do app travado em retrato.",
    ],
  },

  "1.3.5": {
    title: "Identificar o Propósito de Entrada",
    summary:
      "Campos que pedem dados da própria pessoa, como nome, email, telefone ou endereço, declaram o propósito com autocomplete, para o navegador poder preencher.",
    plain: [
      "Quando um campo coleta informação sobre quem está preenchendo, o código precisa dizer o que é, com os valores de autocomplete do HTML (name, email, tel, street-address, bday e outros). Aí o navegador preenche sozinho, e ferramentas assistivas podem mostrar ícones conhecidos.",
    ],
    helps:
      "Pessoas com deficiência cognitiva que têm dificuldade de lembrar ou digitar dados pessoais, e pessoas com deficiência motora para quem digitar é lento ou dói.",
    meet: {
      dev: [
        "Coloque o token de autocomplete certo em cada campo sobre a pessoa: given-name, family-name, email, tel, postal-code, cc-number e assim por diante.",
        "Não desligue o autocomplete nesses campos.",
      ],
    },
    test: [
      "Inspecione cada campo de dado pessoal e compare o valor de autocomplete com a lista do HTML.",
      "Rode o axe ou o Design Audit para pegar valores de autocomplete inválidos.",
    ],
    fails: [
      "autocomplete=\"off\" num formulário de checkout.",
      "Valores inventados como autocomplete=\"user-email\".",
    ],
  },

  "1.3.6": {
    title: "Identificar o Propósito",
    summary:
      "No nível AAA, o propósito de componentes, ícones e regiões pode ser lido por software, para ferramentas pessoais adaptarem a interface com símbolos familiares.",
    plain: [
      "Além dos campos de formulário, este critério pede que landmarks, ícones e controles exponham seu propósito de um jeito que software consiga ler, para as ferramentas da pessoa personalizarem a interface: trocar ícones por outros conhecidos, esconder o que é extra ou simplificar a página.",
    ],
    helps: "Pessoas com deficiência cognitiva que usam ferramentas de personalização para tornar a interface familiar.",
    meet: {
      dev: [
        "Use landmarks (header, nav, main, footer) e elementos semânticos de forma consistente.",
        "Nomeie ícones e controles com clareza, e siga as semânticas de personalização que estão surgindo, quando der.",
      ],
    },
    test: ["Confira se cada região tem landmark e se cada ícone ou controle tem um propósito no código."],
    fails: ["Páginas feitas só de div sem rótulo, sem nenhum landmark."],
  },

  "1.4.1": {
    title: "Uso de Cores",
    summary:
      "A cor não pode ser o único jeito de mostrar uma informação, ação ou estado. Combine com texto, ícone, padrão ou sublinhado, para a mensagem chegar a todo mundo.",
    plain: [
      "Borda vermelha para erro, bolinha verde para online ou palavra azul para link dependem de ver cor. Acrescente um segundo sinal: ícone e mensagem de erro, um rótulo de status, sublinhado nos links dentro do texto.",
      "A cor continua podendo ser usada. Ela só não pode ser o único sinal.",
    ],
    helps: "Pessoas com daltonismo, pessoas com baixa visão, e quem está numa tela monocromática ou lavada pelo sol.",
    meet: {
      design: [
        "Confira cada estado da biblioteca de componentes (erro, sucesso, selecionado, desabilitado) em escala de cinza: continua claro?",
        "Sublinhe os links no corpo do texto, ou dê a eles outro sinal que não seja cor.",
        "Dê às séries de gráfico padrões, rótulos ou anotações diretas, não só cores.",
      ],
    },
    test: [
      "Veja a página em escala de cinza ou num simulador de daltonismo e procure significado que some.",
      "Rode o axe ou o Design Audit para achar links no texto que diferem só pela cor.",
    ],
    fails: [
      "Erro de formulário mostrado só com borda vermelha.",
      "Legenda de gráfico que liga as séries só pela cor.",
      "Links no parágrafo sem sublinhado e com pouco contraste em relação ao texto.",
    ],
  },

  "1.4.2": {
    title: "Controle de Áudio",
    summary:
      "Áudio que toca sozinho por mais de 3 segundos precisa de um jeito de pausar ou parar, ou de um volume próprio. Melhor ainda: nunca toque som sozinho.",
    plain: [
      "Quem usa leitor de tela ouve a página. Um som que começa sozinho abafa o leitor de tela, e a pessoa pode não conseguir achar o controle para parar.",
    ],
    helps: "Pessoas cegas que usam leitor de tela, e pessoas que se distraem fácil com som.",
    meet: {
      design: ["Comece em silêncio. Deixe a pessoa iniciar qualquer áudio."],
      dev: ["Evite autoplay com som. Se for inevitável, coloque o controle de pausa primeiro na ordem de foco."],
    },
    test: [
      "Abra cada página e ouça: algum som começa sozinho e dura mais de 3 segundos?",
      "Se sim, confira se dá para parar rápido pelo teclado.",
    ],
    fails: ["Vídeo de fundo com som que começa quando a página carrega."],
  },

  "1.4.3": {
    title: "Contraste (Mínimo)",
    summary:
      "Texto precisa de contraste de pelo menos 4,5:1 com o fundo, e texto grande de pelo menos 3:1. Logos, texto decorativo e controles desabilitados são exceção.",
    plain: [
      "A razão de contraste compara a luminância do texto e do fundo, de 1:1 (sem contraste) a 21:1 (preto no branco). Texto normal precisa de 4,5:1. Texto grande, a partir de 24 px regular ou cerca de 18,7 px em negrito, precisa de 3:1.",
      "Vale para todo estado do texto: placeholder, hover e foco, mensagens de erro e texto sobre imagem. Exceções: logos, texto puramente decorativo e texto em controles inativos (desabilitados).",
    ],
    helps:
      "Pessoas com baixa visão, pessoas com daltonismo, pessoas idosas, e todo mundo lendo o celular no sol.",
    meet: {
      design: [
        "Coloque o contraste nos tokens de cor: junte cada token de texto com os fundos em que ele pode aparecer e registre a razão.",
        "Confira os casos difíceis: texto cinza secundário, placeholder, texto sobre cor da marca e texto sobre foto.",
      ],
      dev: [
        "Use os design tokens em vez de cores avulsas, para que uma correção no token corrija todos os usos.",
        "Coloque um fundo sólido ou uma película atrás de texto sobre imagem.",
      ],
    },
    test: [
      "Rode o axe ou o Design Audit: a regra color-contrast pega a maior parte do texto sobre fundo sólido.",
      "Confira à mão o que as ferramentas não pegam: texto sobre gradiente e imagem, estados de hover e foco, e mensagens que aparecem depois de uma ação.",
      "Use o verificador de contraste da página deste critério para qualquer par em dúvida.",
    ],
    fails: [
      "Texto corrido cinza claro (#999 no branco dá 2,85:1).",
      "Placeholder usado como rótulo, com pouco contraste.",
      "Texto branco sobre uma cor de marca clara que só passa em tamanho grande.",
    ],
  },

  "1.4.4": {
    title: "Redimensionar Texto",
    summary:
      "O texto pode ser ampliado até 200% sem tecnologia assistiva e sem perder conteúdo ou função. Nunca bloqueie o zoom, e deixe o layout crescer junto com o texto.",
    plain: [
      "As pessoas aumentam o texto com o zoom do navegador ou com a configuração de tamanho de fonte. Em 200%, nada pode ser cortado, sobrepor ou parar de funcionar.",
    ],
    helps: "Pessoas com baixa visão e muitas pessoas idosas.",
    meet: {
      design: ["Desenhe componentes que crescem com o conteúdo: sem altura fixa em contêiner de texto, rótulos que podem quebrar linha."],
      dev: [
        "Use unidades relativas (rem, em) na tipografia e deixe os contêineres se ajustarem ao conteúdo.",
        "Nunca use maximum-scale=1 ou user-scalable=no na meta viewport.",
      ],
    },
    test: [
      "Dê zoom de 200% no navegador e passe por cada página: todo texto está legível e todo controle funciona?",
      "Rode o axe ou o Design Audit para pegar uma meta viewport que bloqueia o zoom.",
    ],
    fails: [
      "Botões com altura fixa em que o texto ampliado é cortado.",
      "user-scalable=no no mobile.",
    ],
  },

  "1.4.5": {
    title: "Imagens de Texto",
    summary:
      "Use texto de verdade, não imagem de texto, a não ser que a imagem seja personalizável ou o visual seja essencial, como num logo. Texto real amplia e se adapta.",
    plain: [
      "Texto dentro de imagem fica borrado quando ampliado, não muda de cor nem de espaçamento, não é traduzido e não aparece para a busca. Use texto em HTML com estilo. Logos e casos em que a própria apresentação é o ponto são exceção.",
    ],
    helps: "Pessoas com baixa visão que ampliam ou mudam as cores, e pessoas com dislexia que trocam fonte e espaçamento.",
    meet: {
      design: ["Mantenha títulos, banners e botões como texto vivo no design, não achatados em imagem."],
      content: ["Quando publicar um banner ou um card de citação, coloque as palavras na página como texto também."],
    },
    test: ["Procure texto dentro de imagens e veja se ele poderia ser texto de verdade."],
    fails: ["Banners promocionais em que a oferta só existe dentro de um JPG."],
  },

  "1.4.6": {
    title: "Contraste (Melhorado)",
    summary:
      "No nível AAA, texto precisa de contraste de pelo menos 7:1, e texto grande de pelo menos 4,5:1, para quem tem baixa visão e precisa de mais que o mínimo AA.",
    plain: [
      "A versão mais rígida do 1.4.3. Mesmas exceções (logos, decoração, controles desabilitados), razões maiores: 7:1 para texto normal e 4,5:1 para texto grande.",
    ],
    helps: "Pessoas com baixa visão moderada que não usam ampliação nem ferramentas de contraste.",
    meet: {
      design: [
        "Escolha um par de texto e fundo que chegue a 7:1, e deixe os cinzas de contraste menor só para texto não essencial no AA.",
        "Pense num tema de alto contraste construído com os mesmos tokens.",
      ],
    },
    test: ["Confira os pares de texto contra 7:1 (o axe tem a regra color-contrast-enhanced, desligada por padrão) ou com o verificador da página deste critério."],
    fails: ["Texto corrido com 5:1, ótimo para AA mas abaixo do AAA."],
  },

  "1.4.7": {
    title: "Áudio de fundo baixo ou sem Áudio de fundo",
    summary:
      "No nível AAA, fala pré-gravada não tem som de fundo, permite desligar o fundo, ou deixa o fundo pelo menos 20 dB abaixo da voz, para a fala ficar clara.",
    plain: [
      "Música ou som ambiente debaixo de uma voz dificulta separar a fala para quem tem deficiência auditiva. Tire o fundo, torne opcional, ou mixe bem abaixo da voz.",
    ],
    helps: "Pessoas com deficiência auditiva e pessoas com dificuldade de processamento auditivo.",
    meet: { content: ["Mixe a narração com a música de fundo pelo menos 20 dB mais baixa, ou ofereça uma versão só com a voz."] },
    test: ["Ouça a narração: o fundo compete com a voz?"],
    fails: ["Abertura de podcast com música alta por cima de quem apresenta."],
  },

  "1.4.8": {
    title: "Apresentação Visual",
    summary:
      "No nível AAA, blocos de texto deixam a pessoa escolher as cores, ficam abaixo de 80 caracteres por linha, não são justificados e têm bom espaço entre linhas.",
    plain: [
      "Em textos longos, a pessoa pode escolher as cores de texto e fundo, as linhas têm no máximo 80 caracteres (40 em chinês, japonês e coreano), o texto não é justificado, o espaço entre linhas é de pelo menos 1,5 e os parágrafos ficam mais afastados, e o texto amplia até 200% sem rolagem horizontal.",
    ],
    helps: "Pessoas com baixa visão e pessoas com dislexia ou outras dificuldades de leitura.",
    meet: {
      design: [
        "Defina uma largura máxima para texto de leitura (entre 60 e 75 caracteres) e alinhamento à esquerda.",
        "Use altura de linha de 1,5 ou mais no texto corrido.",
      ],
      dev: ["Respeite as cores escolhidas pela pessoa e o modo de cores forçadas, em vez de sobrescrever."],
    },
    test: ["Meça o comprimento da linha em telas largas, confira alinhamento e espaçamento, e dê zoom de 200%."],
    fails: ["Texto justificado esticado numa coluna de largura total no desktop."],
  },

  "1.4.9": {
    title: "Imagens de Texto (sem exceção)",
    summary:
      "No nível AAA, imagem de texto só aparece como pura decoração ou quando o visual é essencial, como num logo. Aqui não há exceção para imagens personalizáveis.",
    plain: [
      "A versão rígida do 1.4.5. Nem imagens que a pessoa poderia personalizar são aceitas. Tudo o que se lê como texto deve ser texto.",
    ],
    helps: "Pessoas com baixa visão que precisam ampliar e reestilizar todo texto.",
    meet: {
      design: ["Mantenha todo texto vivo, inclusive em ilustrações e diagramas, quando der."],
      content: ["Refaça gráficos cheios de texto, como infográficos, em HTML."],
    },
    test: ["Ache cada imagem que contém texto e confira se é um logo ou decoração."],
    fails: ["Um infográfico entregue como uma imagem grande só."],
  },

  "1.4.10": {
    title: "Realinhar",
    summary:
      "O conteúdo se reorganiza numa tela de 320 px de largura sem rolar em duas direções, para quem dá zoom de 400% ler rolando num sentido só, sem perder nada.",
    plain: [
      "Dar zoom de 400% numa página de desktop deixa uma área de 320 pixels CSS de largura. Nessa largura, o conteúdo deve se reorganizar numa coluna e rolar só na vertical. Para texto horizontal, o equivalente é 256 px de altura.",
      "Conteúdo que precisa de duas dimensões para fazer sentido, como mapas, tabelas de dados, diagramas e barras de ferramentas, é exceção. Em inglês o critério se chama Reflow.",
    ],
    helps: "Pessoas com baixa visão que ampliam muito e não conseguem acompanhar linhas que saem pela lateral da tela.",
    meet: {
      design: [
        "Desenhe um layout de 320 px para cada página, o mesmo exercício de uma tela de celular pequena.",
        "Decida cedo como tabelas, cabeçalhos fixos e painéis laterais se comportam nessa largura.",
      ],
      dev: [
        "Use layout responsivo (flex wrap, grid com minmax, media queries) em vez de larguras fixas.",
        "Deixe palavras longas e URLs quebrarem com overflow-wrap.",
      ],
    },
    test: [
      "Deixe o navegador com 1280 px de largura e dê zoom de 400%, ou ajuste a viewport para 320 px: há rolagem horizontal ou conteúdo escondido?",
      "Use a prévia de realinhamento da página deste critério para ver a ideia.",
    ],
    fails: [
      "Contêineres de largura fixa que obrigam a rolar para o lado.",
      "Cabeçalhos fixos que ocupam quase toda a tela ampliada.",
    ],
  },

  "1.4.11": {
    title: "Contraste Não textual",
    summary:
      "Bordas de controles, indicadores de foco e gráficos com significado precisam de contraste de 3:1 com as cores vizinhas, para se ver o que é interativo.",
    plain: [
      "O texto tem o 1.4.3. Este critério cobre o resto: a borda de um input, o contorno de um checkbox, o preenchimento de um toggle, o anel de foco, e as partes de ícones e gráficos necessárias para entendê-los. Cada uma precisa de pelo menos 3:1 em relação ao que está ao lado.",
      "Controles desabilitados e gráficos puramente decorativos são exceção.",
    ],
    helps: "Pessoas com baixa visão e com daltonismo que precisam achar campos, botões e estados.",
    meet: {
      design: [
        "Confira os tokens de borda de inputs, checkboxes e radios contra o fundo, e também os estados selecionado e de foco.",
        "Em gráficos, dê às linhas e fatias 3:1 em relação às vizinhas, ou acrescente separadores e rótulos.",
      ],
    },
    test: [
      "Meça o contraste dos limites e estados dos controles, dos indicadores de foco e dos traços de ícones com significado.",
      "Use o verificador de contraste da página deste critério, com 3:1 como meta.",
    ],
    fails: [
      "Bordas de input cinza claro (#ddd no branco) que deixam os campos invisíveis.",
      "Aba selecionada indicada só por um tom bem claro.",
    ],
  },

  "1.4.12": {
    title: "Espaçamento de Texto",
    summary:
      "Nada quebra quando a pessoa aumenta o espaçamento para altura de linha 1,5, parágrafos 2x, letras 0,12 e palavras 0,16 vezes o tamanho da fonte.",
    plain: [
      "Muita gente usa extensões do navegador para aumentar o espaço entre linhas, letras e palavras, o que facilita a leitura. Seu layout não precisa usar esses valores, mas não pode cortar, sobrepor nem perder conteúdo quando eles são aplicados.",
    ],
    helps: "Pessoas com dislexia e com baixa visão que leem melhor com mais espaço.",
    meet: {
      design: ["Dê espaço para o texto crescer nos contêineres. Evite altura fixa em cards, botões e abas."],
      dev: [
        "Evite altura fixa e overflow: hidden em texto. Deixe os contêineres crescerem com o conteúdo.",
        "Não defina espaçamento com estilos inline !important que impedem a pessoa de sobrescrever.",
      ],
    },
    test: [
      "Aplique os quatro valores com um bookmarklet de espaçamento ou com o botão da página deste critério, e confira cada componente: algo cortado ou sobreposto?",
      "Rode o axe ou o Design Audit para pegar espaçamento inline que não pode ser sobrescrito.",
    ],
    fails: [
      "Botões de altura fixa em que o texto é cortado.",
      "Títulos de card que encavalam na descrição quando a altura de linha cresce.",
    ],
  },

  "1.4.13": {
    title: "Conteúdo em foco por mouse ou teclado",
    summary:
      "Tooltips que surgem no hover ou no foco podem ser fechados sem mover o ponteiro, aceitam o ponteiro em cima deles e ficam até a pessoa sair ou fechar.",
    plain: [
      "Três regras para conteúdo que aparece no hover ou no foco. Dispensável: Esc fecha sem mover o ponteiro nem o foco. Passável: o ponteiro pode ir até ele sem ele sumir. Persistente: ele fica até o hover ou o foco sair, a pessoa fechar, ou a informação deixar de valer.",
    ],
    helps:
      "Pessoas que usam ampliador de tela e movem o ponteiro para ler, pessoas com deficiência motora, e quem precisa de mais tempo para ler.",
    meet: {
      design: [
        "Especifique o comportamento do tooltip no componente: atraso, Esc para fechar, e um caminho que o ponteiro consiga atravessar.",
        "Não coloque conteúdo essencial só num tooltip.",
      ],
      dev: ["Feche com Esc, mantenha aberto enquanto o ponteiro estiver sobre o tooltip, e não esconda por tempo."],
    },
    test: [
      "Passe o ponteiro em cada tooltip e leve até ele: ele continua?",
      "Foque o gatilho e aperte Esc: ele fecha sem mover o foco?",
      "Espere: ele some sozinho?",
    ],
    fails: [
      "Tooltips que somem quando o ponteiro vai em direção a eles.",
      "Popovers que cobrem o campo em que você está digitando e não fecham.",
    ],
  },
}
