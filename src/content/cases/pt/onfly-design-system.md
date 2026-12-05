---
title: "Um design system que se mantém em sincronia sozinho"
summary: "O design system da Onfly não estava faltando quando cheguei. Estava órfão. É assim que um framework sem dono e uma biblioteca do Figma em que ninguém confiava viraram um só sistema, adotado por 5 designers e cerca de 40 desenvolvedores."
tags: ["Design Systems", "Design Tokens", "Design Ops", "Acessibilidade", "IA", "B2B"]
role: "Senior Product Designer, Design System"
timeframe: "set. 2025 a jul. 2026"
outcome: "611 tokens e 143 componentes, adotados por 5 designers e cerca de 40 desenvolvedores"
seoTitle: "Design system da Onfly, viagens corporativas B2B"
seoDescription: "Como o framework órfão e a biblioteca do Figma da Onfly viraram um só design system: 611 tokens e 143 componentes, adotados por 5 designers e 40 devs."
---

## Em resumo

A Onfly é uma plataforma brasileira B2B de gestão de viagens corporativas. Quando entrei como Senior Product Designer em setembro de 2025, o design system não estava faltando. Estava órfão.

Já existia um framework de UI em Vue e Quasar, com componentes customizados para o produto, e também uma biblioteca no Figma. Os dois nunca tinham sido conectados. O time que construiu o framework tinha sido desfeito, então alguns desenvolvedores o mantinham vivo nas horas vagas enquanto ele se afastava do design a cada sprint.

Não comecei desenhando componentes. Comecei entrevistando stakeholders e construindo um dashboard para tornar a dor deles visível, e depois auditei o produto tela por tela. A auditoria era tão trabalhosa que comecei a construir minha própria ferramenta para acelerar, que mais tarde virou o Design Audit, publicado na Chrome Web Store.

Sobre essa base construí uma arquitetura de 611 tokens nos níveis primitivo, semântico e de componente, e depois a peça que nunca tinha existido. Os tokens vivem como Figma Variables, são exportados como JSON e passam por agentes de IA que construí para virar o SCSS que o framework Quasar consome. Design e código finalmente leem da mesma fonte.

O sistema cobre 143 componentes e é usado por 5 designers e cerca de 40 desenvolvedores. Construí sem um time dedicado de design system, negociando a adoção dentro dos roadmaps das squads de produto.

## Começando pelas pessoas, não pelas telas

Antes de tocar num componente, eu precisava saber se o problema que fui contratado para resolver era o problema que a empresa realmente tinha. Então passei as primeiras semanas entrevistando as pessoas que teriam que conviver com o resultado.

Conversei com 24 pessoas de tecnologia, design, produto, marketing e liderança executiva, incluindo CEO, CTO e diretoria de produto. Em média, elas tinham quase dois anos de empresa. Essa amplitude foi intencional. Um design system fracassa quando é construído só para designers, e as pessoas que iam financiar, priorizar e manter o sistema estavam todas em salas diferentes.

As conversas geraram 482 insights, mais do que eu conseguia guardar na cabeça ou num documento. Então construí um pipeline. As transcrições das reuniões passaram por uma categorização assistida por IA e foram para um banco de dados estruturado em que cada insight tinha um tipo, uma categoria e tags. Um script em Ruby transformou isso em JSON, e construí um dashboard em cima para o padrão poder ser filtrado por time, por tipo e por tema.

O retrato que voltou era específico. 36% de tudo o que ouvi era dor, e 54% dessas dores estavam numa categoria só: o design system. Uma tag apareceu 101 vezes, mais que o dobro de qualquer outra, e era padronização. Depois vinham comunicação, documentação, componentes, retrabalho e velocidade.

Isso importava mais do que o volume. Cinco áreas que não combinaram as respostas entre si descreviam o mesmo problema com as mesmas palavras. O time não estava pedindo uma biblioteca de componentes porque bibliotecas de componentes são boa prática. Estava descrevendo retrabalho que dava para medir e decisões que demoravam demais.

