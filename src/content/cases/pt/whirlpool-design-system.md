---
title: "Sete marcas, um sistema"
summary: "As bibliotecas de design da Whirlpool estavam vivas e em uso diário, então a base precisava ser instalada por baixo delas sem pedir para ninguém parar. É assim que uma arquitetura global de tokens entrou no ar no segundo mês, na web e no mobile, e transformou uma marca numa configuração, e não num fork."
tags: ["Design Systems", "Design Tokens", "Governança", "Multimarca", "Multiplataforma", "Enterprise"]
role: "Senior Product Designer, Design System"
timeframe: "mai. 2025 a set. 2025"
outcome: "1.139 tokens em 7 marcas na web e 4 no mobile, no ar desde o segundo mês"
seoTitle: "Design system multimarca da Whirlpool"
seoDescription: "Como uma arquitetura global de tokens entrou no ar sob as bibliotecas em uso da Whirlpool no segundo mês: 1.139 tokens em 7 marcas na web e 4 no mobile."
---

## Em resumo

A Whirlpool vende eletrodomésticos sob um portfólio de marcas, e cada uma dessas marcas tinha as próprias interfaces na web e no mobile. Algumas já tinham bibliotecas no Figma que os times usavam ativamente. O problema não era faltar uma biblioteca. Era que nada por baixo delas era compartilhado.

Entrei pela Môre em maio de 2025, numa fila de trabalho com componentes e com a tarefa de definir como o design system deveria ser arquitetado. O objetivo não era substituir o que já estava em uso. Era construir uma base global por baixo: uma camada de tokens à qual as bibliotecas existentes pudessem se ligar e que pudessem adotar aos poucos, sem nenhum time precisar parar e reconstruir.

Criei essa base, o Global Design System, do zero. Ela resolve duas dimensões de variação ao mesmo tempo, marca e plataforma, com uma arquitetura em três camadas: 213 primitivos, 61 globais que não dependem de marca e uma camada de tema com 379 tokens. Essa camada de tema é a parte que mais me importa. Cada uma das 7 marcas tem os mesmos 379 tokens, com os mesmos nomes. Trocar de marca muda os valores e nunca a estrutura, então uma marca é uma configuração do sistema, e não um fork dele.

A mesma lógica chegou aos componentes. O botão da biblioteca web é um único conjunto de componentes com 99 variantes, em vez de um botão por marca.

Em paralelo, assumi o Polaris, o design system por trás do app mobile. Esse já existia, então o trabalho foi outro: corrigi problemas na arquitetura de tokens, refinei a estrutura, mantive os componentes e construí novos.

A base entrou no ar no meu segundo mês e ficou em uso desde então, ligada à biblioteca web e evoluindo conforme os times construíam em cima dela.

## A restrição que definiu tudo

Uma empresa global de eletrodomésticos não tem uma interface. Tem uma por marca e por plataforma, e todas estão sendo lançadas enquanto você trabalha.

Na web, as marcas para as quais eu construía eram Whirlpool, Whirlpool B2B, KitchenAid, Maytag, JennAir, Amana e Aether. Sete. No mobile, o app cobria Whirlpool, KitchenAid, Maytag e JennAir. E o app mobile também não é uma loja. Ele conversa com eletrodomésticos conectados, então tem componentes de que uma interface de compra nunca precisa: status de ciclo, acompanhamento, seleção de aparelho, botões de modo, seletores em roda.

São duas dimensões de variação ao mesmo tempo. Um componente precisa estar certo para a marca e certo para a plataforma, e essas duas perguntas têm respostas diferentes.

O jeito comum de resolver isso é o jeito errado. Você copia a biblioteca, muda o tema para cada marca, e agora mantém sete de tudo. Cada correção precisa ser aplicada sete vezes e, em um trimestre, as sete já se afastaram umas das outras. Isso não é um design system. São sete design systems com uma história de origem em comum.

A segunda restrição era mais difícil, e foi ela que decidiu a abordagem. As bibliotecas no Figma já existiam e os times as usavam todos os dias. Eu não estava entrando num arquivo em branco. Qualquer coisa que eu construísse precisava poder ser adotada sem pedir para um único time parar e reconstruir, porque nenhuma empresa global vai pausar o roadmap para uma base ser instalada por baixo dele.

Então a base precisava chegar como uma camada, não como uma substituição. Tokens primeiro, linkáveis, para que uma biblioteca existente pudesse apontar para eles e herdar o sistema sem ser reescrita. A adoção vira incremental, e não uma migração.

