import type { CopyTable } from "../types"

/**
 * Princípio 2, Operável. Mesmo conteúdo de en/operable.ts, escrito em português.
 * Os títulos são os nomes oficiais da tradução autorizada do W3C (pt-BR, 2025).
 */
export const operable: CopyTable = {
  "2.1.1": {
    title: "Teclado",
    summary:
      "Tudo o que dá para fazer com o mouse também funciona só com o teclado, sem exigir tempo exato. A exceção é a entrada que depende do trajeto, como desenhar.",
    plain: [
      "Todo link, botão, campo, menu, diálogo e widget próprio precisa ser alcançável e usável pelo teclado: Tab para andar, Enter ou Espaço para ativar, setas dentro de widgets compostos.",
      "A única exceção é quando a função depende do trajeto do movimento, como desenhar uma assinatura, e não só dos pontos de início e fim.",
    ],
    helps:
      "Pessoas cegas que usam leitor de tela, pessoas com deficiência motora que usam teclado, acionadores ou controle por voz, e usuários avançados.",
    meet: {
      dev: [
        "Use button, a com href, input e select nativos. Eles já vêm prontos para o teclado.",
        "Ao criar um controle próprio, adicione tabindex=\"0\", o papel certo e os eventos de Enter, Espaço e setas.",
        "Torne as regiões roláveis focáveis, para dar para rolar pelo teclado.",
      ],
      design: [
        "Especifique a interação por teclado de cada componente (que tecla faz o quê), do mesmo jeito que você especifica o hover.",
        "Evite interações que só existem no hover ou no arrastar sem alternativa.",
      ],
    },
    test: [
      "Guarde o mouse e faça todas as tarefas principais com Tab, Shift+Tab, Enter, Espaço, setas e Esc.",
      "Rode o axe ou o Design Audit para pegar regiões roláveis e frames que não recebem foco.",
    ],
    fails: [
      "Div e span clicáveis sem suporte a teclado.",
      "Menus que só abrem no hover.",
      "Dropdowns próprios que ignoram as setas.",
    ],
  },

  "2.1.2": {
    title: "Sem Bloqueio do Teclado",
    summary:
      "Se o foco do teclado entra num componente, ele também consegue sair pelo teclado. Quando sair exige mais que Tab ou setas, a página explica como fazer.",
    plain: [
      "Bloqueio de teclado é um lugar onde o foco entra e não sai: um player incorporado, um editor de texto rico, um mapa. A pessoa fica presa e precisa recarregar a página.",
    ],
    helps: "Quem usa só teclado ou acionador, incluindo quem usa leitor de tela.",
    meet: {
      dev: [
        "Teste cada widget incorporado e cada iframe de terceiros: dá para sair com Tab, Shift+Tab ou Esc?",
        "Modais devem prender o foco de propósito, mas sempre fechar com Esc e com um botão de fechar.",
      ],
    },
    test: ["Entre com Tab em cada componente e tente sair nos dois sentidos com as teclas comuns."],
    fails: [
      "Um editor de código que captura o Tab sem outra saída.",
      "Um widget de chat de terceiros que segura o foco depois de aberto.",
    ],
  },

  "2.1.3": {
    title: "Teclado (Sem Exceção)",
    summary:
      "No nível AAA, tudo funciona pelo teclado sem nenhuma exceção, nem para entrada que depende do trajeto, como desenhar, que também precisa de um modo por teclado.",
    plain: [
      "A versão rígida do 2.1.1. Até recursos que dependem do trajeto do movimento precisam oferecer um jeito de fazer o mesmo pelo teclado, como desenhar com as setas ou digitar coordenadas.",
    ],
    helps: "Pessoas que não conseguem usar nenhum dispositivo apontador.",
    meet: {
      dev: ["Dê às ferramentas de desenho e de arrastar um modo de teclado: setas para mover, Enter para posicionar, valores digitados para posições exatas."],
    },
    test: ["Faça todas as tarefas, inclusive desenhar e arrastar, só com o teclado."],
    fails: ["Um campo de assinatura sem alternativa digitada ou por teclado."],
  },

  "2.1.4": {
    title: "Atalhos de teclado por caractere",
    summary:
      "Atalhos de uma tecla só, como apertar S para salvar, podem ser desligados, remapeados para incluir uma tecla modificadora, ou só valem com o componente em foco.",
    plain: [
      "Atalhos de uma letra, número ou símbolo são fáceis de disparar sem querer, principalmente para quem usa controle por voz, em que palavras faladas viram teclas. Se você oferece esses atalhos, dê uma saída: desligar, remapear, ou limitar ao momento em que o componente está em foco.",
    ],
    helps: "Pessoas que usam entrada por voz, e pessoas com deficiência motora que apertam teclas sem querer.",
    meet: {
      dev: [
        "Prefira atalhos com modificador (Ctrl, Alt, Cmd).",
        "Se lançar atalhos de uma tecla, inclua uma configuração para desligar ou remapear.",
      ],
    },
    test: ["Liste os atalhos do app. Para cada um de uma tecla só, confira se dá para desligar, remapear, ou se só vale com foco."],
    fails: ["Atalhos de uma letra no estilo do Gmail sem configuração para desligar."],
  },

  "2.2.1": {
    title: "Tempo ajustável",
    summary:
      "Havendo limite de tempo, a pessoa pode desligar, ajustar ou estender o limite com uma ação simples e aviso prévio, a menos que seja em tempo real ou essencial.",
    plain: [
      "Expiração de sessão, formulários com tempo e telas que avançam sozinhas precisam deixar a pessoa desligar o limite, ajustar para pelo menos dez vezes mais, ou receber um aviso com pelo menos 20 segundos para estender com uma ação simples, pelo menos dez vezes.",
      "Exceções: eventos em tempo real como leilões, limites essenciais, e limites de mais de 20 horas.",
    ],
    helps:
      "Pessoas que leem devagar, pessoas com deficiência motora, quem usa leitor de tela, e qualquer um que é interrompido.",
    meet: {
      design: ["Desenhe o diálogo de aviso de expiração: quanto tempo falta, e um botão claro para continuar."],
      dev: [
        "Anuncie o aviso para o leitor de tela e mova o foco até ele.",
        "Evite meta refresh para redirecionar ou recarregar páginas por tempo.",
      ],
    },
    test: [
      "Ache cada limite de tempo e deixe acabar: você foi avisado e conseguiu estender?",
      "Rode o axe ou o Design Audit para pegar redirecionamentos com meta refresh.",
    ],
    fails: [
      "Uma sessão de banco que desloga em silêncio depois de 5 minutos.",
      "Uma página que se recarrega sozinha a cada 30 segundos.",
    ],
  },

  "2.2.2": {
    title: "Colocar em Pausa, Parar, Ocultar",
    summary:
      "Conteúdo que se move, pisca, rola ou se atualiza sozinho e dura mais de 5 segundos precisa de um controle visível para pausar, parar ou ocultar.",
    plain: [
      "Carrosséis, letreiros, banners animados e feeds ao vivo puxam a atenção para longe do conteúdo. Se algo se move, pisca ou rola sozinho por mais de 5 segundos junto com outro conteúdo, dê um controle para pausar, parar ou ocultar. Se ele se atualiza sozinho, deixe pausar ou controlar a frequência.",
    ],
    helps:
      "Pessoas com déficit de atenção ou deficiência cognitiva, pessoas com distúrbios vestibulares, e quem usa leitor de tela e tem a leitura interrompida.",
    meet: {
      design: ["Dê a todo carrossel um botão de pausa visível, e não comece rodando se der para evitar."],
      dev: [
        "Nunca use blink nem marquee. Respeite o prefers-reduced-motion.",
        "Pare a rotação do carrossel quando ele recebe foco ou hover.",
      ],
    },
    test: ["Procure tudo o que se move por mais de 5 segundos e confira se há controle de pausar, parar ou ocultar acessível pelo teclado."],
    fails: [
      "Carrosséis de destaque que giram sozinhos sem botão de pausa.",
      "Fundos animados em loop atrás de texto.",
    ],
  },

  "2.2.3": {
    title: "Sem limite de tempo",
    summary:
      "No nível AAA, o tempo não faz parte da experiência, fora mídia sincronizada não interativa e eventos em tempo real, para ninguém correr contra o relógio.",
    plain: [
      "A versão rígida do 2.2.1. Em vez de deixar a pessoa ajustar o limite, não há limite nenhum, fora mídia sincronizada e eventos em tempo real.",
    ],
    helps: "Pessoas que precisam de muito mais tempo para ler, pensar ou agir.",
    meet: { design: ["Tire contagens regressivas e etapas com tempo dos fluxos e questionários."] },
    test: ["Confira se nenhuma tarefa tem limite de tempo."],
    fails: ["Um questionário cronometrado sem modo sem tempo."],
  },

  "2.2.4": {
    title: "Interrupções",
    summary:
      "No nível AAA, a pessoa pode adiar ou suprimir interrupções, como alertas e atualizações, exceto emergências, para manter o foco na tarefa que está fazendo.",
    plain: [
      "Avisos que pulam na tela, convites de chat e atualizações de conteúdo quebram a concentração. Deixe a pessoa desligar ou adiar. Só emergências podem interromper.",
    ],
    helps: "Pessoas com déficit de atenção e deficiência cognitiva, e quem usa leitor de tela.",
    meet: {
      design: ["Inclua uma configuração de notificações para pausar atualizações que não são urgentes."],
      dev: ["Evite empurrar atualizações de conteúdo sem ação da pessoa."],
    },
    test: ["Ache cada interrupção e confira se dá para adiar ou desligar."],
    fails: ["Uma bolha de chat que aparece a cada minuto."],
  },

  "2.2.5": {
    title: "Reautenticação",
    summary:
      "No nível AAA, quando a sessão expira, a pessoa pode entrar de novo e continuar sem perder dados, para uma expiração não jogar fora um formulário longo.",
    plain: [
      "Se alguém demora e a sessão expira, a pessoa pode fazer login de novo e seguir com o que já tinha preenchido.",
    ],
    helps: "Pessoas que precisam de mais tempo, e quem precisa se afastar no meio da tarefa.",
    meet: { dev: ["Salve o estado do formulário localmente ou no servidor, para sobreviver à reautenticação."] },
    test: ["Deixe a sessão expirar no meio de um formulário, entre de novo e confira se os dados continuam lá."],
    fails: ["Um formulário de inscrição longo que se esvazia depois de expirar."],
  },

  "2.2.6": {
    title: "Limites de Tempo",
    summary:
      "No nível AAA, a pessoa é avisada de quanto tempo pode ficar inativa antes de perder dados, a não ser que os dados fiquem guardados por mais de 20 horas.",
    plain: [
      "Se a inatividade pode causar perda de dados, avise antes, por exemplo \"seu carrinho fica guardado por 30 minutos\", para a pessoa se planejar.",
    ],
    helps: "Pessoas com deficiência cognitiva que fazem pausas ou precisam de mais tempo.",
    meet: {
      design: ["Mostre o limite de inatividade no começo da tarefa."],
      content: ["Escreva o aviso com clareza, com o tempo real."],
    },
    test: ["Ache os limites de tempo que perdem dados e confira se a pessoa é avisada antes."],
    fails: ["Um checkout que esvazia o carrinho por inatividade sem avisar."],
  },

  "2.3.1": {
    title: "Três Flashes ou Abaixo do Limite",
    summary:
      "Nada pisca mais de três vezes em qualquer período de um segundo, a não ser que os flashes fiquem abaixo dos limites de segurança, para não provocar convulsões.",
    plain: [
      "Conteúdo que pisca pode provocar convulsões em pessoas com epilepsia fotossensível. Mantenha qualquer flash em três por segundo ou menos, ou pequeno e com pouco contraste o bastante para ficar abaixo dos limites. Flashes de vermelho saturado são os mais perigosos.",
    ],
    helps: "Pessoas com epilepsia fotossensível e outros distúrbios convulsivos.",
    meet: {
      design: ["Evite efeitos de flash na interface, em anúncios e em transições."],
      content: ["Confira vídeos e GIFs em busca de efeito estroboscópico antes de publicar."],
    },
    test: ["Procure conteúdo que pisca e conte os flashes por segundo. Em vídeo, use uma ferramenta de análise de fotossensibilidade como o PEAT."],
    fails: ["Um vídeo com luz estroboscópica ou cortes de cena muito rápidos."],
  },

  "2.3.2": {
    title: "Três Flashes",
    summary:
      "No nível AAA, nada pisca mais de três vezes em qualquer período de um segundo. Não há exceção de limite, nem para flashes pequenos ou de pouco contraste.",
    plain: [
      "A versão rígida do 2.3.1: os limites de tamanho e contraste não valem. Três flashes por segundo é o teto.",
    ],
    helps: "Pessoas com epilepsia fotossensível.",
    meet: {
      design: ["Desenhe sem efeitos de flash."],
      content: ["Tire as cenas com flash do vídeo na edição."],
    },
    test: ["Confira cada animação e vídeo: mais de três flashes por segundo?"],
    fails: ["Um indicador pequeno que pisca quatro vezes por segundo."],
  },

  "2.3.3": {
    title: "Animação de Interações",
    summary:
      "No nível AAA, movimento disparado por interação, como parallax ou transições com zoom, pode ser desligado, a menos que a animação seja essencial para a função.",
    plain: [
      "Movimento grande ao rolar ou clicar pode causar tontura e enjoo em pessoas com distúrbios vestibulares. Ofereça um jeito de desligar o movimento que não é essencial, o mais comum sendo respeitar a configuração de reduzir movimento do sistema.",
    ],
    helps: "Pessoas com distúrbios vestibulares, enxaqueca e dificuldades de atenção.",
    meet: {
      design: ["Defina uma versão com movimento reduzido de cada transição: fade em vez de deslizar ou dar zoom."],
      dev: ["Coloque as animações não essenciais dentro de uma media query prefers-reduced-motion."],
    },
    test: ["Ligue reduzir movimento no sistema e confira se parallax, zooms e deslizamentos grandes param."],
    fails: ["Rolagem com parallax que ignora a configuração de reduzir movimento."],
  },

  "2.4.1": {
    title: "Contornar Blocos",
    summary:
      "As páginas oferecem um jeito de pular blocos repetidos, como cabeçalho e menu, com link de pular, landmarks ou títulos, para chegar rápido ao conteúdo.",
    plain: [
      "Sem um atalho, quem usa teclado precisa passar pelo menu inteiro com Tab em toda página. Um link de pular para o conteúdo, landmarks corretos (header, nav, main) e títulos dão um caminho por cima.",
    ],
    helps: "Quem usa teclado e quem usa leitor de tela, em toda página.",
    meet: {
      dev: [
        "Coloque um link de pular como primeiro elemento focável, visível no foco, que leva ao main.",
        "Use os elementos de landmark: header, nav, main, footer.",
      ],
      design: ["Desenhe o estado de foco do link de pular."],
    },
    test: [
      "Aperte Tab ao abrir a página: a primeira parada deve ser um link de pular que funciona.",
      "Rode o axe ou o Design Audit para conferir se há link de pular, landmark ou título.",
    ],
    fails: ["Um mega menu com 60 links antes do conteúdo e nenhum jeito de pular."],
  },

  "2.4.2": {
    title: "Página com Título",
    summary:
      "Toda página tem um título que descreve o assunto ou a finalidade, para a pessoa saber onde está pela aba, pelo histórico e pelo que o leitor de tela diz antes.",
    plain: [
      "O elemento title é a primeira coisa que o leitor de tela anuncia e o que aparece em abas e favoritos. Faça um título único e descritivo, com a página específica primeiro e o nome do site depois.",
    ],
    helps: "Quem usa leitor de tela, pessoas com deficiência cognitiva, e quem tem muitas abas abertas.",
    meet: {
      content: ["Escreva títulos como \"Página específica · Site\", por exemplo \"Pedido 1042 · Acme\"."],
      dev: ["Atualize o document.title em toda troca de rota em single page apps."],
    },
    test: [
      "Confira se o título de cada página existe, é único e descreve a página.",
      "Em single page apps, navegue e veja se o título muda.",
    ],
    fails: ["Todas as rotas de um app React com o título \"React App\"."],
  },

  "2.4.3": {
    title: "Ordem do Foco",
    summary:
      "Quando o foco percorre a página em sequência, ele segue uma ordem que preserva o sentido e a tarefa, em geral a mesma ordem em que se lê o layout.",
    plain: [
      "A ordem do Tab vem da ordem do DOM e do tabindex. Se o foco pula de um lado para o outro, ou se um diálogo abre sem o foco entrar nele, a pessoa se perde.",
    ],
    helps: "Quem usa teclado, quem usa leitor de tela e pessoas com dificuldade de atenção ou memória.",
    meet: {
      dev: [
        "Mantenha a ordem do DOM alinhada com a ordem visual e evite tabindex positivo.",
        "Mova o foco para dentro do diálogo quando ele abre, e de volta para o gatilho quando fecha.",
      ],
      design: ["Anote a ordem de foco em telas complexas, como formulários em duas colunas."],
    },
    test: ["Navegue com Tab pela página e veja se a sequência faz sentido e se nada é pulado."],
    fails: [
      "tabindex=\"5\" espalhado pela página.",
      "Um modal que abre enquanto o foco fica atrás dele.",
    ],
  },

  "2.4.4": {
    title: "Finalidade do Link (Em contexto)",
    summary:
      "A finalidade de cada link fica clara pelo texto, ou pelo texto junto com a frase, item de lista ou célula de tabela em volta, para o link fazer sentido sozinho.",
    plain: [
      "Quem usa leitor de tela costuma abrir uma lista com todos os links. \"Clique aqui\" e \"Saiba mais\" repetidos dez vezes não dizem nada. O texto do link, mais o contexto que o código consegue associar a ele, precisa dizer aonde ele leva.",
    ],
    helps: "Quem usa leitor de tela e percorre os links, e pessoas com deficiência cognitiva.",
    meet: {
      content: ["Escreva o texto do link nomeando o destino: \"Leia o guia de preços\", não \"Clique aqui\"."],
      dev: [
        "Se o design pede um texto visível curto, complete o nome acessível com texto visualmente oculto.",
        "Dê aos links de imagem um alt que descreva o destino.",
      ],
    },
    test: [
      "Liste todos os links com um leitor de tela ou extensão: dá para saber aonde cada um leva?",
      "Rode o axe ou o Design Audit para achar links sem nome acessível.",
    ],
    fails: [
      "Vários links \"Saiba mais\" sem contexto oculto.",
      "Links só de ícone sem nome.",
    ],
  },

  "2.4.5": {
    title: "Várias Formas",
    summary:
      "A pessoa tem mais de um jeito de achar uma página dentro do site, como menu, busca, mapa do site ou links relacionados, exceto nas etapas de um processo.",
    plain: [
      "Algumas pessoas navegam pelo menu, outras buscam, outras preferem um índice. Oferecer pelo menos dois caminhos deixa cada um usar o que funciona para si. Páginas que são uma etapa de um processo, como o checkout, são exceção.",
    ],
    helps: "Pessoas com deficiência cognitiva, quem usa leitor de tela e pessoas com baixa visão.",
    meet: { design: ["Junte o menu principal com busca, mapa do site ou uma lista de páginas relacionadas."] },
    test: ["Escolha algumas páginas profundas e confira se dá para chegar a cada uma de pelo menos dois jeitos."],
    fails: ["Um site grande só com menu hambúrguer e sem busca."],
  },

  "2.4.6": {
    title: "Cabeçalhos e Rótulos",
    summary:
      "Títulos e rótulos descrevem o assunto ou a finalidade do que apresentam, para a pessoa passar o olho na página e entender cada campo antes de preencher.",
    plain: [
      "Aqui o ponto são as palavras, não a existência de títulos e rótulos (isso é o 1.3.1 e o 3.3.2). Um título deve dizer do que trata a seção, e um rótulo deve dizer o que preencher.",
    ],
    helps: "Quem usa leitor de tela e pula de título em título, e pessoas com deficiência cognitiva.",
    meet: {
      content: [
        "Escreva títulos que resumem a seção, não títulos espertos que escondem o assunto.",
        "Use rótulos que nomeiam o que se espera, com o formato quando ele importa.",
      ],
      design: ["Evite rótulos repetidos, como dois campos chamados \"Nome\"."],
    },
    test: ["Leia só os títulos e rótulos: eles descrevem o conteúdo e os campos?"],
    fails: ["Seções chamadas \"Mais\" e \"Outros\", e campos com rótulo \"Campo 1\"."],
  },

  "2.4.7": {
    title: "Foco Visível",
    summary:
      "Tudo o que recebe foco do teclado mostra um indicador de foco visível, para quem usa teclado sempre saber onde está e o que está prestes a ativar.",
    plain: [
      "Tirar o contorno de foco do navegador sem colocar outro deixa quem usa teclado sem saber onde está. Todo elemento focável precisa de um estado de foco visível.",
    ],
    helps: "Quem usa teclado, pessoas com baixa visão e pessoas com dificuldade de atenção.",
    meet: {
      design: ["Desenhe um estado de foco para cada componente interativo, e transforme em token para ficar consistente."],
      dev: ["Nunca escreva outline: none sem substituto. Use :focus-visible para mostrar o foco a quem usa teclado."],
    },
    test: ["Navegue com Tab pela página inteira: dá para ver sempre qual elemento está em foco?"],
    fails: ["Um outline: none global no reset de CSS."],
  },

  "2.4.8": {
    title: "Localização",
    summary:
      "No nível AAA, a pessoa consegue saber onde está dentro de um conjunto de páginas, por breadcrumbs, um item de menu destacado ou a etapa atual de um processo.",
    plain: [
      "Sinais de orientação ajudam quem se perde: uma trilha de breadcrumbs, a seção atual marcada no menu, ou \"etapa 2 de 4\" num fluxo.",
    ],
    helps: "Pessoas com deficiência cognitiva e qualquer pessoa no fundo de um site grande.",
    meet: { design: ["Mostre a localização atual na navegação e coloque breadcrumbs nas páginas profundas."] },
    test: ["Em algumas páginas profundas, confira se dá para saber onde você está."],
    fails: ["Um formulário de várias etapas sem indicação de progresso."],
  },

  "2.4.9": {
    title: "Finalidade do Link (Apenas o Link)",
    summary:
      "No nível AAA, a finalidade de cada link fica clara só pelo texto do link, sem depender da frase em volta, de um título ou de qualquer outro contexto.",
    plain: [
      "A versão rígida do 2.4.4. O texto do link sozinho precisa dizer aonde ele leva, exceto quando a finalidade seria ambígua para qualquer pessoa.",
    ],
    helps: "Quem usa leitor de tela e navega por uma lista de links.",
    meet: { content: ["Escreva cada link como um destino completo: \"Baixe o relatório anual de 2026\"."] },
    test: ["Leia todos os links fora de contexto: cada um é claro?"],
    fails: ["Links \"Saiba mais\", mesmo com contexto ao lado."],
  },

  "2.4.10": {
    title: "Cabeçalhos da Seção",
    summary:
      "No nível AAA, o conteúdo é organizado com títulos de seção, para páginas longas serem fáceis de percorrer, para quem enxerga e para quem usa leitor de tela.",
    plain: [
      "Texto longo dividido em seções com títulos é mais fácil de entender e de navegar. Vale para seções de conteúdo, não para componentes de interface.",
    ],
    helps: "Pessoas com deficiência cognitiva e quem usa leitor de tela e anda de título em título.",
    meet: { content: ["Divida páginas longas em seções com títulos descritivos."] },
    test: ["Confira se as páginas longas estão divididas em seções com título."],
    fails: ["Uma página de política longa como um bloco único de texto."],
  },

  "2.4.11": {
    title: "Foco não Obscurecido (Mínimo)",
    summary:
      "Quando um elemento recebe foco do teclado, ele não fica totalmente escondido por conteúdo do site, como cabeçalhos fixos, banners de cookies ou widgets de chat.",
    plain: [
      "Novo na WCAG 2.2. Cabeçalhos e rodapés fixos, barras de cookies e botões de chat flutuantes podem ficar por cima do elemento em foco, e a pessoa não vê para onde o foco foi. No AA, pelo menos parte do elemento em foco precisa continuar visível.",
    ],
    helps: "Quem usa teclado e quem usa ampliação de tela.",
    meet: {
      design: ["Confira os elementos fixos e flutuantes contra o conteúdo em foco enquanto a página rola."],
      dev: [
        "Use scroll-padding-top igual à altura do cabeçalho fixo, para o elemento em foco rolar para baixo dele.",
        "Deixe a pessoa fechar banners de cookies e widgets de chat.",
      ],
    },
    test: ["Navegue com Tab com os elementos fixos e banners na tela: o elemento em foco alguma vez fica totalmente coberto?"],
    fails: ["Um rodapé fixo que cobre o link em foco na parte de baixo da tela."],
  },

  "2.4.12": {
    title: "Foco não Obscurecido (Melhorado)",
    summary:
      "No nível AAA, nenhuma parte do elemento em foco fica escondida por conteúdo do site, nem parcialmente, para o elemento em foco ficar visível por inteiro.",
    plain: ["A versão rígida do 2.4.11: o elemento em foco precisa estar totalmente visível, não só em parte."],
    helps: "Quem usa teclado e quem usa ampliação.",
    meet: {
      design: ["Reserve espaço para os elementos fixos, para eles nunca cobrirem conteúdo em foco."],
      dev: ["Combine scroll-padding com layouts que não sobrepõem o conteúdo."],
    },
    test: ["Navegue com Tab: alguma parte de um elemento em foco fica coberta?"],
    fails: ["Um botão de ação flutuante que cobre metade de um item de lista em foco."],
  },

  "2.4.13": {
    title: "Aparência do Foco",
    summary:
      "No nível AAA, o indicador de foco tem pelo menos a área de um contorno de 2 px em volta do elemento, e contraste de 3:1 entre os estados com e sem foco.",
    plain: [
      "Novo na WCAG 2.2. Ele cria um padrão mensurável para indicadores de foco: uma área pelo menos do tamanho de um contorno de 2 pixels CSS em volta do componente, com contraste de pelo menos 3:1 entre os pixels com foco e sem foco.",
    ],
    helps: "Pessoas com baixa visão e quem usa teclado e precisa de um foco bem visível.",
    meet: {
      design: ["Defina o anel de foco como token: 2 px ou mais, afastado do elemento, numa cor com 3:1 em relação ao entorno."],
    },
    test: ["Meça a espessura do indicador de foco e o contraste dele em relação ao estado sem foco."],
    fails: ["Um contorno claro de 1 px, ou um leve tom de fundo como único sinal de foco."],
  },

  "2.5.1": {
    title: "Gestos de Acionamento",
    summary:
      "Tudo o que se faz com gestos de vários dedos ou de trajeto, como pinça ou deslizar, também funciona com um toque ou clique, a menos que o gesto seja essencial.",
    plain: [
      "Pinça, gestos de dois dedos e deslizar seguindo um trajeto são difíceis ou impossíveis para muita gente. Ofereça uma alternativa simples com um ponteiro: botões de zoom, setas para um carrossel.",
    ],
    helps: "Pessoas com deficiência motora, quem usa ponteiro de cabeça ou rastreamento ocular, e pessoas com tremor.",
    meet: {
      design: ["Junte cada gesto com um controle visível: + e - para zoom, setas para slides."],
      dev: ["Garanta que esses controles façam o mesmo que o gesto."],
    },
    test: ["Ache cada recurso que depende de gesto e faça com toques ou cliques simples."],
    fails: ["Um mapa que só dá zoom com pinça."],
  },

  "2.5.2": {
    title: "Cancelamento de Acionamento",
    summary:
      "Ações disparam quando o ponteiro solta, não quando aperta, ou podem ser canceladas ou desfeitas, para um escorregão do dedo não disparar o que você não queria.",
    plain: [
      "Se uma ação dispara no mousedown ou no touchstart, não há chance de voltar atrás. Dispare no evento de soltar, que é o que o click faz, para a pessoa poder arrastar para fora do alvo e cancelar. Se não der, ofereça desfazer.",
    ],
    helps: "Pessoas com deficiência motora e qualquer pessoa que toca no lugar errado.",
    meet: {
      dev: [
        "Use eventos de click, não mousedown nem touchstart, para as ações.",
        "Ofereça desfazer nas ações destrutivas.",
      ],
    },
    test: ["Aperte um controle, arraste o ponteiro para fora e solte: nada deve acontecer."],
    fails: ["Um botão de excluir que dispara no mousedown."],
  },

  "2.5.3": {
    title: "Rótulo em Nome",
    summary:
      "Em controles com texto visível, o nome acessível contém esse mesmo texto, de preferência no início, para quem usa controle por voz poder falar o que está vendo.",
    plain: [
      "Quem usa controle por voz ativa um botão dizendo o rótulo visível. Se o nome acessível for outro, por exemplo um botão que mostra \"Enviar\" mas se chama \"Submeter formulário\" no código, o comando falha.",
    ],
    helps: "Pessoas que usam reconhecimento de voz, e quem usa leitor de tela e também enxerga a tela.",
    meet: {
      content: ["Mantenha o rótulo visível e o nome acessível com as mesmas palavras."],
      dev: ["Se usar aria-label, comece pelo texto visível: \"Enviar mensagem\", não \"Submeter\"."],
    },
    test: ["Compare o rótulo visível de cada controle com o nome acessível na árvore de acessibilidade."],
    fails: ["Um botão \"Comprar\" com aria-label=\"Adicionar produto à cesta\"."],
  },

  "2.5.4": {
    title: "Atuação por Movimento",
    summary:
      "Recursos acionados ao mover ou sacudir o aparelho também funcionam com controles comuns, e a resposta ao movimento pode ser desligada para evitar acidentes.",
    plain: [
      "Sacudir para desfazer ou inclinar para rolar falham para quem tem o aparelho fixo ou não consegue fazer o movimento, e disparam sem querer para quem tem tremor.",
    ],
    helps: "Pessoas com deficiência motora e pessoas com aparelho fixo.",
    meet: {
      design: ["Junte cada recurso de movimento com um controle na tela."],
      dev: ["Inclua uma configuração para desligar os gatilhos de movimento."],
    },
    test: ["Ache os recursos acionados por movimento e use sem mexer o aparelho, depois desligue o movimento."],
    fails: ["Sacudir para reportar um bug sem botão alternativo."],
  },

  "2.5.5": {
    title: "Tamanho do Alvo (Melhorado)",
    summary:
      "No nível AAA, os alvos de ponteiro têm pelo menos 44 por 44 pixels CSS, com exceções para links no meio do texto, alvos equivalentes e controles do navegador.",
    plain: [
      "Alvos grandes são mais fáceis de acertar para todo mundo, e essenciais para quem tem tremor ou pouca destreza. 44 por 44 px é o que as diretrizes das plataformas costumam pedir para toque.",
    ],
    helps: "Pessoas com deficiência motora, pessoas com baixa visão e qualquer um numa tela de toque.",
    meet: {
      design: ["Defina 44 px como área mínima de toque na biblioteca de componentes, mesmo quando o ícone visível é menor."],
    },
    test: ["Meça a área de toque de botões, ícones e controles no DevTools."],
    fails: ["Botões de ícone de 16 px numa barra de ferramentas."],
  },

  "2.5.6": {
    title: "Mecanismos de Entrada Simultâneos",
    summary:
      "No nível AAA, o site não prende a pessoa a um único jeito de interagir. Dá para alternar entre toque, mouse, teclado e caneta a qualquer momento.",
    plain: [
      "Detectar uma tela de toque e então ignorar teclado ou mouse quebra a experiência de quem usa teclado com tablet, ou um acionador com o celular.",
    ],
    helps: "Pessoas que combinam dispositivos de entrada, inclusive os assistivos.",
    meet: { dev: ["Aceite todos os métodos de entrada ao mesmo tempo, em vez de detectar um só."] },
    test: ["Num aparelho de toque, conecte teclado e mouse e use tudo junto."],
    fails: ["Um layout de tablet que ignora o teclado."],
  },

  "2.5.7": {
    title: "Movimentos de Arrastar",
    summary:
      "Tudo o que se faz arrastando, como reordenar uma lista ou mover um slider, também pode ser feito com um ponteiro sem arrastar, com um toque ou clique.",
    plain: [
      "Novo na WCAG 2.2. Arrastar é segurar enquanto move, o que é difícil para quem tem tremor ou usa ponteiro de cabeça. Ofereça uma alternativa de clique ou toque: botões de subir e descer para reordenar, clicar num ponto do slider.",
    ],
    helps: "Pessoas com deficiência motora e quem usa ponteiros assistivos.",
    meet: {
      design: ["Junte cada interação de arrastar com botões ou um menu que faz a mesma coisa."],
      dev: ["Faça o slider responder a clique na trilha, e as listas a controles de subir e descer."],
    },
    test: ["Para cada elemento arrastável, faça a tarefa só com toques ou cliques."],
    fails: ["Um kanban em que os cards só mudam de coluna arrastando."],
  },

  "2.5.8": {
    title: "Tamanho do Alvo (Mínimo)",
    summary:
      "Alvos de ponteiro têm pelo menos 24 por 24 pixels CSS, ou espaço suficiente em volta, para ninguém acertar o controle errado. Links dentro do texto são exceção.",
    plain: [
      "Novo na WCAG 2.2. Um alvo menor que 24 por 24 px ainda passa se um círculo de 24 px centrado nele não encosta em outro alvo nem no círculo dele. Outras exceções: um controle equivalente em outro lugar da página, links dentro de frases, controles padrão do navegador e tamanhos essenciais.",
    ],
    helps: "Pessoas com deficiência motora e tremor, pessoas com baixa visão, e qualquer um numa tela de toque pequena.",
    meet: {
      design: ["Faça de 24 px a área mínima de toque na biblioteca, e espace botões pequenos de ícone para os círculos de 24 px não se sobreporem."],
      dev: ["Use padding ou um pseudo-elemento para aumentar a área de toque de ícones pequenos."],
    },
    test: [
      "Meça os alvos pequenos no DevTools e confira tamanho ou espaçamento. O axe tem a regra target-size, desligada por padrão, e o Design Audit não roda essa regra.",
      "Use a prévia de tamanho de alvo da página deste critério.",
    ],
    fails: ["Botões de fechar de 16 px colados em outros controles."],
  },
}