O dashboard terminava com a parte que mais me importava: cada recomendação ligada de volta à evidência que a sustentava, e um mapa de quais stakeholders levantavam quais preocupações. Isso me deu algo mais útil que um mandato. Me deu um relato quantificado do problema que eu podia levar para qualquer sala da empresa e apontar.

## O que a auditoria encontrou

As entrevistas me disseram o que o time sentia. O passo seguinte era medir o que de fato existia.

Auditei os fundamentos do produto em comparação com quatro concorrentes: Travelperk, Navan, TripBiz e Expensify. Essa comparação importava mais do que uma contagem interna. É fácil ignorar um designer dizendo que o produto é inconsistente. É mais difícil ignorar um número ao lado do mesmo número de uma empresa que resolve o mesmo problema.

A tipografia voltou com 102 variações distintas. A Travelperk usava 17. A Onfly carregava duas famílias tipográficas, Poppins e Rubik, sem nenhuma hierarquia decidindo quando usar cada uma, enquanto os concorrentes mais bem estruturados usavam uma família numa escala modular.

A cor contava a mesma história: 60 cores sem organização, entre elas 16 cinzas onde a Travelperk usava 7, e 13 azuis sem propósito definido. Vários eram quase idênticos entre si, diferentes o bastante para serem valores separados e não diferentes o bastante para alguém entender por quê.

O espaçamento foi o sinal mais claro. 101 valores únicos contra 44 da Travelperk, espalhados por margens, paddings e gaps sem nenhum padrão entre eles. Alguns eram valores que ninguém digitaria de propósito, como 4,8px ou 14,69px, que muito provavelmente vieram de conversão de unidade ou de layout calculado, e não da mão de alguém. Essa distinção importava menos que a dispersão em si. Seja lá o que os produziu, não havia nenhuma escala por baixo em que qualquer coisa pudesse se apoiar.

Também inventariei os componentes das telas principais da web e do app, e encontrei 40 tipos de componente na web e 14 no app. Tipos, não instâncias: um botão contava uma vez, não importa quantas versões dele existissem. Lado a lado, essas versões não concordavam sobre a cor, sobre o raio da borda, sobre a altura, nem sobre os labels serem em caixa alta.

Depois rodei uma auditoria automática de acessibilidade. A home voltou com 26% de conformidade com a WCAG 2.1 nos níveis A e AA: 49 violações contra 17 critérios atendidos.

Um número desses é fácil de aceitar com a cabeça e difícil de transformar em ação, então não parei ali. Desmontei as violações uma a uma, liguei cada uma ao critério que ela quebrava e escrevi a correção ao lado. Três delas mostram a variedade do que estava falhando.

Nada disso era culpa de ninguém. É o que se acumula quando um produto é lançado por anos sem um sistema por baixo, e cada uma daquelas 102 variações tipográficas já foi uma decisão local razoável.

Auditar nesse nível normalmente é onde o tempo de um designer some. Coletar cada cor de um produto significa abrir tela atrás de tela, coletar os valores à mão e colar num arquivo do Figma até ter algo parecido com um inventário. Leva dias, e fica desatualizado no momento em que você termina.

Eu não tinha dias, então construí uma ferramenta que fazia isso em minutos: cores, tipografia, ícones, espaçamento, grids e acessibilidade, coletados automaticamente de qualquer interface. Começou como um jeito de sobreviver à auditoria da Onfly. Hoje é o Design Audit, publicado na Chrome Web Store.

Uma ressalva que deixei no relatório e deixo aqui: auditei as telas principais, não todas as telas. Os números reais eram maiores do que os que medi.

## Reconstruindo a base

A auditoria me deu um problema que eu conseguia enunciar com precisão: o produto tinha valores, mas nenhum sistema decidindo esses valores. Então a base precisava vir antes de qualquer componente.

