import type { CopyTable } from "../types"

/**
 * Princípio 4, Robusto. Mesmo conteúdo de en/robust.ts, escrito em português.
 * Os títulos são os nomes oficiais da tradução autorizada do W3C (pt-BR, 2025).
 */
export const robust: CopyTable = {
  "4.1.1": {
    title: "Análise",
    seoTitle: "WCAG 4.1.1 Análise, removido na WCAG 2.2",
    summary:
      "O critério Análise foi removido na WCAG 2.2 e conta como sempre atendido para HTML na 2.0 e 2.1. Navegador e tecnologia assistiva já corrigem erros de marcação.",
    plain: [
      "O 4.1.1 pedia marcação bem formada: tags de abertura e fechamento completas, aninhamento correto, sem atributos duplicados, ids únicos. Ele existia porque a tecnologia assistiva antiga lia o HTML por conta própria e quebrava com erros.",
      "Hoje o navegador monta a árvore de acessibilidade e corrige a marcação de forma consistente, então o W3C removeu o critério na WCAG 2.2 e o marcou como sempre atendido na 2.0 e na 2.1. Os problemas que ainda importam, como ids duplicados que quebram rótulos, são cobertos pelo 1.3.1 e pelo 4.1.2.",
    ],
    helps: "Ninguém diretamente. O que ele protegia agora está no 1.3.1 e no 4.1.2.",
    meet: {
      dev: [
        "Tire o 4.1.1 do checklist de auditoria se você testa pela WCAG 2.2.",
        "Mantenha únicos os ids referenciados por rótulos e ARIA, o que o 4.1.2 continua exigindo.",
      ],
    },
    test: ["Não há o que testar no 4.1.1. Teste os ids referenciados pelo 4.1.2 e a estrutura pelo 1.3.1."],
    fails: ["Relatórios de auditoria que ainda reprovam páginas no 4.1.1 por erros de validador sem impacto para ninguém."],
  },

  "4.1.2": {
    title: "Nome, Função, Valor",
    summary:
      "Todo componente de interface expõe à tecnologia assistiva o seu nome, o seu papel e o estado ou valor atual, e anuncia as mudanças quando elas acontecem.",
    plain: [
      "O leitor de tela precisa saber o que é cada controle (botão, checkbox, aba), como ele se chama (\"Salvar\") e em que estado está (marcado, expandido, selecionado). Os elementos nativos do HTML entregam tudo isso. Widgets próprios precisam acrescentar com ARIA.",
    ],
    helps: "Quem usa leitor de tela, quem usa controle por voz e quem usa acionadores.",
    meet: {
      dev: [
        "Use elementos nativos sempre que der: button, input, select, details.",
        "Em widgets próprios, siga as ARIA Authoring Practices: papel, nome acessível e estados como aria-expanded, aria-checked, aria-selected.",
        "Atualize esses estados no código quando eles mudam.",
      ],
    },
    test: [
      "Inspecione cada controle próprio na árvore de acessibilidade do navegador: papel, nome e estado corretos?",
      "Use um leitor de tela em toggles, abas, menus e diálogos: as mudanças de estado são anunciadas?",
      "Rode o axe ou o Design Audit, que checam várias regras de ARIA e de nome.",
    ],
    fails: [
      "Uma div estilizada como toggle sem papel e sem estado de marcado.",
      "Um acordeão que nunca atualiza o aria-expanded.",
      "Botões com ícone e sem nome acessível.",
    ],
  },

  "4.1.3": {
    title: "Mensagens de Status",
    summary:
      "Mensagens de status, como \"salvo\", \"3 resultados\" ou \"adicionado ao carrinho\", são anunciadas pelo leitor de tela sem mover o foco, com live regions.",
    plain: [
      "Quando algo se atualiza na tela sem recarregar a página, quem enxerga vê. Quem usa leitor de tela não ouve nada, a não ser que a mensagem esteja numa live region (role=\"status\", role=\"alert\" ou aria-live).",
    ],
    helps: "Quem usa leitor de tela e pessoas com deficiência cognitiva que precisam de confirmação.",
    meet: {
      dev: [
        "Coloque o texto de status num contêiner com role=\"status\" (educado) ou role=\"alert\" (urgente) que já esteja na página antes da mensagem chegar.",
        "Deixe o foco onde está: mensagens de status não devem roubar o foco.",
      ],
    },
    test: ["Com o leitor de tela ligado, faça buscas, salve e use o carrinho: o resultado é anunciado?"],
    fails: [
      "Um toast de \"Copiado\" que o leitor de tela nunca ouve.",
      "Contagens de resultados de busca que mudam em silêncio.",
    ],
  },
}
