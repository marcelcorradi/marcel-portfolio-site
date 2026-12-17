import type { CopyTable } from "../types"

/**
 * Princípio 3, Compreensível. Mesmo conteúdo de en/understandable.ts, escrito em português.
 * Os títulos são os nomes oficiais da tradução autorizada do W3C (pt-BR, 2025).
 */
export const understandable: CopyTable = {
  "3.1.1": {
    title: "Idioma da Página",
    summary:
      "Cada página declara o idioma principal no código, com o atributo lang, para o leitor de tela pronunciar certo e o navegador conseguir traduzir e hifenizar.",
    plain: [
      "O leitor de tela escolhe a voz e as regras de pronúncia pelo idioma da página. Sem ele, um texto em português lido com regras do inglês fica quase incompreensível.",
    ],
    helps: "Quem usa leitor de tela, quem usa tradutor, e pessoas com dificuldade de leitura.",
    meet: {
      dev: [
        "Defina o lang no elemento html com um código válido: pt-BR, en, es.",
        "Em single page apps com vários idiomas, atualize o lang quando o idioma muda.",
      ],
    },
    test: [
      "Confira se o elemento html tem um lang que bate com o conteúdo.",
      "Rode o axe ou o Design Audit para pegar lang ausente ou inválido.",
    ],
    fails: ["Um site brasileiro com lang=\"en\" que sobrou do template."],
  },

  "3.1.2": {
    title: "Idioma das Partes",
    summary:
      "Trechos num idioma diferente do da página são marcados com o próprio atributo lang, para o leitor de tela trocar a pronúncia nessas palavras.",
    plain: [
      "Uma citação em francês numa página em português, ou uma frase inteira em inglês no meio do texto, deve levar o idioma na marcação. Nomes próprios, termos técnicos e palavras já incorporadas à língua são exceção.",
    ],
    helps: "Quem usa leitor de tela e quem usa tradutor.",
    meet: {
      content: ["Sinalize citações e trechos em outro idioma ao escrever."],
      dev: ["Coloque esses trechos num elemento com lang, por exemplo <span lang=\"fr\">."],
    },
    test: [
      "Ache os trechos em outros idiomas e confira o atributo lang de cada um.",
      "Rode o axe ou o Design Audit para pegar valores de lang inválidos.",
    ],
    fails: ["Um seletor de idioma com \"English\" e \"Español\" sem lang em cada opção."],
  },

  "3.1.3": {
    title: "Palavras Incomuns",
    summary:
      "No nível AAA, há um jeito de achar o significado de jargões, expressões e palavras usadas de modo incomum, como glossário, definição no texto ou termo com link.",
    plain: [
      "Vocabulário especializado e expressões figuradas travam o entendimento de muita gente. Dê as definições: no texto, num glossário ou por links.",
    ],
    helps: "Pessoas com deficiência cognitiva e de aprendizagem, e quem lê numa segunda língua.",
    meet: { content: ["Defina os termos técnicos no primeiro uso e mantenha um glossário para os recorrentes."] },
    test: ["Procure jargões e expressões e confira se cada um tem definição disponível."],
    fails: ["Uma página de plano de saúde cheia de termos sem explicação, como coparticipação."],
  },

  "3.1.4": {
    title: "Abreviaturas",
    summary:
      "No nível AAA, a forma por extenso ou o significado de abreviaturas e siglas fica disponível, escrito no primeiro uso, num glossário ou na marcação.",
    plain: [
      "Siglas óbvias para o time costumam ser opacas para quem lê, e o leitor de tela pode soletrar ou pronunciar errado. Escreva por extenso.",
    ],
    helps: "Pessoas com deficiência cognitiva e quem usa leitor de tela.",
    meet: { content: ["Escreva a forma completa no primeiro uso: \"Diretrizes de Acessibilidade para Conteúdo Web (WCAG)\"."] },
    test: ["Ache as abreviaturas e confira se o significado está disponível."],
    fails: ["Siglas internas em textos de ajuda para clientes."],
  },

  "3.1.5": {
    title: "Nível de Leitura",
    summary:
      "No nível AAA, quando o texto exige mais que a leitura do ensino fundamental, há uma versão mais simples ou conteúdo de apoio, como um resumo ou imagens.",
    plain: [
      "Frases complexas e vocabulário denso afastam muitos leitores. Escreva de forma simples e, quando o texto precisa continuar complexo, acrescente um resumo, ilustrações ou uma versão em linguagem simples.",
    ],
    helps: "Pessoas com deficiência cognitiva e de aprendizagem, e quem lê numa segunda língua.",
    meet: { content: ["Use frases curtas, palavras comuns e voz ativa, e inclua um resumo simples nas páginas complexas."] },
    test: ["Rode uma checagem de legibilidade e veja se as páginas complexas têm um resumo simples."],
    fails: ["Termos e condições sem nenhum resumo em linguagem simples."],
  },

  "3.1.6": {
    title: "Pronúncia",
    summary:
      "No nível AAA, há um jeito de saber como uma palavra se pronuncia sempre que o sentido fica ambíguo sem isso, como em palavras homógrafas ou em nomes.",
    plain: [
      "Algumas palavras mudam de sentido com a pronúncia, como \"colher\" (verbo) e \"colher\" (talher). Onde isso importa, dê a pronúncia no texto, num glossário ou em áudio.",
    ],
    helps: "Pessoas com dificuldade de leitura e quem usa leitor de tela.",
    meet: { content: ["Inclua a pronúncia de palavras e nomes ambíguos onde o sentido depende dela."] },
    test: ["Ache palavras cujo sentido depende da pronúncia e confira se ela é informada."],
    fails: ["Um termo ambíguo numa instrução médica sem guia de pronúncia."],
  },

  "3.2.1": {
    title: "Em Foco",
    summary:
      "Mover o foco para um elemento nunca dispara sozinho uma mudança de contexto, como abrir uma nova janela, enviar um formulário ou pular para outra página.",
    plain: [
      "O foco é como quem usa teclado explora a página. Se passar com Tab por um campo envia o formulário ou abre um popup, a pessoa não consegue nem olhar em volta sem as coisas mudarem.",
    ],
    helps: "Quem usa teclado, quem usa leitor de tela e pessoas com deficiência cognitiva.",
    meet: {
      dev: ["Não dispare navegação, envio ou novas janelas em eventos de foco."],
      design: ["Mudanças de contexto acontecem com uma ação explícita, como apertar um botão."],
    },
    test: ["Passe com Tab por todos os controles: algo muda de contexto só por receber foco?"],
    fails: ["Um select que navega assim que recebe foco."],
  },

  "3.2.2": {
    title: "Em Entrada",
    summary:
      "Mudar uma configuração, como escolher uma opção ou marcar um checkbox, não muda o contexto automaticamente, a não ser que a pessoa tenha sido avisada antes.",
    plain: [
      "Escolher uma opção num dropdown não deveria enviar o formulário nem carregar outra página sozinho. Use um botão explícito, ou avise antes que isso vai acontecer.",
    ],
    helps: "Quem usa leitor de tela, quem usa teclado e pessoas com deficiência cognitiva.",
    meet: {
      design: ["Inclua um botão Ir ou Aplicar em vez de agir na mudança."],
      dev: ["Evite navegar ou enviar a partir de eventos de change."],
    },
    test: ["Mude cada controle do formulário e observe: navegação, envio ou pulos de foco inesperados?"],
    fails: ["Um dropdown de país que recarrega a página ao mudar."],
  },

  "3.2.3": {
    title: "Navegação Consistente",
    summary:
      "A navegação que se repete entre páginas fica sempre na mesma ordem relativa, para a pessoa aprender onde as coisas estão uma vez e poder contar com isso.",
    plain: [
      "Menus e links repetidos devem manter a ordem de uma página para outra. Itens podem entrar ou sair, mas os que ficam não devem trocar de lugar.",
    ],
    helps: "Pessoas com deficiência cognitiva, pessoas com baixa visão que usam ampliação e quem usa leitor de tela.",
    meet: { design: ["Construa a navegação como um componente compartilhado, para a ordem não ter como variar."] },
    test: ["Compare a navegação em várias páginas e confira se a ordem é a mesma."],
    fails: ["Um rodapé cujos links mudam de ordem de página para página."],
  },

  "3.2.4": {
    title: "Identificação Consistente",
    summary:
      "Componentes com a mesma função são identificados do mesmo jeito em todo o site, com os mesmos rótulos, ícones e nomes, para a pessoa reconhecê-los sempre.",
    plain: [
      "Se um ícone de busca se chama \"Buscar\" numa página, ele não deve virar \"Procurar\" em outra. Mesma função, mesmo nome e mesmo ícone.",
    ],
    helps: "Pessoas com deficiência cognitiva e quem usa leitor de tela.",
    meet: {
      design: ["Mantenha ícones e rótulos no design system e reutilize, em vez de redesenhar."],
      content: ["Mantenha uma lista de termos para as ações que se repetem."],
    },
    test: ["Compare as funções repetidas entre páginas: mesmo rótulo, mesmo ícone, mesmo nome acessível?"],
    fails: ["\"Salvar\", \"Enviar\" e \"Concluir\" usados para a mesma ação em telas diferentes."],
  },

  "3.2.5": {
    title: "Mudança Mediante Solicitação",
    summary:
      "No nível AAA, mudanças de contexto só acontecem quando a pessoa pede, ou há um jeito de desligar as automáticas, como redirecionamentos e janelas novas.",
    plain: [
      "A versão rígida do 3.2.1 e do 3.2.2: nada de redirecionamento, popup, janela nova ou conteúdo que avança sozinho sem a pessoa pedir.",
    ],
    helps: "Pessoas com deficiência cognitiva e quem usa leitor de tela.",
    meet: {
      design: ["Deixe a própria pessoa disparar cada mudança de contexto."],
      dev: ["Evite redirecionamentos por tempo e janelas novas sem aviso."],
    },
    test: ["Procure redirecionamentos automáticos, popups e janelas novas."],
    fails: ["Uma página que redireciona depois de 5 segundos."],
  },

  "3.2.6": {
    title: "Ajuda Consistente",
    summary:
      "Quando uma ajuda, como contato, chat ou FAQ, aparece em várias páginas, ela fica no mesmo lugar relativo em todas, para a pessoa achar quando estiver travada.",
    plain: [
      "Novo na WCAG 2.2. Você não é obrigado a oferecer ajuda, mas se as páginas repetem um mecanismo de ajuda (contato, formulário de contato, chat, link para página de ajuda), mantenha na mesma ordem em relação ao resto do conteúdo.",
    ],
    helps: "Pessoas com deficiência cognitiva que precisam de ajuda para concluir uma tarefa.",
    meet: { design: ["Coloque a ajuda num lugar fixo do layout, como o cabeçalho ou o rodapé, em todas as páginas."] },
    test: ["Confira se links e widgets de ajuda aparecem no mesmo lugar relativo entre as páginas."],
    fails: ["Um link de suporte no cabeçalho em algumas páginas e no rodapé em outras."],
  },

  "3.3.1": {
    title: "Identificação do Erro",
    summary:
      "Quando um erro de preenchimento é detectado automaticamente, o campo com problema é identificado e o erro é descrito para a pessoa em texto, não só com cor.",
    plain: [
      "Borda vermelha não basta. Diga qual campo tem problema e qual é o problema, em texto, perto do campo, e garanta que o leitor de tela ouça.",
    ],
    helps: "Quem usa leitor de tela, pessoas com daltonismo e pessoas com deficiência cognitiva.",
    meet: {
      design: ["Desenhe os estados de erro com ícone e mensagem, não só com cor."],
      dev: [
        "Ligue a mensagem ao campo com aria-describedby e defina aria-invalid=\"true\".",
        "No envio, mova o foco para o primeiro erro ou para um resumo de erros.",
      ],
      content: ["Escreva mensagens que nomeiam o campo e o problema."],
    },
    test: ["Envie formulários com erros e confira se cada erro é descrito em texto e anunciado."],
    fails: ["Um formulário que só deixa os campos vermelhos, sem mensagem."],
  },

  "3.3.2": {
    title: "Rótulos ou Instruções",
    summary:
      "Campos que pedem dados têm rótulos ou instruções, incluindo se são obrigatórios e qual o formato, para a pessoa saber o que preencher antes de errar.",
    plain: [
      "Todo campo precisa de um rótulo visível, e de instruções quando o formato esperado não é óbvio: datas, senhas, telefones. Placeholder que some ao digitar não é rótulo.",
    ],
    helps: "Todo mundo, e principalmente quem usa leitor de tela e pessoas com deficiência cognitiva.",
    meet: {
      design: ["Mantenha os rótulos visíveis acima ou ao lado dos campos, e mostre a dica de formato antes do preenchimento."],
      content: ["Informe o formato e se o campo é obrigatório."],
    },
    test: [
      "Confira se cada campo tem rótulo visível e as instruções necessárias.",
      "Rode o axe ou o Design Audit para pegar campos com vários rótulos conflitantes.",
    ],
    fails: ["Campos só com placeholder, que perdem o rótulo quando você digita."],
  },

  "3.3.3": {
    title: "Sugestão de Erro",
    summary:
      "Quando um erro é detectado e a correção é conhecida, a sugestão aparece para a pessoa, a não ser que isso coloque em risco a segurança ou o propósito.",
    plain: [
      "Não diga só \"data inválida\". Diga \"digite a data como DD/MM/AAAA\". Se você sabe como corrigir, conte para a pessoa.",
    ],
    helps: "Pessoas com deficiência cognitiva e todo mundo que preenche um formulário.",
    meet: {
      content: ["Escreva os erros como instruções: o que é esperado, com um exemplo."],
      dev: ["Gere mensagens específicas para cada regra de validação, não um erro genérico."],
    },
    test: ["Dispare cada erro de validação e confira se a mensagem diz como corrigir."],
    fails: ["\"Entrada inválida\" para todo tipo de erro."],
  },

  "3.3.4": {
    title: "Prevenção de erros (legais, financeiros, de dados)",
    summary:
      "Em compromissos legais, pagamentos e mudanças nos dados da pessoa, o envio pode ser desfeito, é checado contra erros, ou é revisado e confirmado antes de ir.",
    plain: [
      "Quando um erro custa dinheiro ou tem peso legal, vale uma de três proteções: a ação pode ser desfeita, os dados são checados e a pessoa pode corrigir, ou há uma etapa de revisão para confirmar antes de enviar.",
    ],
    helps: "Pessoas com deficiência cognitiva e motora, e qualquer pessoa que digita errado.",
    meet: {
      design: ["Inclua uma etapa de revisão antes de pagamentos e contratos, e desfazer nas exclusões."],
      dev: ["Valide antes do envio final e mantenha os dados editáveis na tela de revisão."],
    },
    test: ["Percorra os fluxos de pagamento, reserva e exclusão: há revisão, checagem ou desfazer?"],
    fails: ["Uma compra em um clique sem confirmação e sem cancelamento."],
  },

  "3.3.5": {
    title: "Ajuda",
    summary:
      "No nível AAA, há ajuda contextual onde a pessoa preenche informações, como dicas, exemplos ou um link para uma explicação do que o campo pede.",
    plain: [
      "Onde um formulário pede algo que precisa de explicação, dê a ajuda ali mesmo: uma dica, um exemplo ou uma explicação com link a partir do campo.",
    ],
    helps: "Pessoas com deficiência cognitiva e qualquer pessoa diante de um formulário desconhecido.",
    meet: {
      content: ["Escreva dicas de campo com exemplos."],
      design: ["Reserve espaço para texto de ajuda nos componentes de formulário."],
    },
    test: ["Confira se os campos complexos têm ajuda disponível no contexto."],
    fails: ["Um formulário de imposto sem explicação do que cada campo significa."],
  },

  "3.3.6": {
    title: "Prevenção de Erros (Todos)",
    summary:
      "No nível AAA, todo envio de informação pode ser desfeito, é checado contra erros de preenchimento, ou pode ser revisado e confirmado antes de ser final.",
    plain: ["A versão rígida do 3.3.4, estendida a todo formulário, não só aos legais, financeiros e de dados."],
    helps: "Pessoas com deficiência cognitiva e qualquer pessoa sujeita a erros de digitação.",
    meet: {
      design: ["Inclua revisão ou desfazer em todos os envios."],
      dev: ["Valide todos os formulários antes do envio final."],
    },
    test: ["Confira cada formulário: há revisão, checagem ou desfazer?"],
    fails: ["Um formulário de suporte que não dá para revisar antes de enviar."],
  },

  "3.3.7": {
    title: "Entrada Redundante",
    summary:
      "Informação que a pessoa já preencheu no mesmo processo é preenchida para ela ou oferecida para seleção, para ninguém ter de lembrar e digitar de novo.",
    plain: [
      "Novo na WCAG 2.2. Se um checkout pede o endereço de entrega e depois o de cobrança, ofereça \"igual ao de entrega\". Exceções: repetição essencial, como num jogo de memória, necessidade de segurança como confirmar senha, e dados que deixaram de valer.",
    ],
    helps: "Pessoas com deficiência cognitiva e de memória e pessoas com deficiência motora para quem digitar é difícil.",
    meet: {
      design: ["Ache as perguntas repetidas nos fluxos e desenhe opções \"igual a\" ou campos já preenchidos."],
      dev: ["Leve os dados de uma etapa para a outra e preencha."],
    },
    test: ["Percorra os processos de várias etapas e procure informação pedida duas vezes."],
    fails: ["Um checkout que pede o mesmo endereço duas vezes."],
  },

  "3.3.8": {
    title: "Autenticação Acessível (Mínimo)",
    summary:
      "O login não depende de teste cognitivo, como lembrar senha ou resolver um quebra-cabeça, a menos que haja alternativa ou ajuda, como um gerenciador de senhas.",
    plain: [
      "Novo na WCAG 2.2. Ter de lembrar, transcrever ou resolver algo para entrar é uma barreira. Passa se houver outro método, se o site aceitar ajuda (colar e gerenciadores de senha), ou se o teste for reconhecer objetos ou conteúdo da própria pessoa.",
    ],
    helps: "Pessoas com deficiência cognitiva, problemas de memória ou dislexia.",
    meet: {
      design: ["Ofereça passkeys, link mágico por email ou login com outra conta."],
      dev: [
        "Nunca bloqueie o colar em campos de senha e de código, e use os valores certos de autocomplete.",
        "Evite CAPTCHAs que exigem transcrever texto.",
      ],
    },
    test: ["Entre usando um gerenciador de senhas e colando: funciona? Algum quebra-cabeça é exigido sem alternativa?"],
    fails: ["Um campo de login que bloqueia colar, ou um CAPTCHA de texto sem alternativa."],
  },

  "3.3.9": {
    title: "Autenticação Acessível (Melhorado)",
    summary:
      "No nível AAA, o login não depende de nenhum teste cognitivo, nem de reconhecer objetos ou o próprio conteúdo, a não ser que exista um método alternativo.",
    plain: ["A versão rígida do 3.3.8: saem as exceções de reconhecer objetos e conteúdo pessoal."],
    helps: "Pessoas com deficiência cognitiva.",
    meet: {
      design: ["Prefira passkeys e links mágicos."],
      dev: ["Aceite gerenciadores de senha e evite desafios com imagens."],
    },
    test: ["Confira cada etapa do login: há teste de reconhecimento ou de memória sem alternativa?"],
    fails: ["\"Selecione todas as imagens com semáforos\" como único caminho."],
  },
}