Construí em três camadas. Os primitivos guardam os valores crus, uma escala base para dimensões e seis famílias de cor com passos ordenados: brand, gray, neutral, success, warning e danger. Os tokens semânticos ficam acima deles e carregam significado em vez de valor, apontando de volta para os primitivos. Os tokens de componente ficam no topo, para os casos em que uma parte específica precisa de uma decisão própria.

A diferença aparece numa única linha. `spacing.stack.md` não guarda 16px. Ele aponta para `scale.16`. Mude a escala e todo layout empilhado do produto acompanha, porque nada mais abaixo é dono de um número.

Foi isso que substituiu os 101 valores de espaçamento. O sistema expõe sete passos semânticos, de none a xl, em três eixos de direção: stack para o ritmo vertical, inline para o horizontal, inset para o padding. Um designer não escolhe mais um número. Escolhe uma intenção, e a intenção resolve para um valor que o sistema controla.

A cor foi pelo mesmo caminho. As 60 cores desorganizadas viraram seis famílias primitivas e, acima delas, 118 tokens semânticos agrupados pelo que fazem: 46 de fundo, 36 de conteúdo, 34 de borda. `color.background.disabled-subtle` diz para que serve e resolve para `gray.100`. A paleta antiga tinha um hex que alguém tinha escolhido um dia e que todo mundo depois tinha copiado.

Duas decisões da base merecem ser nomeadas. Desktop e mobile são modos da mesma coleção, e não conjuntos de tokens separados, então o comportamento responsivo vive na camada de tokens em vez de em componentes duplicados. E o `focus-ring` existe como token próprio, porque depois de auditar um produto com 26% de conformidade com a WCAG, eu não ia deixar os estados de foco para quem construísse o próximo componente.

A escala é construída em grande parte sobre múltiplos de quatro, com exceções. Há valores como 38 e 108 nela porque partes específicas do produto precisavam deles. Eu poderia ter forçado esses casos para o passo mais próximo e ter um sistema mais limpo que as pessoas contornariam. Uma base que ninguém adota não é uma base.

No total foram 611 tokens e, em cima deles, uma biblioteca no Figma reconstruída do zero: 143 componentes com camadas nomeadas, auto layout e estrutura baseada em slots. A biblioteca antiga não foi reestruturada. A construção dela não conseguia sustentar uma arquitetura de tokens, e reconstruir custava menos que consertar.

## Fechando o ciclo entre Figma e código

Uma arquitetura de tokens no Figma é um documento. Ela vira um sistema quando o código está lendo dela.

Essa era a lacuna para a qual eu tinha sido contratado. O framework e a biblioteca nunca tinham sido conectados, então cada mudança num deles era uma promessa manual de atualizar o outro, e promessas assim duram mais ou menos uma sprint.

Os tokens vivem como Figma Variables, o que significa que são exportados como JSON estruturado, e não como um print de uma decisão. De lá eles passam por uma etapa de conversão que os transforma no SCSS que os componentes Quasar consomem. Um designer muda um token semântico no Figma, e o valor chega aos componentes sem ninguém redigitar nada.

O que isso elimina não é digitação. É desvio. Antes, uma cor mudava no Figma e continuava mudada só no Figma, enquanto o produto seguia publicando o valor antigo até alguém perceber, registrar, e um desenvolvedor encontrar tempo. A distância entre os dois nunca foi uma decisão de ninguém. Era só o custo de serem arquivos separados.

Esta é a parte do projeto de que mais me orgulho, e também a que mais dependeu da minha formação. Construí a conversão como uma skill com um script e levei para um desenvolvedor, que a melhorou e organizou direito dentro do código do framework antes de ela ir para lá. Eu não conseguiria fazer o merge sozinho, e não precisava. O que importou foi a conversa começar de algo que já rodava, e não de um pedido para outra pessoa construir. Esse tipo de tarefa normalmente fica num backlog até um desenvolvedor ter tempo, e raramente chega ao topo.

