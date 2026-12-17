# WCAG 2.2 em /tools: proposta de SEO (passo 1 do plano)

Proposta do `portfolio-seo`, 2026-12-17. **Aprovada pelo Marcel em 2026-12-17** (URLs,
padrões de título e publicação em ondas, tudo como proposto). Ainda não está no ar: quando
estiver, os slugs ficam congelados como os outros. Única pendência: confirmar o nome PT do
2.5.4 no texto oficial (passo 2).

## O que dá para ganhar (e o que não dá)

Este público é **novo** no mapa: quem consulta WCAG (designers, devs, QA, conteúdo), não quem
contrata. O valor para o Marcel é indireto: autoridade em acessibilidade (palavra-chave de
vaga), links de volta, visitas de pessoas de produto que também contratam, e um funil para o
Design Audit. Marcel escolheu isso em 2026-12-17.

Pesquisa de 2026-12-17 (ferramenta de busca dos EUA, então direção, não posição):

- **Inglês:** "wcag 1.4.3 contrast minimum how to test" devolve w3.org (várias versões),
  WebAIM, NYU, Cornell, Access Board. Domínios fortes e antigos. Dá para pegar cauda longa
  ("how to test", "examples", critérios menos cobertos, AAA), mas não a primeira página nas
  buscas principais tão cedo.
- **Português:** "checklist WCAG 2.2 em português" **não devolveu nenhum checklist pronto**.
  Aparecem a tradução oficial do W3C (Ceweb.br, março de 2025), listas de e-mail, a cartilha
  do CGI.br e um artigo da IONOS. **É aqui que a página tem mais chance.** O lado PT é a
  aposta principal.
- Por causa da tradução oficial, **os títulos e slugs em português usam os nomes oficiais
  dos critérios** (é como as pessoas vão buscar depois que a tradução se espalhar).
- **Nunca mirar "guia wcag"**: é o nome do concorrente.

## 1. URLs

| | Inglês | Português |
|---|---|---|
| Hub | `/tools/wcag` | `/pt/ferramentas/wcag` |
| Critério | `/tools/wcag/<n-n-n>-<slug-w3c>` | `/pt/ferramentas/wcag/<n-n-n>-<nome-oficial-pt>` |

- **Número primeiro** (`1-4-3-...`): muita gente busca só "wcag 1.4.3".
- **Slug EN = o slug que o próprio W3C usa** nos documentos Understanding
  (`contrast-minimum`, `target-size-minimum`...). É previsível e bate com o nome oficial.
- **Slug PT = o nome oficial da tradução autorizada**, sem acento e sem parênteses.
- "wcag" fica em inglês nas duas versões (sigla).

### Os 87 critérios

29 Perceptível + 34 Operável + 21 Compreensível + 3 Robusto = 87 (86 ativos + 4.1.1 removido).

