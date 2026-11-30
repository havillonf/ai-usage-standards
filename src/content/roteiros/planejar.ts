import {PERGUNTA_FERRAMENTA} from '../perguntas';
import type {Respostas, Roteiro} from '../tipos';

// Jornada "Planejar uma funcionalidade com especificação": o lado guiado dos
// artigos `especificacoes` e `testes-primeiro`. Os modelos ficam em
// src/data/templates.ts.

const grande = (r: Respostas) => r.tamanho === 'grande';

const FONTE_BOAS_PRATICAS = {
  titulo: 'Anthropic — Best practices for Claude Code',
  url: 'https://code.claude.com/docs/en/best-practices',
};
const FONTE_TESTES_HARDCODE = {
  titulo: 'Anthropic — Prompting best practices: Avoid focusing on passing tests and hardcoding',
  url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices',
};

const PROMPT_ENTREVISTA = `Quero construir <descrição curta da funcionalidade>.
Antes de qualquer código, me entreviste para fecharmos a especificação. Pergunte sobre:
- o objetivo e quem vai usar;
- o comportamento esperado, com exemplos concretos de entrada e saída;
- os casos de borda: vazio, limites, conflitos, permissões, datas e fuso horário;
- o que fica fora do escopo;
- como vamos verificar cada comportamento.
Faça uma pergunta por vez, com opções quando fizer sentido. Leia o código que precisar para fazer perguntas melhores. Não altere nenhum arquivo.
Quando as respostas fecharem, mostre um resumo das decisões e as perguntas que continuam abertas.`;

const PROMPT_ESCREVER_SPEC = `Com base na entrevista, escreva a especificação em SPEC.md seguindo o modelo abaixo.
- Um requisito por linha, com gatilho e condição explícitos, numerados REQ-01, REQ-02…
- Números em vez de adjetivos.
- Não acrescente requisitos que não discutimos. Se faltar uma decisão, registre como pergunta aberta.
Não implemente nada. Mostre a spec para eu revisar antes de salvar.

<cole aqui o modelo>`;

const PROMPT_REVISAO_SPEC = `Leia SPEC.md como alguém que vai implementá-la sem ter participado da conversa.
Liste só o que você teria que adivinhar: ambiguidades, casos de borda sem resposta, requisitos que não dá para verificar com um teste ou comando.
Não acrescente requisitos novos e não altere o arquivo.`;

const PROMPT_TAREFAS = `Leia SPEC.md e o código envolvido. Escreva TAREFAS.md seguindo o modelo abaixo:
- o desenho: arquivos que mudam, dados e interfaces;
- uma lista de tarefas pequenas, cada uma cabendo numa sessão, com os requisitos que atende e o comando que prova que terminou.
Não implemente nada. Mostre o arquivo para eu revisar.

<cole aqui o modelo>`;

const PROMPT_TESTES = `Leia SPEC.md. Escreva o plano de testes em TESTES.md seguindo o modelo abaixo: pelo menos um caso por requisito e um caso para cada linha das tabelas de entrada e saída.
Depois, escreva esses testes no projeto, seguindo os padrões de teste que já existem. Não implemente a funcionalidade.
Rode os testes novos e mostre que eles falham pelo motivo certo (a funcionalidade ainda não existe), e não por erro de sintaxe ou de import.

<cole aqui o modelo>`;

function promptImplementar(r: Respostas): string {
  const leitura = grande(r)
    ? 'Leia SPEC.md, TAREFAS.md e TESTES.md. Implemente só a próxima tarefa não marcada em TAREFAS.md.'
    : 'Leia SPEC.md e TESTES.md. Implemente a funcionalidade descrita.';
  const fim = grande(r)
    ? 'Ao terminar, marque a tarefa em TAREFAS.md, anote as decisões que tomou e pare.'
    : 'Ao terminar, liste as decisões que você tomou e que a spec não cobria.';
  return `${leitura}
- Faça os testes passarem sem alterá-los. Se achar que um teste está errado, pare e explique por quê, em vez de mudá-lo.
- Implemente a lógica geral, que funcione para todas as entradas válidas, e não só para os casos dos testes.
- Se encontrar uma ambiguidade que a spec não resolve, pare e pergunte.
- Rode o comando de verificação e mostre a saída.
${fim}`;
}

