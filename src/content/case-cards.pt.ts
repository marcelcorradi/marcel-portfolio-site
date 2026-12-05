/**
 * The Home's cards in Brazilian Portuguese: only the words. Name, logo and
 * slug come from case-cards.ts, keyed by the English slug. The tag rules there
 * apply here too, with the same closed vocabulary in Portuguese:
 *
 *   Accessibility → Acessibilidade   Governance → Governança
 *   Multi-brand → Multimarca         Components → Componentes
 *   Loyalty → Fidelidade             AI → IA
 *   Chrome Extension → Extensão do Chrome   Figma Plugin → Plugin do Figma
 *
 * Kept in English, as Brazilian teams say them: Design Tokens, Design Ops,
 * B2B, Enterprise, E-commerce, Web App, Design-to-Code, Starter Kit.
 */
export const caseCardsPt: Record<
  string,
  { role: string; description: string; tags: string[] }
> = {
  "onfly-design-system": {
    role: "Senior Product Designer",
    description:
      "Um design system construído de ponta a ponta e adotado por 5 designers e cerca de 40 desenvolvedores. 611 tokens, 143 componentes e agentes de IA que mantêm design e código em sincronia.",
    tags: ["Design Tokens", "Design Ops", "Acessibilidade", "IA", "B2B"],
  },
  "whirlpool-design-system": {
    role: "via Môre",
    description:
      "Uma base global de tokens construída por baixo de bibliotecas de design já em uso. 1.139 tokens em 7 marcas na web e 4 no mobile, com todas as marcas usando os mesmos tokens com os mesmos nomes.",
    tags: ["Design Tokens", "Governança", "Multimarca", "Enterprise"],
  },
  "esfera-design-system": {
    role: "via Rethink",
    description:
      "Um design system extraído de fluxos reais: jornadas piloto redesenhadas, aprovadas com stakeholders e depois transformadas em tokens e componentes. 59 componentes, 443 variantes, 224 tokens.",
    tags: ["Design Tokens", "Componentes", "E-commerce", "Fidelidade"],
  },
  "design-audit": {
    role: "Chrome Web Store",
    description:
      "Uma extensão de navegador que audita o design de qualquer site: design tokens, cor, tipografia, grid, espaçamento e acessibilidade pela WCAG. Concebida, desenhada e construída de ponta a ponta.",
    tags: ["Acessibilidade", "Design Tokens", "Extensão do Chrome"],
  },
  "atomic-colors": {
    role: "atomicolors.com",
    description:
      "Um gerador de escalas de cor e paletas para interfaces e design systems. Feito por mim, do design ao código.",
    tags: ["Design Tokens", "Acessibilidade", "Web App"],
  },
  "spec-forge": {
    role: "Figma Community",
    description:
      "Um plugin do Figma que preserva o contexto dos design tokens em fluxos de design para código assistidos por IA.",
    tags: ["Design Tokens", "Design-to-Code", "Plugin do Figma"],
  },
  "radar-do-scoop": {
    role: "radardoscoop.com",
    description:
      "Um site brasileiro que confere preços de suplementos todos os dias e separa o desconto real do falso. Bot, site e pipeline de dados, construídos de ponta a ponta.",
    tags: ["Acessibilidade", "Web App", "E-commerce"],
  },
  "portfolio-kit": {
    role: "GitHub",
    description:
      "A base e as skills do Claude Code com que este site foi construído, transformadas num kit gratuito que entrevista você e constrói o seu portfólio junto com você.",
    tags: ["Design Tokens", "Design-to-Code", "Starter Kit"],
  },
}