## O agente de design

A Onfly rodava os seus agentes no Paperclip, uma plataforma em que agentes autônomos de diferentes times ocupam posições, pegam trabalho e conversam entre si. Produto tinha um. Engenharia tinha um. Design não tinha, e fui eu que construí.

A versão óbvia de um agente de design gera uma tela a partir de um prompt. Essa versão também é a que recria o problema que eu tinha acabado de passar meses corrigindo, porque um modelo a quem se pede um formulário vai produzir de bom grado um input Quasar cru e uma cor hex que ele inventou. Velocidade que traz a inconsistência de volta não é velocidade.

Então o agente que construí roda um pipeline. Uma história de usuário chega do agente de produto e passa por cinco etapas: esclarecimento, discovery, UX writing, PRD e, só então, front-end. Cada etapa é uma skill separada que escreve o resultado numa pasta de execução com o nome da issue do Jira, e cada uma se recusa a começar até o portão da etapa anterior dizer que ela está completa. A pasta é versionada, então qualquer execução pode ser pausada, retomada, auditada ou destrinchada por uma pessoa depois.

Três pontos desse fluxo saem da máquina de propósito. O agente pergunta ao agente de produto quando falta algo de que ele precisa na história. Escala para um designer humano quando não consegue decidir. E pede aprovação do preview antes de qualquer coisa ser tratada como entregue. Decidir onde um sistema autônomo deve parar e perguntar foi mais trabalho de design do que os prompts.

A parte que mais importava era se ele realmente respeitava o sistema. Então medi: três telas reais do produto, um formulário de nova despesa, uma lista de aprovações e um dashboard de gestor, cada uma gerada três vezes com a skill do design system e três vezes sem ela, avaliadas contra critérios como usa o componente de input do framework, usa as props semânticas de cor e não tem nenhum hex fixo no código.

Sem a skill, 44% dos critérios passaram. Com a primeira versão, 78%. Usei as falhas para revisá-la, e a segunda versão chegou a 98%.

## Adoção sem um time dedicado

O design system não tinha um time. Tinha a mim, e uma empresa que tinha decidido que o trabalho seria descentralizado, absorvido pelas squads de produto e não de posse de um grupo.

Essa restrição definiu a estratégia. Um sistema sem time não pode pedir para ninguém parar e migrar. Ele precisa crescer dentro de um trabalho que já ia acontecer.

Então o acordo foi este: sempre que um designer entregasse uma tela usando os novos componentes e tokens, o time de produto encaixaria uma etapa antes do desenvolvimento, atualizando esses componentes no framework. Não o fluxo inteiro. Não todos os componentes. Meu único pedido era que cada entrega atualizasse pelo menos um componente que ainda não tivesse sido mexido.

Essa última parte é o mecanismo inteiro. Um componente por entrega é pequeno o bastante para nenhuma squad precisar defender no planejamento, e o efeito se acumula. Cada tela lançada deixava o framework um pouco mais completo do que encontrou, e os componentes atualizados primeiro eram os mais usados, então o benefício chegou antes de o trabalho terminar.

O velho e o novo conviveram de propósito. Um botão atualizado foi publicado como `onf-ds-button` ao lado do original em vez de substituí-lo, então nada quebrou e nenhum time foi forçado a migrar no cronograma de outra pessoa. A biblioteca antiga do Figma foi aposentada do mesmo jeito. Ninguém migrou arquivo nenhum. Os designers simplesmente usaram a biblioteca nova nos trabalhos novos, e a antiga deixou de ser onde as coisas aconteciam.

Produto resistiu no começo, e com razão. Estava trabalhando sob pressão de entrega e sendo chamado a absorver um trabalho que não era dele. Essa conversa é que produziu a regra de um componente: eu não precisava que o fluxo fosse migrado, precisava que ele andasse. Pedir menos foi o que tornou possível pedir alguma coisa.

