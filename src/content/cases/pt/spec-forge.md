---
title: "Uma spec que a IA consegue construir"
summary: "Dê um link do Figma para um agente de código e ele vê uma imagem. O Spec Forge extrai o próprio componente: cada camada, cada propriedade, cada variante e os nomes de token do próprio design system. Publicado na Figma Community."
tags: ["Plugin", "Design Tokens", "IA", "Design Systems"]
role: "Concebi, desenhei e construí, sozinho"
timeframe: "2025"
company: "Publicado na Figma Community"
outcome: "Um plugin do Figma publicado que transforma um componente selecionado numa spec completa e estruturada para um agente de código"
seoTitle: "Spec Forge, plugin do Figma que gera specs para IA"
seoDescription: "Um plugin do Figma que transforma um componente numa spec completa para um agente de código: cada camada, propriedade, variante e os nomes de token do sistema."
---

## Em resumo

O jeito comum de levar um componente do Figma para o código com um agente de IA é dar um link para ele. O agente recebe uma imagem, ou uma descrição achatada de como a camada parece, e completa o resto chutando.

O que ele não recebe é o componente. Ele não consegue ver que existem doze variantes, que o ícone da esquerda é um slot trocável com um toggle, que o label puxa quatro variáveis de tipografia separadas, nem que o espaçamento é um token e não oito pixels.

O Spec Forge extrai tudo isso. Você seleciona um componente e ele percorre a árvore inteira, capturando cada camada, cada propriedade, cada variante e os nomes que o design system deu para os valores, e entrega uma spec estruturada para colar no seu editor. O agente constrói a partir do componente, e não de uma impressão dele.

Ele roda inteiro dentro do Figma, sem acesso à rede, então nada sobre o design system sai do arquivo.

## O que ele extrai

Você seleciona um componente, uma instância, um conjunto de variantes ou um frame, escolhe quanto detalhe quer e roda. A spec volta em Markdown, pronta para colar.

A parte difícil não é ler o Figma. É decidir o que deixar de fora. Um conjunto de componentes real explode em centenas de camadas, a maioria vetores e wrappers que não significam nada para quem vai implementar, e mandar tudo isso para um agente enterra as partes que importam. Então cada camada que passa pelo filtro carrega o motivo de ter passado: está ligada a uma variável, tem texto, referencia uma propriedade de componente, é um componente aninhado. Esses motivos vão na spec, para o agente ver o que o plugin manteve e por quê, em vez de confiar numa caixa-preta.

O que sai é o componente como um design system o descreve. As variantes e os eixos que as geram. As propriedades, incluindo os slots booleanos que ligam e desligam um ícone. As instâncias aninhadas, com o caminho que mostra onde elas ficam. E os valores com os nomes que o sistema deu a eles, então uma cor chega como o token ao qual estava ligada e um estilo de texto chega como as quatro variáveis de tipografia de que ele é feito de verdade, que é o nível de detalhe de que uma implementação precisa.

Há dois níveis de detalhe e seis coisas que você pode ligar ou desligar, o que importa porque uma spec para um botão e uma spec para o layout de uma página inteira não são o mesmo trabalho.

## Como foi construído

Começou como um script que eu rodava no console do navegador: setenta linhas que percorriam uma seleção e imprimiam JSON. Funcionou, e me mostrou que a ideia estava certa, mas um script de console não é algo que outra pessoa consiga usar.

O plugin é TypeScript e Preact, construído em cima do create-figma-plugin, que traz uma biblioteca de componentes que já parece o Figma. Isso importou mais do que parece. Um painel de plugin fica dentro da própria interface do Figma, e qualquer coisa feita à mão parece levemente errada ao lado dela, então usar a biblioteca que já carrega os controles e o espaçamento do Figma fez o painel pertencer ali sem eu desenhar um único controle.

O que fiz em seguida é a parte que eu repetiria. Em vez de pedir para uma IA construir, primeiro escrevi as regras que ela tinha que seguir: usar aquela biblioteca e nenhuma outra, nunca fixar uma cor ou um espaçamento no código quando a biblioteca já tem um token para aquilo, nunca reconstruir um controle que ela já oferece e, quando algo realmente faltasse, parar e me avisar em vez de inventar um contorno. Depois escrevi o formato da saída antes de qualquer parte existir, para haver um contrato contra o qual construir, e não uma conversa para negociar.

Vale ler essas regras duas vezes. Elas são a mesma disciplina que aplico num design system, aplicada a quem está escrevendo o código. O plugin existe porque os agentes descartam a camada semântica e fixam valores no código. Seria estranho construí-lo deixando um agente fazer exatamente isso.

Tudo foi de script de console a plugin publicado em um dia. Está na Figma Community.