Éramos três pessoas nisso. Eu fazia a construção, a arquitetura, a documentação e as regras do sistema. Um especialista em design ops cuidava da operação e, no começo, revisava as minhas decisões para entender como eu trabalhava. Depois de ver as entregas, ele me disse que me daria autonomia nas decisões técnicas porque confiava no trabalho, e a partir daí essas decisões passaram a ser minhas, e ele era mantido alinhado. Uma liderança de produto que tinha acabado de chegar acompanhou de perto o tempo todo, pensando junto como a coisa toda deveria ser construída. Esse formato importou, porque uma arquitetura que ninguém mais entende não é uma arquitetura. É uma preferência.

## O que encontrei

Cheguei no meio de demanda técnica. Havia construção de componentes esperando por mim desde o início, então nas primeiras semanas eu estava trabalhando em componentes, e não produzindo um diagnóstico.

A análise aconteceu junto. Percorri os arquivos e estudei o que já existia, camada por camada, enquanto entregava. Também comecei a participar das reuniões em que o sistema global estava sendo definido. Essa foi a sequência certa para esse trabalho: ninguém precisava ser convencido de que valia a pena construir uma base, então não havia argumento a montar com entrevistas, auditorias ou inventário. O que eu precisava era de contexto suficiente para definir a arquitetura corretamente, e uma análise rápida das estruturas existentes me deu isso.

O Polaris, o sistema mobile, foi o mais revelador dos dois. Ele já tinha uma estrutura de tokens de verdade: primitivos, uma camada de tema, estilos publicados, quatro marcas. Alguém tinha feito um trabalho sério ali. Mas as proporções estavam de cabeça para baixo. Dos 321 tokens de cada tema de marca, 252 eram tokens de componente e só 69 eram semânticos.

Essa proporção é o diagnóstico inteiro. Os tokens semânticos são o vocabulário com que um sistema pensa: superfície, borda, texto, os significados que um designer procura. Os tokens de componente são as decisões específicas que ficam em cima deles. Quando os de componente superam os semânticos em bem mais de três para um, significa que o sistema cresceu respondendo a um componente de cada vez. Cada componente novo trouxe os próprios tokens, em vez de encontrar o que precisava já definido. Funciona, e continua funcionando, até o dia em que você precisa que dois sistemas concordem em alguma coisa. Aí não existe um vocabulário compartilhado em que concordar.

Nada disso foi descuido. É assim que um sistema fica quando é mantido sob pressão de entrega sem ninguém ter tempo de ser dono da base. Cada um daqueles 252 tokens de componente resolveu um problema real no dia em que foi criado.

O lado web era a situação oposta. Havia bibliotecas mantidas e em uso, mas nenhuma base compartilhada por baixo delas. Nada para corrigir, e nada sobre o que construir também.

Então as duas metades precisavam de trabalhos diferentes, e fiz os dois ao mesmo tempo. O Polaris precisava ser corrigido por dentro, sem quebrar um app em produção. A web precisava de uma base que ainda não existia. Juntar as duas era uma expectativa para depois, e não um plano com data, mas ainda precisava ser possível, então a nova base tinha que ser construída como algo para onde o Polaris pudesse migrar um dia.

## A arquitetura

A base precisava responder bem a uma pergunta: onde fica uma decisão para que ela só precise ser tomada uma vez?

Construí em três camadas. Os primitivos guardam os valores crus e são organizados por marca, porque a paleta de uma marca é a única coisa que realmente não dá para compartilhar: 213 deles nas sete marcas. Os globais guardam aquilo em que todas as marcas concordam, independentemente da identidade, o que acabou sendo 61 tokens de borda, escala e cor estrutural. Depois vem a camada de tema, com 379 tokens, divididos em 337 semânticos, 40 tokens de componente e 2 compostos.

Essa divisão é intencional, e é a correção do que eu tinha encontrado no Polaris. Aqui os semânticos superam os tokens de componente em mais de oito para um, onde o sistema mobile tinha o contrário. Um designer trabalhando nesse sistema procura um significado, não o valor particular de um componente. Quando chega um componente novo, quase tudo de que ele precisa já existe.

A parte que mais importa não é nenhum desses números. É que as sete marcas têm os mesmos 379 tokens, com os mesmos nomes. Não parecidos. Os mesmos.

É isso que faz de uma marca uma configuração, e não um fork. Troque a marca e cada superfície, cada borda, cada cor de texto assume o valor daquela marca para o mesmo token. Não existe um ramo da biblioteca onde mora a KitchenAid. Adicionar uma marca significa preencher 379 valores, e os componentes já sabem o que fazer com eles, e é por isso que a Whirlpool B2B e a Aether puderam existir ao lado das marcas de consumo sem ninguém construir uma segunda biblioteca.

