# Versão PT-BR: slugs, SEO e decisões para revisar

Feito em 2026-12-05, numa sessão sem perguntas (Marcel pediu para eu fazer tudo e ele
revisar depois). **Tudo aqui é proposta até o Marcel aprovar no PR.** Os slugs viram URLs
congeladas assim que forem ao ar, então são o item mais importante desta revisão.

## 1. URLs (src/i18n/slugs.ts)

| Inglês | Português | Por quê |
|---|---|---|
| `/` | `/pt/` | Com barra no fim de propósito: o arquivo é `pt/index.html`, ao lado da pasta `pt/`, e o GitHub Pages serve `/pt/` com certeza (e redireciona `/pt` para lá). Um `pt.html` ao lado da pasta poderia virar redirect + 404. |
| `/tools` | `/pt/ferramentas` | |
| `/services` | `/pt/servicos` | Sem acento em URL. |
| `/services/ai-ready-design-systems` | `/pt/servicos/design-system-para-ia` | "design system para IA" é como se busca; "pronto para IA" ficou longo. |
| `/services/design-tokens-component-libraries` | `/pt/servicos/design-tokens-e-bibliotecas-de-componentes` | Mesmo termo do inglês, como o mercado fala. |
| `/services/design-system-consulting` | `/pt/servicos/consultoria-de-design-system` | "consultoria de design system" é a busca de contratação. |
| `/services/product-design-ai-prototyping` | `/pt/servicos/product-design-e-prototipos-com-ia` | |
| `/cases/<slug>` | `/pt/cases/<mesmo slug>` | Os 8 slugs de case são nomes de cliente ou produto + "design system", que é como se busca em português também. "cases" é como o mercado BR chama. Dá para traduzir algum no `CASE_SLUG_PT` se você quiser. |
| `/design-audit/privacy` | (sem versão PT) | Página legal da Chrome Web Store; fica só em inglês. |

## 2. Títulos de SEO em português

Miram o que times brasileiros buscam, não a tradução literal. Formato: `<título> · Marcel Corradi`.

| Página | Título PT |
|---|---|
| Home | Product Designer especialista em Design Systems |
| Ferramentas | Ferramentas gratuitas para design systems |
| Serviços (hub) | Serviços de design system e product design |
| IA | Design system para IA e agentes de código |
| Tokens | Design tokens e bibliotecas de componentes |
| Consultoria | Consultoria e auditoria de design system |
| Product design | Product design e protótipos em código com IA |
| Onfly | Design system da Onfly, viagens corporativas B2B |
| Whirlpool | Design system multimarca da Whirlpool |
| Esfera | Design system da Esfera, fidelidade do Santander |
| Design Audit | Design Audit, extensão que audita interfaces |
| Atomic Colors | Atomic Colors, gerador de paletas semânticas |
| Spec Forge | Spec Forge, plugin do Figma que gera specs para IA |
| Portfolio Kit | Portfolio Kit, portfólio grátis com Claude Code |
| Radar do Scoop | Radar do Scoop, monitor de preço de suplementos |

## 3. Decisões que tomei sozinho (revise)

**Texto**
- Rótulos da nav: Início, Trabalhos, Serviços, Ferramentas, Sobre, Contato. "My tools" virou "Ferramentas" (o "minhas" soava estranho na pílula).
- Formatos dos serviços: **Consultoria** e **Mão na massa** (de Advisory e Hands-on).
- "Self-published" virou "Projeto próprio"; "Free on GitHub", "Grátis no GitHub".
- Tags traduzidas: Acessibilidade, Governança, Multimarca, Multiplataforma, Componentes, Fidelidade, IA, Produto, Publicado, Extensão do Chrome, Plugin do Figma. Ficaram em inglês: Design Tokens, Design Ops, Design Systems, B2B, Enterprise, E-commerce, Web App, Design-to-Code, Starter Kit, Open Source, Plugin.
- **Gênero de colegas sem nome.** Onde o inglês não diz o gênero, usei construções neutras: "quem me liderava" (Esfera), "uma pessoa especialista em design ops" (Esfera), "a liderança de produto" (Whirlpool), "a liderança de design" (Onfly), "CEO, CTO e diretoria de produto" (Onfly). Onde o inglês diz "he" (o especialista em design ops da Whirlpool, o desenvolvedor da Esfera), usei o masculino. "Outro product designer" (Esfera) ficou no masculino genérico: troque se for uma mulher.
- O corpo do email de projeto (mailto) está em português nas páginas PT ("Oi, Marcel, / Empresa: / ...").
- O resto segue o guia em `.claude/skills/portfolio-content/references/pt-br-guide.md`. Leia os cases com atenção ao tom: é a sua voz em português, e só você sabe se soa como você.

**Design** (para o portfolio-design revisar)
- O seletor de idioma é um link "PT" (ou "EN") na pílula da nav, ao lado do botão de tema, em fonte mono como os rótulos técnicos. No mobile, uma linha "Idioma" acima de "Tema", no Sheet.
- Sem redirecionamento automático pelo idioma do navegador: atrapalha crawler e recrutador. O visitante cai no idioma que a URL diz.

**SEO**
- hreflang `en`, `pt-BR` e `x-default` (inglês) em cada par, no `<head>` e no sitemap.
- O `llms.txt` ganhou uma seção "Em português" com os links PT.
- O JSON-LD de cada página PT está em português, com `inLanguage`. O `Person` e o `WebSite` mantêm o mesmo `@id` nos dois idiomas.

**Fora do escopo, de propósito**
- WhatsApp continua fora do site (decisão de 2026-12-05). A ideia de um número de WhatsApp Business na fase PT fica para você decidir.
- A política de privacidade do Design Audit fica só em inglês.

## 4. Como a manutenção funciona

O build quebra se:
- um texto em inglês mudar sem o português ser atualizado (`scripts/check-i18n.mjs` compara um hash de cada fonte com `scripts/i18n-sources.json`);
- um case não tiver versão em `src/content/cases/pt/`;
- uma âncora de figura não bater com o texto em qualquer um dos idiomas (`scripts/check-anchors.mjs`);
- faltar uma chave de interface em `src/i18n/messages/pt.ts` (TypeScript);
- os serviços em português não espelharem os em inglês (`services.ts`, na carga do módulo).

Ou seja: se você editar o inglês sem mim, o deploy trava até o português ser atualizado. Me peça para "atualizar o PT" e eu faço as duas coisas e carimbo (`node scripts/check-i18n.mjs --stamp <arquivo>`).