const PROMPT_REVISAO_FINAL = `Revise o diff contra SPEC.md. Para cada requisito, diga se foi atendido e mostre a evidência: o comando, o código de saída e o resultado.
Aponte só o que falta ou contradiz a spec. Não sugira funcionalidades novas.`;

export const planejar: Roteiro = {
  id: 'planejar',
  caminho: '/planejar',
  titulo: 'Planejar uma funcionalidade',
  descricao:
    'Transforme uma ideia numa especificação revisada, escreva os testes antes do código e implemente com o agente a partir da spec.',
  perguntas: [
    PERGUNTA_FERRAMENTA,
    {
      id: 'tamanho',
      texto: 'Qual é o tamanho do trabalho?',
      ajuda: 'Define o modelo de spec e se vale dividir o trabalho em tarefas.',
      opcoes: [
        {
          valor: 'media',
          rotulo: 'Média',
          descricao: 'Uma pessoa, poucas sessões, poucos arquivos. Spec de meia página.',
        },
        {
          valor: 'grande',
          rotulo: 'Grande ou arriscada',
          descricao: 'Várias sessões ou pessoas, ou erro caro (dados, segurança). Spec completa e tarefas.',
        },
      ],
    },
  ],
  passos: [
    {
      id: 'decidir',
      titulo: 'Confirme que vale a pena',
      resumo:
        'Uma spec registra as decisões que você já tomou, para o agente não adivinhá-las. Se a mudança cabe numa frase, você não precisa deste roteiro.',
      blocos: [
        {
          tipo: 'lista',
          titulo: 'Escreva uma spec quando…',
          itens: [
            'o trabalho vai durar mais de uma sessão;',
            'outras pessoas ou outros agentes vão mexer no mesmo código;',
            'errar custa caro: dados de pesquisa, segurança, dados pessoais;',
            'alguém vai precisar saber, meses depois, por que o código é assim.',
          ],
        },
        {
          tipo: 'aviso',
          nivel: 'tip',
          titulo: 'Cabe numa frase?',
          texto:
            'Script descartável, protótipo para entender o problema ou correção pontual: peça direto, com um plano curto. Veja [Planejar](/aprofundar/ciclo-de-trabalho#planejar) no fluxo de trabalho.',
        },
      ],
      porque: {
        texto: 'A spec tem o tamanho do risco: spec demais também atrapalha, porque revisar Markdown em excesso cansa mais do que revisar o código.',
        artigo: 'especificacoes#quando-vale-a-pena',
      },
    },
    {
      id: 'entrevista',
      titulo: 'Deixe o agente entrevistar você',
      resumo:
        'No modo de planejamento, o agente lê o código e faz as perguntas; você toma as decisões. Nada é escrito ainda.',
      instrucoes: {
        opencode: 'Alterne para o agente **plan** com a tecla `Tab`. Por padrão, ele não edita os arquivos do projeto. Cole o prompt abaixo.',
        cline:
          'Mude para o modo **Plan**: o Cline lê o código e discute a estratégia, mas não modifica arquivos nem executa comandos. Cole o prompt abaixo.',
        'claude-code': 'Ative o **plan mode** com `Shift+Tab` até aparecer `plan mode on` e cole o prompt abaixo.',
        antigravity:
          'Use o comando `/plan`: o agente explora o código e levanta requisitos antes de escrever qualquer código. Depois, cole o prompt abaixo.',
        devin:
          'No Devin CLI, entre no modo **Plan** com `/plan`. A documentação não diz que esse modo bloqueia edições, e o prompt já pede que nada seja alterado. Na nuvem, use o **Ask Devin** no modo Plan para delimitar a tarefa antes de abrir uma sessão do agente. Depois, cole o prompt abaixo.',
        generico:
          'Se a ferramenta tiver um modo de planejamento ou somente leitura, ative-o. Se não tiver, o prompt já pede que o agente não altere nada.',
      },
      blocos: [{tipo: 'prompt', titulo: 'Entrevista', texto: PROMPT_ENTREVISTA}],
      porque: {
        texto:
          'O agente pergunta o que você não pensou em dizer, principalmente os casos fora do caminho feliz. Responder agora custa uma frase; descobrir depois custa uma reimplementação.',
        artigo: 'especificacoes#da-ideia-à-spec-com-o-agente',
      },
      fontes: [
        {titulo: 'OpenCode — Agents', url: 'https://opencode.ai/docs/agents/'},
        {titulo: 'Cline — Plan & Act', url: 'https://docs.cline.bot/features/plan-and-act'},
        {titulo: 'Claude Code — Permission modes (plan mode)', url: 'https://code.claude.com/docs/en/permission-modes'},
        FONTE_BOAS_PRATICAS,
        {titulo: 'Antigravity — Plan (/plan)', url: 'https://antigravity.google/docs/plan/'},
        {titulo: 'Devin — Ask Devin', url: 'https://docs.devin.ai/work-with-devin/ask-devin'},
      ],
    },
    {
      id: 'escrever-spec-curta',
      titulo: 'Escreva a spec curta',
      quando: (r) => !grande(r),
      resumo:
        'Saia do modo de planejamento e peça a spec a partir da entrevista, seguindo o modelo curto: meia página basta. Copie o modelo para o lugar indicado no prompt.',
      blocos: [
        {tipo: 'prompt', titulo: 'Escrever a spec', texto: PROMPT_ESCREVER_SPEC},
        {tipo: 'template', template: 'spec-curta'},
      ],
      porque: {
        texto: 'O agente começa cada sessão sem memória. O que fica na spec, versionada no repositório, vale para todas as sessões seguintes.',
        artigo: 'especificacoes#como-escrever-uma-boa-spec',
      },
    },
    {
      id: 'escrever-spec-completa',
      titulo: 'Escreva a spec completa',
      quando: grande,
      resumo:
        'Saia do modo de planejamento e peça a spec a partir da entrevista, seguindo o modelo completo. Copie o modelo para o lugar indicado no prompt.',
      blocos: [
        {tipo: 'prompt', titulo: 'Escrever a spec', texto: PROMPT_ESCREVER_SPEC},
        {tipo: 'template', template: 'spec-completa'},
        {
          tipo: 'aviso',
          nivel: 'info',
          texto:
            'Se o projeto vai ter várias specs, guarde cada uma em `docs/specs/<nome>.md` em vez de `SPEC.md` na raiz, e ajuste o caminho nos próximos prompts.',
        },
      ],
      porque: {
        texto:
          'Com várias sessões e pessoas, a spec é o único lugar onde as decisões ficam iguais para todos. Requisitos com gatilho explícito (formato EARS) e tabelas de entrada e saída fecham a interpretação.',
        artigo: 'especificacoes#como-escrever-uma-boa-spec',
      },
    },
    {
      id: 'revisar-spec',
      titulo: 'Revise a spec antes de qualquer código',
      resumo: 'Leia a spec inteira e passe pelo checklist. É o momento mais barato para mudar de ideia.',
      blocos: [
        {tipo: 'checklist', checklist: 'revisao-spec'},
        {
          tipo: 'aviso',
          nivel: 'tip',
          titulo: 'Segunda leitura',
          texto:
            'Peça uma revisão numa sessão nova, que não viu a entrevista. Quem não participou da conversa encontra o que ficou só na sua cabeça.',
        },
        {tipo: 'prompt', titulo: 'Revisar a spec num contexto novo', texto: PROMPT_REVISAO_SPEC},
        {
          tipo: 'aviso',
          nivel: 'info',
          titulo: 'Em equipe',
          texto: 'Abra a spec num PR **antes** do código. Discordar num comentário custa menos do que reescrever uma funcionalidade pronta.',
        },
      ],
      porque: {
        texto: 'Uma lacuna na spec vira um palpite do agente, e palpites diferentes a cada sessão.',
        artigo: 'especificacoes#registre-as-perguntas-em-aberto',
      },
    },
    {
      id: 'tarefas',
      titulo: 'Peça o desenho e as tarefas',
      quando: grande,
      resumo:
        'Antes de implementar, peça os arquivos, dados e interfaces envolvidos e uma lista de tarefas pequenas, cada uma com o comando que a verifica.',
      blocos: [
        {tipo: 'prompt', titulo: 'Desenho e tarefas', texto: PROMPT_TAREFAS},
        {tipo: 'template', template: 'tarefas'},
      ],
      porque: {
        texto:
          'Tarefas pequenas cabem numa sessão com o contexto limpo, e cada uma termina com uma evidência. Revisar o desenho é mais rápido do que revisar o código que sairia dele.',
        artigo: 'especificacoes#da-ideia-à-spec-com-o-agente',
      },
    },
    {
      id: 'testes-primeiro',
      titulo: 'Escreva os testes antes do código',
      resumo:
        'Peça os testes que provam cada requisito, confirme que eles falham e faça um commit só com eles. Eles viram o critério de parada do agente.',
      blocos: [
        {tipo: 'prompt', titulo: 'Testes primeiro', texto: PROMPT_TESTES},
        {tipo: 'template', template: 'plano-de-testes'},
        {
          tipo: 'aviso',
          nivel: 'warning',
          titulo: 'Commite os testes antes de implementar',
          texto:
            'Revise os testes e faça um commit só com eles. Durante a implementação, qualquer mudança num teste aparece no diff e precisa de uma justificativa.',
        },
      ],
      porque: {
        texto:
          'Um teste que passa ou falha diz ao agente quando parar, sem depender da opinião dele sobre o próprio trabalho. E um teste que nunca falhou não prova nada.',
        artigo: 'testes-primeiro',
      },
    },
    {
      id: 'implementar',
      titulo: 'Implemente numa sessão nova',
      resumo: (r) =>
        grande(r)
          ? 'Comece com o contexto limpo e implemente **uma tarefa por vez**, a partir da spec e dos testes. Uma sessão nova para cada tarefa.'
          : 'Comece com o contexto limpo e implemente a partir da spec e dos testes.',
      instrucoes: {
        opencode: 'Rode `/new` para começar uma sessão nova e confirme que está no agente **build** (alterne com `Tab`).',
        cline: 'Comece uma nova tarefa no painel do Cline, no modo **Act**.',
        'claude-code': 'Rode `/clear` para começar uma conversa com o contexto vazio. Confira que o plan mode está desligado.',
        antigravity: 'Comece uma nova conversa para a implementação.',
        devin: 'No Devin CLI, rode `/clear` (ou `/new`) para começar com o histórico limpo. Na nuvem, abra uma sessão nova.',
        generico: 'Abra uma sessão ou conversa nova na ferramenta, para começar com o contexto limpo.',
      },
      regras: ['R1'],
      blocos: [{tipo: 'prompt', titulo: 'Implementar', texto: promptImplementar}],
      porque: {
        texto:
          'A sessão nova começa só com o que está escrito. Se a spec bastar, o agente acerta; se não bastar, você descobre o que faltava, e a resposta entra na spec.',
        artigo: 'testes-primeiro#quando-o-agente-trapaceia',
      },
      fontes: [
        {titulo: 'OpenCode — TUI', url: 'https://opencode.ai/docs/tui/'},
        {titulo: 'Claude Code — Commands', url: 'https://code.claude.com/docs/en/commands'},
        {titulo: 'Devin — Essential commands', url: 'https://docs.devin.ai/cli/essential-commands'},
        FONTE_BOAS_PRATICAS,
        FONTE_TESTES_HARDCODE,
      ],
    },
    {
      id: 'verificar-e-atualizar',
      titulo: 'Verifique contra a spec e mantenha-a viva',
      resumo:
        'Confira a evidência de cada requisito. Se algo saiu diferente do planejado, corrija primeiro a spec e depois o código.',
      regras: ['R1', 'R6'],
      blocos: [
        {tipo: 'prompt', titulo: 'Revisar contra a spec (de preferência num contexto novo)', texto: PROMPT_REVISAO_FINAL},
        {
          tipo: 'lista',
          titulo: 'Antes de abrir o PR',
          itens: [
            'Rode a verificação completa do projeto (lint, testes e build), não só os testes novos.',
            'Leia o diff inteiro, inclusive as mudanças em testes.',
            'Uma decisão mudou durante a implementação? Atualize a spec no mesmo PR.',
            'A spec descreve o que foi entregue, e não o que se imaginava no começo.',
          ],
        },
      ],
      porque: {
        texto:
          'Corrigir só o código deixa a lacuna na spec, e o mesmo erro volta na próxima vez que o agente mexer naquela parte.',
        artigo: 'especificacoes#mantenha-a-spec-viva',
      },
    },
  ],
  proximos: [
    {
      titulo: 'Testes primeiro com agentes',
      descricao: 'O ciclo vermelho → verde → refatorar e os sinais de que o agente está trapaceando.',
      para: '/aprofundar/testes-primeiro',
    },
    {
      titulo: 'Especificações antes do código',
      descricao: 'Como escrever requisitos verificáveis e manter a spec atualizada.',
      para: '/aprofundar/especificacoes',
    },
    {titulo: 'Configurar meu ambiente', descricao: 'AGENTS.md, permissões seguras e proteção de segredos.', para: '/configurar'},
  ],
};
