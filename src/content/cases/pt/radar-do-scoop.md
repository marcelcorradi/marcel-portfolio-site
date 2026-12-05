---
title: "Cada desconto, conferido contra o próprio histórico"
summary: "Desconto em suplemento muitas vezes é só um número maior digitado ao lado do preço real. O Radar do Scoop confere cada preço todo dia, guarda o histórico e diz se o preço de hoje está mesmo baixo. Está no ar em radardoscoop.com."
tags: ["Produto", "Acessibilidade", "E-commerce", "IA"]
role: "Concebi, desenhei e construí, sozinho"
timeframe: "2026"
company: "Projeto próprio"
outcome: "Um site no ar que acompanha os preços de suplementos todos os dias, aponta descontos falsos e compara produtos pelo preço por 100 gramas"
seoTitle: "Radar do Scoop, monitor de preço de suplementos"
seoDescription: "Um site que confere preços de suplementos todo dia, guarda o histórico, aponta descontos falsos e compara produtos pelo preço por 100 gramas. Como eu fiz."
---

## Em resumo

O Radar do Scoop confere todo dia o preço dos suplementos no Mercado Livre e guarda o histórico. Esse histórico é o produto inteiro. Com ele, o site consegue dizer se o preço de hoje está mesmo baixo, ou se o "desconto" de um anúncio é só um número maior que alguém digitou ao lado do preço real.

Começou como um bot. Ele encontrava promoções e postava num canal do Telegram, e para isso precisava ler os preços todo dia. Esses preços foram se acumulando num histórico, e um mês depois construí um site em cima dele.

É um site brasileiro, em português, e gratuito. Alguns links rendem comissão de afiliado, o que o site diz abertamente, e há uma página em que quem foi ajudado pode mandar uma doação por Pix. Concebi, desenhei e construí tudo sozinho.

## Como ele lê um preço

Toda página de produto mostra o preço de hoje ao lado do menor e do maior que ele já registrou, e um selo que transforma esses três números num veredito. A regra é simples de propósito: ela olha onde o preço de hoje cai entre o menor e o maior. No quarto de baixo, o produto está barato. Até um pouco depois da metade, o preço está na média. Acima disso, já esteve mais barato. Se o preço nunca mudou, o selo diz que ainda não há histórico em vez de chutar.

O mesmo histórico pega descontos falsos, de dois jeitos. Ou o preço "de" do anúncio é maior do que qualquer valor pelo qual o produto já foi vendido de fato, ou o preço "por" não é melhor que a média de sempre. Os dois são comuns, e nenhum aparece olhando só o anúncio.

Comparar dois produtos acabou sendo, principalmente, recusar comparações ruins. O site só compara produtos do mesmo tipo e da mesma forma, então whey em pó nunca é colocado contra uma barrinha de proteína. Ele converte os dois para preço por 100 gramas e depois de volta para dinheiro, porque o que você economiza pela mesma quantidade é o que decide uma compra. E quando a diferença é menor que três por cento, ele não aponta um vencedor, já que um preço que muda de vendedor para vendedor não sustenta um veredito tão pequeno.

A creatina precisou de uma regra própria. Alguns produtos misturam creatina com enchimentos mais baratos, que aumentam o peso e fazem o preço por grama parecer uma pechincha. O site filtra esses produtos, então a creatina mais barata da lista é creatina de verdade.

## Como construí

Construí tudo no Claude Code: o bot, o site e o pipeline entre os dois.

O bot é um programa pequeno em Node. Ele lê a API oficial do Mercado Livre em horários programados, filtra o que não vale postar e publica o resto no canal do Telegram. As mesmas ofertas também saem num formato que cola certinho num canal do WhatsApp.

O site roda em Next.js na Vercel e lê o histórico do Supabase. Uma página de produto é atualizada no momento em que o bot coleta um preço novo, e não num intervalo fixo. As leituras pesadas ficam em cache, porque cada visita varrendo o histórico inteiro foi o que esgotou o plano gratuito do banco de dados.

A parte mais próxima do meu trabalho do dia a dia é a cor. Os selos mostram o veredito em cor, e no tema claro as cores cheias só chegavam a um contraste de 1,9 a 3,6 para 1 como texto sobre o próprio fundo tingido, abaixo dos 4,5 para 1 que a WCAG AA pede. Então cada cor de status ganhou um segundo token só para texto: o tom de fundo fica, e as palavras escurecem até passar.

Em volta do radar, o site ganhou as coisas que as pessoas pesquisam antes de comprar um suplemento: calculadoras de proteína, creatina, whey, água, IMC e gasto calórico diário, e um blog.

Está no ar em radardoscoop.com.