Ser a única porta de entrada para os pedidos ao design system criou um problema próprio, então construí um formulário para o time de design enviar esses pedidos. Ele mandava os pedidos direto para o meu Trello como cards. Com um time dedicado, isso seria o trabalho de uma pessoa. Sem um, precisava ser automatizado, ou eu passaria o tempo copiando pedidos à mão em vez de construir o sistema.

O resultado foi que a adoção não dependeu de uma autoridade que eu não tinha. Ela rodou em 5 designers e cerca de 40 desenvolvedores tomando decisões pequenas e, uma a uma, razoáveis, dentro dos próprios roadmaps.

## Resultados e o que eu faria diferente

O sistema terminou adotado por 5 designers e cerca de 40 desenvolvedores: 611 tokens, 143 componentes, uma biblioteca no Figma conectada ao framework que ela descreve e um agente que gera telas que o sistema reconhece como suas.

A parte que não acertei foi o começo.

Depois das entrevistas, propus a abordagem que este case descreve: trabalhar a partir do framework existente, fazer ele crescer aos poucos, manter o produto andando. Essa não foi a direção escolhida. A liderança de design queria começar por novos conceitos visuais e telas redesenhadas, e por um tempo foi isso que fizemos.

Eu discordei, e não consegui fazer o argumento pegar. Eu tinha as entrevistas, a auditoria e o benchmark, e nada disso foi suficiente. Essa é a coisa que realmente aprendi aqui, e levou mais tempo do que deveria: evidência não decide nada sozinha. Estar certo cedo vale muito pouco se você não consegue mover as pessoas que escolhem a direção, e parei de tratar isso como trabalho de outra pessoa.

O que fiz foi construir para o caso de estar errado. Enquanto os novos conceitos eram explorados, e novas cores e uma cor de marca diferente eram pedidas, estruturei os tokens de forma que desfazer qualquer parte disso fosse barato. Tokens semânticos apontando para primitivos significavam que uma cor de marca era uma referência a trocar, e não uma busca por telas e código.

O conceito acabou sendo abandonado, e a direção voltou para a abordagem incremental. Por causa de como os tokens foram construídos, restaurar as cores anteriores levou muito pouco tempo. Custou ao projeto de dois a três meses, o que é real, e é o argumento mais claro que tenho para a base vir primeiro: foi a base que tornou um desvio caro algo que dava para atravessar.

Duas coisas me surpreenderam. A primeira é que a leitura estratégica que formei na terceira semana, ouvindo 24 pessoas, acabou sendo a certa. Confio mais nesse instinto agora. A segunda é que a parte mais difícil de construir um design system nunca foram os tokens ou os componentes. Foi a negociação: convencer squads sob pressão de entrega, trabalhar sem um time dedicado e fazer um sistema ser adotado por pessoas que não respondiam a mim. Fiquei bem melhor nisso aqui, porque a situação não deixou outra opção.

A outra lição é sobre as ferramentas. Ao longo desses meses construí uma extensão de auditoria, um dashboard de entrevistas, um formulário de pedidos e um pipeline de agente. Três das ferramentas que publico hoje saíram desse mesmo período: o Design Audit, construído para atravessar a própria auditoria; o Spec Forge, para manter o contexto dos tokens intacto quando o trabalho de design vai para o código; e o Atomic Colors, que saiu do desvio. Construir as novas paletas significou desenvolver técnicas para gerar escalas de cor e, quando o conceito foi abandonado e as cores voltaram para a paleta da marca, as técnicas ainda valiam alguma coisa. Construí todas porque precisava delas, e não teria conseguido construir nenhuma sem IA. Ela não fez o trabalho sozinha. Cada uma precisou de alguém que sabia como o resultado deveria ser e conseguia perceber quando estava errado. Essa combinação é o que quero continuar fazendo.
