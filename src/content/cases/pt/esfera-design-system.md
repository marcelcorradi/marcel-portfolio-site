---
title: "O design system que eu precisei vender primeiro"
summary: "A Esfera tinha bibliotecas de componentes, mas nenhum design system, e ninguém tinha pedido um. Então ele foi conquistado em etapas: meses de estudos para defender a ideia internamente, depois jornadas piloto redesenhadas e aprovadas, e então tokens e componentes extraídos do que foi entregue."
tags: ["Design Systems", "Design Tokens", "E-commerce", "Fidelidade"]
role: "Product Designer, Design System"
timeframe: "jun. 2024 a mai. 2025"
outcome: "224 tokens, 59 componentes e 443 variantes, entregues no Figma e no código"
seoTitle: "Design system da Esfera, fidelidade do Santander"
seoDescription: "Um design system que ninguém tinha pedido, para o programa de fidelidade do Santander: conquistado com jornadas piloto, e depois 224 tokens e 59 componentes."
---

## Em resumo

A Esfera é o programa de fidelidade do Santander: os clientes acumulam pontos e gastam num marketplace. Trabalhei lá pela primeira vez em 2021, pela Rethink, e comecei a montar bibliotecas de componentes. Não havia design system. Construir um ali virou algo que eu quis fazer pelos três anos seguintes.

Voltei em junho de 2024, e ninguém estava esperando por esse sistema. Então os primeiros meses não foram de construção. Eu continuava atendendo às demandas de product design das squads de produto e, em paralelo, trabalhava com quem me liderava e com outro designer nos estudos que nos permitiriam defender um design system internamente. Eu era o único dos três alocado de fora, o que significava que o argumento tinha que convencer as pessoas que já trabalhavam lá.

Funcionou. Em outubro, um time foi montado em volta dele: outro product designer sênior, uma pessoa especialista em design ops e um desenvolvedor alocado com a gente. Essa última parte mudou o que conseguíamos entregar. Não estávamos entregando um arquivo do Figma para a engenharia e torcendo. Construímos os componentes também no código.

Não construímos o sistema no abstrato para esperar a adoção. Escolhemos jornadas piloto, onboarding e checkout, redesenhamos direito e levamos o redesign aos stakeholders para aprovação. Só depois transformamos o que tinha sido aprovado em tokens e componentes. Cada componente da biblioteca existe porque um fluxo real precisou dele e alguém já tinha aprovado o design de onde ele veio.

Em maio de 2025 isso somava 224 tokens, 59 componentes e 443 variantes, no Figma e no código.

## Onde começou

Eu já tinha trabalhado na Esfera uma vez, em 2021, na minha primeira passagem pela Rethink. Naquela época eu fazia entregas de product design e, junto com isso, montava bibliotecas de componentes. As bibliotecas ajudavam. Não eram um sistema. Não havia tokens por baixo delas, nem regras sobre o que entrava nelas.

Essa lacuna ficou comigo depois que saí. Um design system ali era algo que eu queria construir pelos três anos seguintes, e ele ainda não existia quando voltei em junho de 2024.

Ninguém tinha pedido um. Vale ser preciso nessa parte, porque ela mudou o formato de todo o trabalho. Eu não fui contratado para construir um design system. Voltei como product designer, para as demandas das squads de produto, e o sistema era algo que eu acreditava que o produto precisava e que eu tinha que defender.

Então os primeiros quatro meses não foram de construção. Continuei entregando product design e, no tempo em volta disso, trabalhei no argumento para o sistema com duas pessoas: quem me liderava, do quadro da Esfera, e outro product designer, também da Esfera. Eu era o único dos três alocado de fora. Isso importou mais do que parece. O argumento tinha que ser forte o bastante para que as pessoas que de fato trabalhavam lá o levassem adiante, porque eram elas que continuariam no prédio quando ele precisasse ser defendido.

Fizemos um inventário do que já existia. O objetivo desse trabalho não era começar a construir. Era tornar o problema visível o bastante para ser financiado.