| Nº | Nível | Slug EN | Slug PT |
|---|---|---|---|
| 1.1.1 | A | `1-1-1-non-text-content` | `1-1-1-conteudo-nao-textual` |
| 1.2.1 | A | `1-2-1-audio-only-and-video-only-prerecorded` | `1-2-1-apenas-audio-e-apenas-video-pre-gravado` |
| 1.2.2 | A | `1-2-2-captions-prerecorded` | `1-2-2-legendas-pre-gravadas` |
| 1.2.3 | A | `1-2-3-audio-description-or-media-alternative-prerecorded` | `1-2-3-audiodescricao-ou-midia-alternativa-pre-gravada` |
| 1.2.4 | AA | `1-2-4-captions-live` | `1-2-4-legendas-ao-vivo` |
| 1.2.5 | AA | `1-2-5-audio-description-prerecorded` | `1-2-5-audiodescricao-pre-gravada` |
| 1.2.6 | AAA | `1-2-6-sign-language-prerecorded` | `1-2-6-lingua-de-sinais-pre-gravada` |
| 1.2.7 | AAA | `1-2-7-extended-audio-description-prerecorded` | `1-2-7-audiodescricao-estendida-pre-gravada` |
| 1.2.8 | AAA | `1-2-8-media-alternative-prerecorded` | `1-2-8-midia-alternativa-pre-gravada` |
| 1.2.9 | AAA | `1-2-9-audio-only-live` | `1-2-9-apenas-audio-ao-vivo` |
| 1.3.1 | A | `1-3-1-info-and-relationships` | `1-3-1-informacoes-e-relacoes` |
| 1.3.2 | A | `1-3-2-meaningful-sequence` | `1-3-2-sequencia-com-significado` |
| 1.3.3 | A | `1-3-3-sensory-characteristics` | `1-3-3-caracteristicas-sensoriais` |
| 1.3.4 | AA | `1-3-4-orientation` | `1-3-4-orientacao` |
| 1.3.5 | AA | `1-3-5-identify-input-purpose` | `1-3-5-identificar-o-proposito-de-entrada` |
| 1.3.6 | AAA | `1-3-6-identify-purpose` | `1-3-6-identificar-o-proposito` |
| 1.4.1 | A | `1-4-1-use-of-color` | `1-4-1-uso-de-cores` |
| 1.4.2 | A | `1-4-2-audio-control` | `1-4-2-controle-de-audio` |
| 1.4.3 | AA | `1-4-3-contrast-minimum` | `1-4-3-contraste-minimo` |
| 1.4.4 | AA | `1-4-4-resize-text` | `1-4-4-redimensionar-texto` |
| 1.4.5 | AA | `1-4-5-images-of-text` | `1-4-5-imagens-de-texto` |
| 1.4.6 | AAA | `1-4-6-contrast-enhanced` | `1-4-6-contraste-melhorado` |
| 1.4.7 | AAA | `1-4-7-low-or-no-background-audio` | `1-4-7-audio-de-fundo-baixo-ou-sem-audio-de-fundo` |
| 1.4.8 | AAA | `1-4-8-visual-presentation` | `1-4-8-apresentacao-visual` |
| 1.4.9 | AAA | `1-4-9-images-of-text-no-exception` | `1-4-9-imagens-de-texto-sem-excecao` |
| 1.4.10 | AA | `1-4-10-reflow` | `1-4-10-realinhar` |
| 1.4.11 | AA | `1-4-11-non-text-contrast` | `1-4-11-contraste-nao-textual` |
| 1.4.12 | AA | `1-4-12-text-spacing` | `1-4-12-espacamento-de-texto` |
| 1.4.13 | AA | `1-4-13-content-on-hover-or-focus` | `1-4-13-conteudo-em-foco-por-mouse-ou-teclado` |
| 2.1.1 | A | `2-1-1-keyboard` | `2-1-1-teclado` |
| 2.1.2 | A | `2-1-2-no-keyboard-trap` | `2-1-2-sem-bloqueio-do-teclado` |
| 2.1.3 | AAA | `2-1-3-keyboard-no-exception` | `2-1-3-teclado-sem-excecao` |
| 2.1.4 | A | `2-1-4-character-key-shortcuts` | `2-1-4-atalhos-de-teclado-por-caractere` |
| 2.2.1 | A | `2-2-1-timing-adjustable` | `2-2-1-tempo-ajustavel` |
| 2.2.2 | A | `2-2-2-pause-stop-hide` | `2-2-2-colocar-em-pausa-parar-ocultar` |
| 2.2.3 | AAA | `2-2-3-no-timing` | `2-2-3-sem-limite-de-tempo` |
| 2.2.4 | AAA | `2-2-4-interruptions` | `2-2-4-interrupcoes` |
| 2.2.5 | AAA | `2-2-5-re-authenticating` | `2-2-5-reautenticacao` |
| 2.2.6 | AAA | `2-2-6-timeouts` | `2-2-6-limites-de-tempo` |
| 2.3.1 | A | `2-3-1-three-flashes-or-below-threshold` | `2-3-1-tres-flashes-ou-abaixo-do-limite` |
| 2.3.2 | AAA | `2-3-2-three-flashes` | `2-3-2-tres-flashes` |
| 2.3.3 | AAA | `2-3-3-animation-from-interactions` | `2-3-3-animacao-de-interacoes` |
| 2.4.1 | A | `2-4-1-bypass-blocks` | `2-4-1-contornar-blocos` |
| 2.4.2 | A | `2-4-2-page-titled` | `2-4-2-pagina-com-titulo` |
| 2.4.3 | A | `2-4-3-focus-order` | `2-4-3-ordem-do-foco` |
| 2.4.4 | A | `2-4-4-link-purpose-in-context` | `2-4-4-finalidade-do-link-em-contexto` |
| 2.4.5 | AA | `2-4-5-multiple-ways` | `2-4-5-varias-formas` |
| 2.4.6 | AA | `2-4-6-headings-and-labels` | `2-4-6-cabecalhos-e-rotulos` |
| 2.4.7 | AA | `2-4-7-focus-visible` | `2-4-7-foco-visivel` |
| 2.4.8 | AAA | `2-4-8-location` | `2-4-8-localizacao` |
| 2.4.9 | AAA | `2-4-9-link-purpose-link-only` | `2-4-9-finalidade-do-link-apenas-o-link` |
| 2.4.10 | AAA | `2-4-10-section-headings` | `2-4-10-cabecalhos-da-secao` |
| 2.4.11 | AA | `2-4-11-focus-not-obscured-minimum` | `2-4-11-foco-nao-obscurecido-minimo` |
| 2.4.12 | AAA | `2-4-12-focus-not-obscured-enhanced` | `2-4-12-foco-nao-obscurecido-melhorado` |
| 2.4.13 | AAA | `2-4-13-focus-appearance` | `2-4-13-aparencia-do-foco` |
| 2.5.1 | A | `2-5-1-pointer-gestures` | `2-5-1-gestos-de-acionamento` |
| 2.5.2 | A | `2-5-2-pointer-cancellation` | `2-5-2-cancelamento-de-acionamento` |
| 2.5.3 | A | `2-5-3-label-in-name` | `2-5-3-rotulo-em-nome` |
| 2.5.4 | A | `2-5-4-motion-actuation` | `2-5-4-atuacao-por-movimento` ⚠️ |
| 2.5.5 | AAA | `2-5-5-target-size-enhanced` | `2-5-5-tamanho-do-alvo-melhorado` |
| 2.5.6 | AAA | `2-5-6-concurrent-input-mechanisms` | `2-5-6-mecanismos-de-entrada-simultaneos` |
| 2.5.7 | AA | `2-5-7-dragging-movements` | `2-5-7-movimentos-de-arrastar` |
| 2.5.8 | AA | `2-5-8-target-size-minimum` | `2-5-8-tamanho-do-alvo-minimo` |
| 3.1.1 | A | `3-1-1-language-of-page` | `3-1-1-idioma-da-pagina` |
| 3.1.2 | AA | `3-1-2-language-of-parts` | `3-1-2-idioma-das-partes` |
| 3.1.3 | AAA | `3-1-3-unusual-words` | `3-1-3-palavras-incomuns` |
| 3.1.4 | AAA | `3-1-4-abbreviations` | `3-1-4-abreviaturas` |
| 3.1.5 | AAA | `3-1-5-reading-level` | `3-1-5-nivel-de-leitura` |
| 3.1.6 | AAA | `3-1-6-pronunciation` | `3-1-6-pronuncia` |
| 3.2.1 | A | `3-2-1-on-focus` | `3-2-1-em-foco` |
| 3.2.2 | A | `3-2-2-on-input` | `3-2-2-em-entrada` |
| 3.2.3 | AA | `3-2-3-consistent-navigation` | `3-2-3-navegacao-consistente` |
| 3.2.4 | AA | `3-2-4-consistent-identification` | `3-2-4-identificacao-consistente` |
| 3.2.5 | AAA | `3-2-5-change-on-request` | `3-2-5-mudanca-mediante-solicitacao` |
| 3.2.6 | A | `3-2-6-consistent-help` | `3-2-6-ajuda-consistente` |
| 3.3.1 | A | `3-3-1-error-identification` | `3-3-1-identificacao-do-erro` |
| 3.3.2 | A | `3-3-2-labels-or-instructions` | `3-3-2-rotulos-ou-instrucoes` |
| 3.3.3 | AA | `3-3-3-error-suggestion` | `3-3-3-sugestao-de-erro` |
| 3.3.4 | AA | `3-3-4-error-prevention-legal-financial-data` | `3-3-4-prevencao-de-erros-legais-financeiros-de-dados` |
| 3.3.5 | AAA | `3-3-5-help` | `3-3-5-ajuda` |
| 3.3.6 | AAA | `3-3-6-error-prevention-all` | `3-3-6-prevencao-de-erros-todos` |
| 3.3.7 | A | `3-3-7-redundant-entry` | `3-3-7-entrada-redundante` |
| 3.3.8 | AA | `3-3-8-accessible-authentication-minimum` | `3-3-8-autenticacao-acessivel-minimo` |
| 3.3.9 | AAA | `3-3-9-accessible-authentication-enhanced` | `3-3-9-autenticacao-acessivel-melhorado` |
| 4.1.1 | removido | `4-1-1-parsing` | `4-1-1-analise` |
| 4.1.2 | A | `4-1-2-name-role-value` | `4-1-2-nome-funcao-valor` |
| 4.1.3 | AA | `4-1-3-status-messages` | `4-1-3-mensagens-de-status` |