Quando todas as marcas precisam preencher os mesmos 379 tokens, um valor de que só uma marca precisa não tem para onde ir. A estrutura pega isso sozinha, sem ninguém precisar fiscalizar. Essa é a parte que a documentação não consegue fazer.

O mesmo princípio chegou aos componentes. Em vez de um botão por marca, o botão da biblioteca web é um único conjunto de componentes com 99 variantes, a matriz de tamanho, estado e hierarquia resolvida uma vez e tematizada pelos tokens da marca que estiver ligada. 55 componentes e 33 conjuntos de componentes, 240 variantes no total. Product Card e Product Container foram os mais trabalhosos, com 52 e 24 variantes, porque cada um é montado com componentes menores: o Product Container tem o próprio header, a galeria de imagens e as informações do produto, e cada um deles é um componente por si só.

No lado do Polaris, o trabalho foi corretivo, e não de arquitetura. Eu não podia reestruturar um sistema rodando num app publicado, então melhorei por dentro: corrigindo problemas na estrutura de tokens, refinando o que existia, mantendo componentes e construindo novos conforme o app precisava, sem perder de vista o caminho de migração para a base global.

## Chegando a uma só arquitetura

O grupo que tomava essas decisões era pequeno: eu, o especialista em design ops e a liderança de produto que tinha acabado de chegar.

Esse tamanho foi uma vantagem. Uma base é uma aposta em como um produto vai ser construído por anos, e nós três conseguíamos de fato pensar nela juntos, em vez de trocar documentos. Eu trazia a arquitetura e o raciocínio por trás dela, a liderança de produto trazia para onde o produto estava indo, e o especialista trazia o que sobreviveria na operação do dia a dia. Chegamos a uma posição comum ao longo de uma série de conversas, e não numa única reunião de aprovação.

Esse era o jeito certo de chegar lá. Uma arquitetura só se sustenta se as pessoas responsáveis pelo produto acreditam nela, e a crença vem de ter ajudado a dar forma a algo, não de ver uma proposta pronta.

A divisão do trabalho mudou conforme esse alinhamento se assentou. No começo, o especialista revisava as minhas decisões de arquitetura para entender como eu trabalhava. Quando as entregas estavam diante dele, ele me disse que confiava no trabalho e deixaria essas decisões comigo. Receber isso é diferente de tomar, e mudou aquilo pelo que eu respondia.

## Onde estava quando saí

A base entrou no ar no meu segundo mês. É a parte que eu apontaria primeiro, porque um design system que entra no ar cedo é corrigido pelo uso real, e um que fica num arquivo até estar completo não é corrigido por ninguém. Nos três meses seguintes ele foi usado, alimentado e evoluiu enquanto eu trabalhava nele, e isso continuou depois que saí.

O Global Design System existia onde antes não havia nada: 653 definições de token em três camadas, dando às sete marcas os mesmos 379 tokens. Estava ligado à biblioteca web e em uso. A própria biblioteca web tinha 55 componentes e 33 conjuntos de componentes, 240 variantes, com um botão que responde a todas as marcas a partir de um só lugar. O Polaris tinha uma estrutura de tokens que já não trabalhava contra o sistema que deveria sustentar, além dos componentes que mantive e dos novos de que o app precisava.

Os times lá eram grandes, e não tenho uma contagem confiável de quantos designers e desenvolvedores acabaram construindo em cima da base. Prefiro dizer isso a publicar um número que não consigo sustentar.

O que não foi feito é fácil de dizer. Os dois sistemas nunca convergiram. O Polaris ficou com os próprios tokens, estruturalmente mais perto da base global do que quando cheguei, mas ainda separado, e unificar os dois ficou para quem viesse depois. A estrutura de Atomic Design da biblioteca web estava definida e ainda sendo preenchida, com páginas prontas esperando os componentes que ainda não tinham sido construídos.

Também sou honesto sobre os limites do que cinco meses mostram. Saí antes de o sistema ter que sobreviver às coisas que realmente testam um design system: um rebranding, uma migração de plataforma, um time que o herda sem a pessoa que o desenhou. Sei que a arquitetura era a certa para o problema que estava na nossa frente. Ainda não sei como ela envelheceu, e não vou fingir que o trabalho foi longo o bastante para descobrir.

Do que tenho certeza é algo mais estreito. Dar às sete marcas os mesmos 379 tokens foi a decisão que importou. A maioria das outras escolhas naquela base poderia ter sido diferente sem grande consequência, mas foi essa que transformou um portfólio de marcas num único sistema.