Funcionou. Em outubro, um time foi montado em volta do sistema: outro product designer sênior, uma pessoa especialista em design ops e um desenvolvedor alocado com a gente. Esse é o momento em que o projeto deixou de ser algo que eu defendia e virou algo para o qual a empresa tinha montado um time.

## Conquistando um fluxo de cada vez

O time existia, e o próximo passo óbvio era começar a construir o sistema. Fizemos outra coisa.

Escolhemos jornadas piloto, pegamos uma de cada vez e redesenhamos direito, como trabalho de produto. Onboarding e checkout, as duas escolhidas pelo negócio e não pela gente. Desenhamos o fluxo inteiro, em desktop e em mobile, e levamos aos stakeholders para aprovação como um redesign, não como uma proposta de sistema.

Só depois que um fluxo era aprovado nós o transformávamos em material do sistema. Os tokens vieram das decisões que as telas aprovadas já tinham tomado. Os componentes vieram das partes que essas telas realmente usavam.

Essa ordem é o método inteiro, e ela faz duas coisas ao mesmo tempo. Elimina o problema de adoção, porque os primeiros consumidores de um componente são as telas de onde ele foi extraído, e essas telas já iam ser construídas. E elimina o problema de priorização: uma vez escolhido o fluxo, os componentes dele são o escopo. Não há discussão sobre o que construir primeiro, porque o fluxo responde.

O onboarding é o exemplo mais claro do que voltou dali. Dez etapas, do login até uma conta criada, desenhadas nas duas larguras com as mesmas dez etapas em cada uma. O login começa pelo SSO do Santander. O campo de documento aceita tanto CPF quanto CNPJ. A verificação tem um timer e um estado de reenvio. Os termos mantêm o aceite e o consentimento de marketing como duas caixas de seleção separadas.

Cada um desses é um componente da biblioteca agora: OTP Timer, Password Field, Password Instruction, Checkbox, Text Field, Button. Eles existem porque esse fluxo precisou deles e o fluxo já tinha sido aprovado.

## A arquitetura

Os tokens não foram desenhados de antemão. Eles foram o resíduo das decisões que as telas aprovadas já tinham tomado, e é por isso que são 224 e não quatrocentos.

Eles ficam em duas camadas. A de baixo guarda os valores crus: 130 tokens globais, a paleta, a escala tipográfica, os passos de espaçamento, mais 17 tokens de escala que respondem ao viewport. A de cima guarda o significado: 43 tokens de cor, 15 de espaçamento, 17 de tipografia, um de raio e um de opacidade.

A camada de cima não guarda nenhum valor cru. Espaçamento, tipografia, raio e opacidade resolvem inteiramente para primitivos e, dos 43 tokens de cor, todo aquele que não é uma composição intencional com transparência também aponta para um primitivo. Essa é a propriedade que vale conferir em qualquer design system, porque é a que se deteriora em silêncio. No momento em que um token semântico carrega o próprio hex, a camada deixa de ser um vocabulário e vira um segundo lugar para procurar.

O claro e o escuro carregam os mesmos 43 nomes. Desktop e mobile carregam os mesmos 15 tokens de espaçamento, os mesmos 17 de tipografia, os mesmos 17 de escala. Nada é adicionado quando muda o tema ou o breakpoint, só os valores por trás dos nomes. Um tema é um conjunto de valores, não um segundo sistema, e o mesmo vale para um viewport.

Foi isso que deixou barato desenhar os fluxos nas duas larguras. O onboarding mobile não é um design separado que por acaso parece o de desktop. São as mesmas dez telas lendo os mesmos tokens numa escala diferente.

## A biblioteca

Cinquenta e nove componentes e 443 variantes saíram dos fluxos piloto. A parte interessante não é a contagem. É como o arquivo fica quando os componentes chegam desse jeito.