⚠️ 2.5.4: o sumário da tradução diz "Atuação por Movimento", e um trecho diz "Atuação em
Movimento". Usei "por", que é o que o sumário oficial traz literalmente; não consegui ler o
título no corpo da página. Se você preferir conferir antes do slug ir ao ar, é só abrir a
seção 2.5 da tradução.

Nomes e níveis vieram da tradução autorizada (`w3.org/Translations/WCAG22-pt-BR/`), lida em
parte literalmente e em parte por resumo. **O passo 2 confere os 87 contra a fonte**
antes de qualquer coisa ir ao ar.

## 2. Títulos e descrições (o `portfolio-content` escreve, aqui é só o padrão)

Sufixo ` · Marcel Corradi` (17 caracteres), sem travessão, títulos únicos nos dois idiomas.

| Página | Padrão do título (parte da página) | Exemplo | H1 |
|---|---|---|---|
| Hub EN | WCAG 2.2 checklist and quick reference | (38 + 17 = 55) | WCAG 2.2 checklist |
| Hub PT | Checklist WCAG 2.2 em português | (31 + 17 = 48) | Checklist WCAG 2.2 |
| Critério EN | `WCAG <n> <nome oficial>: how to meet and test it` | WCAG 1.4.3 Contrast (Minimum): how to meet and test it | `1.4.3 Contrast (Minimum)` |
| Critério PT | `WCAG <n> <nome oficial PT>: como atender e testar` | WCAG 1.4.3 Contraste (Mínimo): como atender e testar | `1.4.3 Contraste (Mínimo)` |

