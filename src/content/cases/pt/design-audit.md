---
title: "Um design system, lido de volta a partir de um site"
summary: "Auditar um produto à mão leva dias e fica desatualizado no momento em que você termina. O Design Audit lê a interface: design tokens, cores, tipografia, ícones, espaçamento e uma verificação de WCAG, coletados enquanto você navega. Está no ar na Chrome Web Store."
tags: ["Produto", "Acessibilidade", "IA", "Publicado"]
role: "Concebi, desenhei e construí, sozinho"
timeframe: "2025 a 2026"
company: "Publicado na Chrome Web Store"
outcome: "Uma extensão do Chrome publicada que extrai toda a linguagem visual de um site enquanto você navega, e audita tudo pela WCAG"
seoTitle: "Design Audit, extensão que audita interfaces"
seoDescription: "Extensão gratuita do Chrome que extrai design tokens, cores, tipografia, ícones e espaçamento de um site enquanto você navega, e audita as páginas pela WCAG."
---

## Em resumo

Isso começou como um jeito de sobreviver a uma auditoria. Eu estava reconstruindo o design system da Onfly e precisava inventariar cada cor, tamanho de fonte e valor de espaçamento do produto, o que se faz abrindo tela atrás de tela e coletando à mão. Leva dias, e fica desatualizado no momento em que você termina. Então construí algo que conseguisse ler a interface no meu lugar.

O Design Audit roda como um painel lateral no Chrome, e o que o diferencia é que você nunca aperta um botão. Você navega pelo site como faria normalmente, e três segundos depois de cada página carregar, a extensão lê a página, soma o que encontrou ao que já tinha e descarta as duplicatas. Quando você termina de clicar por um produto, um checkout e uma página de configurações, tem nas mãos a linguagem visual daquele site.

Depois ela devolve tudo num formato que dá para usar: um SVG por auditoria, feito para soltar no Figma, ou um relatório com tudo dentro.

A última auditoria é a que mais me importa. Ela roda as páginas que você visitou contra a WCAG e dá uma nota, o que significa que a mesma navegação que mostra qual é o design system de um site também mostra onde ele falha com as pessoas que o usam.

## O que ele audita

Sete auditorias, e cada uma é um tipo diferente de problema de leitura.

Cores e espaçamento são as mecânicas. A de cor percorre doze propriedades de CSS, incluindo as que as pessoas esquecem que são cores, como sombras e contornos, normaliza tudo para hex e ordena o resultado por matiz, para uma paleta sair parecendo uma paleta. A de espaçamento lê onze, converte rem e em para pixels para os valores serem comparáveis e conta quantas vezes cada um aparece, porque o número que aparece quatrocentas vezes é o sistema e o que aparece uma vez é um erro.

A tipografia precisa fazer um julgamento. Ela carrega uma lista de trinta e quatro fontes de sistema, para conseguir dizer quais fontes um site realmente escolheu e em quais ele só caiu por padrão. Depois agrupa as famílias em suas variações, mapeia a hierarquia dos títulos até o texto corrido e aponta tamanhos a menos de dois pixels um do outro, o que quase sempre são duas pessoas resolvendo o mesmo problema duas vezes.

Os ícones foram a parte difícil, e são de longe a maior peça da extensão. Um ícone pode chegar como ligadura de fonte, como SVG inline ou como imagem, então ela faz três passadas separadas. Reconhece nove das bibliotecas mais comuns pelos próprios nomes de classe e, para um SVG solto sem biblioteca por trás, tenta cinco jeitos diferentes de descobrir como a coisa se chama antes de desistir.

Grid e layout é a sexta. Ela lê os containers de que uma página é feita, o jeito como eles organizam os filhos e os espaços entre eles, para o ritmo do layout sair junto com os valores de espaçamento.

A auditoria de acessibilidade roda o axe-core contra a WCAG nos níveis A e AA, dá nota às páginas que você visitou e organiza o que encontra em categorias sobre as quais dá para agir.

A sétima, que entrou na versão 2.5, lê o vocabulário do próprio design system. Todas as outras auditorias veem os valores depois que o navegador já os resolveu, então uma cor que veio de um token e uma digitada à mão parecem idênticas. Esta lê as folhas de estilo. Ela coleta as variáveis CSS que um site define, depois confere cada declaração de cor, tipografia, espaçamento, raio e sombra nas regras que de fato se aplicam à página, e diz se ela passou por um token ou foi fixada no código. Ela lista os valores fixos que já têm um token com o mesmo valor, que são as correções mais baratas que um time pode fazer, e marca cada cor, tamanho de fonte e espaçamento das outras auditorias como dentro ou fora do sistema. Quando testei, 87% dessas declarações no GitHub passavam por tokens. Na home do Bootstrap, 45%.

## Como construí

Passo a minha vida profissional construindo design systems. Então, quando construí uma ferramenta que lê os dos outros, a parte que eu não podia deixar passar era a própria interface dela.

A interface da extensão roda numa arquitetura de tokens: primitivos alimentando tokens semânticos, que alimentam tokens de componente, quatrocentos e sessenta e nove deles em dezesseis arquivos, com uma biblioteca de dezessete componentes por cima. É mais estrutura do que um painel lateral precisa. Construí assim porque uma ferramenta que diz que o seu espaçamento está inconsistente não tem o direito de ser inconsistente, e porque eu queria descobrir como é a arquitetura que recomendo aos times quando sou eu quem precisa viver dentro dela por nove meses.

É JavaScript puro. Sem framework, sem etapa de build, sem bundler, sem sistema de módulos além do próprio navegador. Foi uma decisão, não um atalho. Uma extensão é julgada pelo que faz com a página que está inspecionando, e cada dependência é mais uma coisa rodando ao lado do site que estou tentando ler com precisão. Também significou que o que publiquei é o que escrevi, o que deixou bem mais fácil retomar o projeto ao longo de nove meses.

Transformar a extensão em algo pelo qual as pessoas pudessem pagar foi uma construção à parte. Escrevi um login por email que enviava e verificava os próprios códigos de uso único, e uma checagem de permissão que precisava responder antes de o painel decidir o que mostrar, porque o relatório de acessibilidade era a parte paga. Nada disso é trabalho de design, e tudo precisava existir antes que a primeira pessoa pudesse assinar.

Depois tirei tudo isso. Mudei a forma como coloco minhas ferramentas no mundo: prefiro mostrar quanto elas valem dando de graça, e deixar quem quiser apoiar fazer isso com uma doação. Esse modelo combina com o jeito como quero viver. A versão 2.4 removeu o plano, o login e o backend inteiro. Toda auditoria, o relatório e toda exportação estão abertos, sem conta e sem limite de páginas, e a extensão não fala mais com nenhum servidor próprio. Onde antes ficava o checkout, há um link de apoio que mostra o meu email do PayPal e um botão para copiar.

Uma versão existe por um motivo que não tem nada a ver com nada disso. A Chrome Web Store rejeita extensões que carregam código de uma CDN, então publicar significou tirar uma biblioteca de componentes de uma tag de script e embuti-la no pacote.

Está no ar na Chrome Web Store.
