# Evidência sobre propostas em plataformas de freelance
Levantado em 2026-07-31. Cada achado com fonte, amostra e limite.

---

## NÍVEL 1 — Pesquisa acadêmica (a mais confiável)

### Cui, Dias & Ye (Yale, 13 nov 2025) — "Signaling in the Age of AI: Evidence from Cover Letters"
arXiv:2509.25054 · https://arxiv.org/pdf/2509.25054
Dados cedidos pela **Freelancer.com**. **5 milhões de cover letters** em **+100.000 vagas**,
8 meses, categorias PHP e Internet Marketing. Método: difference-in-differences sobre o
lançamento do "AI Bid Writer" (19 abr 2023). Financiado pela Cowles Foundation (Yale).
Sem interesse comercial.

**Achados:**

1. **Cover letter alinhada ao job post prevê callback.** Mediram "tailoring" por TF-IDF
   (sobreposição de palavras-chave entre a carta e o anúncio). Antes da IA, isso previa
   callback e contratação, tanto entre trabalhadores diferentes quanto no mesmo trabalhador.
   → Usar o vocabulário do próprio anúncio é medido, não é achismo.

2. **Carta genérica é barreira real.** Conclusão textual: "generic or poorly matched cover
   letters present a significant barrier to receiving callbacks."

3. **⚠️ O sinal da cover letter PERDEU FORÇA depois da IA.** A correlação entre tailoring e
   callback caiu **51%**; com oferta caiu **79%**. Motivo: a IA permitiu que escritores fracos
   produzissem cartas tão alinhadas quanto os bons, então a carta parou de separar as pessoas.
   Os piores escritores ganharam o dobro dos melhores.

4. **Empregadores migraram para sinais difíceis de falsificar.** Correlação entre callback e
   o review score (histórico de trabalho na plataforma) **subiu 5%**. Os autores alertam que
   isso "favorece trabalhadores estabelecidos em detrimento de novatos entrando no mercado."
   → Marcel é exatamente o novato. Isso é o vento contra.

5. **🔑 EDITAR o rascunho da IA muda o resultado.** A maioria submeteu o texto da IA sem mexer.
   Quem editou mais se saiu melhor: +1 desvio-padrão em tempo de edição = **+0,31 p.p.** de
   chance de oferta, cerca de **52% acima** da taxa média de oferta entre candidaturas
   assistidas por IA. Controlado por worker fixed effects.
   → O trabalho que Marcel faz revisando cada proposta é o fator medido, não perfumaria.

**Taxa de callback base na plataforma antes da IA: 7,02%.**

**Limite:** é Freelancer.com, não Upwork. Categorias PHP e marketing, não design.
Período 2023. Mas é o desenho de pesquisa mais forte que existe sobre isso.

### Galdin & Silbert (2025) — "Making Talk Cheap"
https://jesse-silbert.github.io/website/silbert_jmp.pdf
Mesma plataforma, equipe independente, mediram qualidade da carta via LLM em vez de TF-IDF.
Chegaram à mesma conclusão: a correlação entre qualidade da carta e resultado caiu depois
da IA. Dois times independentes, mesmo achado. (Não extraído em detalhe.)

---

## NÍVEL 2 — EXCLUÍDO POR DECISÃO DO MARCEL

Existe um estudo da **GigRadar** com 133.872 propostas (dez/2025 a fev/2026) que traz dados
de timing, tamanho de carta e aberturas.

**Não usamos.** A GigRadar vende bidding automatizado para agências: a amostra é de propostas
disparadas por robô, e a empresa tem interesse comercial no resultado. Marcel decidiu que a
skill só cita pesquisa acadêmica sem intenção comercial.

Consequência assumida: não temos dado sobre velocidade de envio, sobre quantas propostas um
cliente recebe, nem benchmarks de reply rate por categoria. A skill não fala desses temas.

O único ponto dali que sobrevive como observação, e apenas porque é verificável na interface:
o campo de cover letter do Upwork aceita 5.000 caracteres.

---

## NÍVEL 3 — Orientação oficial do Upwork
https://www.upwork.com/resources/cover-letter-tips (403 no fetch; via resultado de busca)
- As primeiras 2–3 frases devem confirmar que você entendeu o objetivo do cliente
- 200–300 palavras ou menos
- Fazer perguntas sobre o projeto e sugerir próximo passo
- Alguns clientes plantam uma palavra aleatória no anúncio para testar se você leu

---

## NÚMEROS DA SKILL QUE NÃO TÊM FONTE

Estavam em SKILL.md sem citação. Situação após a busca:

| Alegação | Veredito | O que foi feito |
|---|---|---|
| "20 a 50 propostas por vaga" | Repetido em fontes secundárias, sem origem primária | Removido |
| "cinco segundos por proposta" | **Nenhuma fonte encontrada** | Removido |
| "150 a 200 caracteres de preview" | Detalhe de interface, verificável olhando o Upwork | Mantido como observação de UI, não como estatística |
| "openers genéricos abaixo de 4%" | **Nenhuma fonte acadêmica** | Removido. Substituído pelo achado 2 do paper da Yale, que diz o mesmo de forma qualitativa e verificável |
| "~70% das vencedoras citam algo do post" | **Nenhuma fonte. Provavelmente inventado** | Removido. Substituído pelo achado 1, que mede alinhamento de vocabulário de verdade |
| "150 a 250 palavras" | Sem base | Substituído por regra de densidade + teto de 300 palavras (orientação oficial do Upwork) |

---

## O QUE ISSO SIGNIFICA PARA A ESTRATÉGIA DO MARCEL

1. **O sinal da carta enfraqueceu no mercado inteiro.** Cliente confia menos em texto e mais
   em histórico. Marcel tem zero histórico no Upwork, então os primeiros reviews valem mais
   que qualquer refinamento de abertura. Reforça a decisão de aceitar $35 para começar.

2. **Alinhamento com o vocabulário do anúncio é medido.** Continuar usando as palavras do
   cliente. Isso sobrevive à revisão acadêmica.

3. **Revisar o texto é o fator com efeito medido** (+52% relativo na taxa de oferta).
   O ping-pong que ele faz comigo em cada proposta é literalmente o que o paper mede.

4. **Velocidade importa, mas é a batalha errada para ele.** Bot chega em 3 min e ele nunca vai
   chegar. A saída é escolher terreno onde bot não compete: nicho onde poucos sabem responder
   (design tokens, WCAG, multi-brand), não vaga genérica de alto volume.

5. **Nada aqui valida abertura diagnóstica afirmativa.** O que tem evidência é: alinhamento
   com o post, especificidade, e não ser genérico. A afirmação ousada é escolha de voz.