- **"WCAG" + número + nome oficial vêm primeiro**: é a parte que precisa sobreviver ao
  corte do Google (~600 px). O complemento ("how to meet and test it") é a promessa da
  página e a cauda longa. Nos nomes longos (1.2.3, 1.4.7, 3.3.4) o complemento e o sufixo
  são cortados no resultado, e isso é aceitável (mesma regra da tabela principal).
- **Descrição (140 a 160):** o que o critério exige em uma frase, para quem é, e o que a
  página entrega (como testar, falhas comuns, exemplo que passa e que falha). Nível no fim.
- **4.1.1:** título "WCAG 4.1.1 Parsing, removed in WCAG 2.2" / "WCAG 4.1.1 Análise,
  removido na WCAG 2.2". É uma busca real (gente auditando com checklists antigos).

## 3. Schema (JSON-LD)

Segue `references/structured-data.md`: só o que está visível na página.

- **Hub:** `CollectionPage` (`@id` `…/tools/wcag#page`, `inLanguage`, `isPartOf` o WebSite)
  com `mainEntity` = `ItemList` dos critérios **que têm página** (`ListItem` com `url` e
  `name`). `BreadcrumbList` Ferramentas → WCAG 2.2, porque o breadcrumb fica visível.
- **Critério:** `TechArticle` (`headline` = H1, `description`, `inLanguage`, `author` e
  `publisher` = `#person`, `isPartOf` = o hub, `isBasedOn` = `https://www.w3.org/TR/WCAG22/`,
  que fica visível na linha de crédito, `dateModified` = `WCAG_UPDATED`) + `BreadcrumbList`
  Ferramentas → WCAG 2.2 → critério (breadcrumb visível, planejado no design).
- Nada de `FAQPage` nem `HowTo` (ver "Not for this site").

## 4. Sitemap, llms.txt, indexação

- Hub prioridade `0.8`, critérios `0.6`, `lastmod` = `WCAG_UPDATED`.
- **Só entra uma página de critério quando o texto dela existe nos dois idiomas** (`hasCopy`).
  174 páginas finas seriam um sinal ruim de qualidade para o Google: melhor 6 páginas
  completas do que 87 vazias. Os cards sem página ainda apontam para o W3C.
- `llms.txt`: uma seção "WCAG 2.2 reference" com o hub e os critérios publicados, e o
  equivalente em "Em português".
- A barra de filtros escreve na query (`?level=AA&role=design`); o canonical continua sendo o
  hub, sem query. Os 87 cards estão no HTML estático; o filtro só esconde no navegador.

## 5. Fora do site (só o Marcel faz)

- Pedir indexação do hub e dos primeiros critérios no Search Console.
- Post no LinkedIn no lançamento (link para o hub PT e o EN).
- Opcional: sugerir o hub em listas de recursos de acessibilidade (por exemplo, listas
  "awesome-a11y" no GitHub). Links de volta são o que mais pesa contra os domínios antigos.

## O que precisa de aprovação

1. O padrão de URL (hub + `<n-n-n>-<slug>`), e os slugs da tabela.
2. Os padrões de título.
3. Publicar critério a critério (só com texto completo), em vez de todos de uma vez.