Trinta e dois deles ficam numa página cada, documentados, no grupo marcado como estável. O resto está agrupado pelo quanto avançou: um em revisão, oito em andamento, cinco peças temporárias feitas para um workshop, uma delas chamada "delete" por quem a criou. Um componente tem uma etapa visível, e o arquivo diz em qual ele está. Isso é governança que dá para ver, e não um documento dizendo que ela existe.

Catorze dos 51 conjuntos de componentes começam com um underscore. São partes internas, que não são para uso direto, e existem porque os componentes compostos precisavam delas. Order Summary é um conjunto público montado sobre três conjuntos privados de acordeão. Progress Steps é um conjunto público sobre uma etapa privada de desktop e uma etapa privada de mobile. Quem consome escolhe o Order Summary; as peças de que ele é feito ficam fora do caminho.

As contagens de variantes seguem a mesma lógica. O Button tem 72 variantes, o Icon Button 60, o Checkbox 32, o Switch 30. O Button resolve hierarquia contra tamanho contra estado, e todos os seus estados incluem o foco, que é o estado que a maioria das bibliotecas deixa para quando uma revisão de acessibilidade pede. Os controles de formulário resolvem as próprias dimensões do mesmo jeito: um campo de texto contra o seu estado de erro, uma caixa de seleção contra marcada e indeterminada ao mesmo tempo.

Três princípios de design estão escritos no arquivo de fundamentos: consistência, concisão e respeito. Ao lado deles há um changelog com uma tabela de versões. Os dois já estavam lá antes de eu terminar, o que importa mais do que o conteúdo deles: o sistema tinha um lugar para registrar o que mudou e uma posição declarada sobre como deveria se comportar.

## Entregando código, não só Figma

O time tinha um desenvolvedor alocado. Não um parceiro de outra squad para quem abríamos tickets, mas um desenvolvedor dentro do time de design system.

Isso mudou o que era uma entrega. Eu e o outro product designer sênior fazíamos o lado de design, depois apresentávamos ao desenvolvedor e resolvíamos juntos as questões técnicas antes de passar adiante. Ele construía, depois apresentava de volta para a gente conferir se o que foi entregue batia com o que foi desenhado. Esse ciclo rodava tanto para tokens quanto para componentes.

Esta é a parte do projeto para a qual eu estava mais preparado. Minha formação é em ciência da computação, e o handoff entre design e engenharia é onde passei a maior parte da minha carreira. A revisão correr nos dois sentidos foi o que impediu design e código de se afastarem: nada era dado como pronto por um lado só.

A adoção ainda deu trabalho, e o trabalho foi treinamento. Treinamos os designers no uso do sistema, e o desenvolvedor mostrou aos outros desenvolvedores como consumi-lo. Nenhum dos dois grupos ficou sozinho para descobrir a biblioteca.

## O que os pilotos provaram

Em maio de 2025 o sistema somava 224 tokens, 59 componentes e 443 variantes, construídos no Figma e no código, cobrindo duas das jornadas que mais importavam para o negócio.

Ele sobreviveu à minha saída. O time continuou usando e construindo em cima dele depois que saí. No começo deste ano, o Santander decidiu que a Esfera passaria a usar o design system do próprio banco, e o que construímos foi aposentado. É isso que acontece com o sistema de uma subsidiária quando a empresa mãe padroniza, e não muda o que a abordagem demonstrou.

O que ela demonstrou é que um design system não precisa ser defendido no abstrato. Não recebemos um mandato, e não pedimos um. Pegamos os fluxos que o negócio já queria redesenhar, desenhamos direito, aprovamos como trabalho de produto e deixamos o sistema sair do que tinha sido aprovado. Quando um componente chegava à biblioteca, ele já tinha passado pela única revisão que conta, que é um stakeholder olhando para uma tela real e dizendo sim.

Essa é a parte que eu faria do mesmo jeito de novo. Não porque seja mais rápido, porque não é, mas porque os componentes chegam com a adoção já resolvida. Ninguém precisa ser convencido a usar um botão que foi desenhado para a tela que está construindo.
