---
title: "Decisões de cor, escritas como algoritmo"
summary: "Todo design system precisa de cores semânticas, e elas costumam ser escolhidas no olho. O Atomic Colors gera essas cores a partir de uma única cor da marca e testa tudo para daltonismo antes de você ver. É gratuito em atomicolors.com."
tags: ["Produto", "Design Tokens", "Acessibilidade", "IA"]
role: "Concebi, desenhei e construí, sozinho"
timeframe: "2025 a 2026"
company: "Projeto próprio"
outcome: "Um web app gratuito que transforma uma cor numa paleta completa, testa para daltonismo e exporta em cinco formatos"
seoTitle: "Atomic Colors, gerador de paletas semânticas"
seoDescription: "Um web app gratuito que transforma uma cor da marca numa paleta completa, testa para daltonismo e exporta em cinco formatos. Como desenhei e construí."
---

## Em resumo

Todo design system precisa de cores semânticas: erro, alerta, sucesso. Elas costumam ser escolhidas no olho, uma de cada vez, até o conjunto parecer certo.

O Atomic Colors faz isso a partir de uma cor. Você informa a cor da sua marca e ele monta uma paleta completa: onze tons dela, mais as cores semânticas de que um sistema precisa. Depois exporta tudo como código, pronto para colar num projeto ou importar no Figma.

A parte que não existe em nenhum outro lugar é a verificação por baixo. Antes de entregar a paleta, ele simula como cada cor aparece para alguém com daltonismo e garante que as semânticas continuam distinguíveis entre si. Se duas delas não estão, ele corrige isso antes de você ver.

Construí sozinho, primeiro no Figma Make e depois no Claude Code. Ele funciona em inglês e em português, e é gratuito, sem conta para criar.

## O que ele faz, na prática

Você digita um código hex. A ferramenta devolve onze tons, do mais claro ao mais escuro, construídos do mesmo jeito que um designer construiria no Figma, sobrepondo a cor ao branco ou ao preto. Isso significa que o código exportado bate com o que você teria feito à mão.

Depois ela propõe as cores semânticas, as que carregam significado e não marca: erro, alerta, sucesso, informação, descoberta e um neutro. Cada uma chega com o raciocínio junto, então fica claro por que ela caiu ali.

Se você não gosta de uma sugestão, há um botão para gerar outra. Ele passa por seis versões diferentes, e todas passam nas mesmas verificações.

A exportação tem cinco formatos: CSS, SCSS, JavaScript, JSON e um JSON montado para bater com as variáveis do Figma, para a paleta entrar direto no Figma em vez de ser reconstruída à mão.

## Colocando no ar

O motor de cor era o problema interessante. Tudo depois dele era a parte que decide se uma coisa é um projeto ou um produto: um backend para verificar assinaturas, um login por email que enviava os próprios códigos de uso único, uma integração de pagamento e cada tela escrita duas vezes, para funcionar em inglês e em português. Nada disso é trabalho de design, e tudo precisava existir antes que a primeira pessoa pudesse pagar.

Depois tirei a parte paga. Mudei a forma como coloco minhas ferramentas no mundo, e prefiro mostrar quanto elas valem dando de graça. A assinatura, o login e o backend por trás deles foram embora. Toda cor, toda sugestão e toda exportação estão abertas, sem conta, e tudo roda no navegador.

Na mesma semana, tirei o projeto do Figma Make, onde ele foi construído, e não deixei nada lá. Agora ele vive no Claude Code e num repositório próprio, e cada mudança vai para a Cloudflare sozinha. O Figma Make vinha publicando o site por conta própria e nunca recebia de volta as mudanças do código, então sair era o único jeito de ser dono do projeto inteiro. Foi isso também que me deixou criar páginas que explicam o método, e uma página para cada uma das 137 cores nomeadas do CSS, mostrando o que o motor faz com ela.

Está no ar em atomicolors.com, gratuito, sem conta para criar.
