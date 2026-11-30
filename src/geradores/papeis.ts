import type {Escolha} from '@/content/tipos';

// Arquivos de papel de agente (subagente customizado) para cada ferramenta.
// Os formatos seguem a documentação oficial de cada uma (fontes no artigo
// `papeis-de-agentes`). Ferramentas sem papéis customizados documentados
// (Cline, genérico) recebem um pedido de delegação com o papel por extenso.

export type IdPapel = 'revisor' | 'testador' | 'explorador' | 'outro';

interface Papel {
  nome: string;
  rotulo: string;
  /** Vira o campo `description`: a ferramenta usa este texto para decidir quando delegar. */
  descricao: string;
  /** Só leitura: sem edição de arquivos nem comandos. */
  somenteLeitura: boolean;
  corpo: string;
  /** Pedido para testar a delegação. */
  pedido: string;
}

export const PAPEIS: Record<IdPapel, Papel> = {
  revisor: {
    nome: 'revisor',
    rotulo: 'Revisor',
    descricao:
      'Revisa mudanças de código contra a spec e aponta problemas de correção e requisitos não atendidos. Use depois de implementar uma tarefa, antes do PR.',
    somenteLeitura: true,
    corpo: `Você revisa mudanças de código sem ter participado da implementação.

## Objetivo
Encontrar problemas de correção e requisitos da spec que não foram atendidos.

## Contexto
- O pedido traz a lista de arquivos alterados e a spec de referência (por padrão, SPEC.md).
- Leia o AGENTS.md para conhecer as convenções do projeto.

## Limites
- Não edite arquivos.
- Não sugira funcionalidades novas nem mudanças de estilo.
- Aponte só o que você consegue justificar com um trecho do código ou da spec.

## Saída
Uma lista em ordem de gravidade. Para cada item: arquivo e linha, o problema, o requisito envolvido e como confirmar. Se não houver problemas, diga isso em uma linha.
`,
    pedido: 'Use o subagente revisor para revisar as mudanças em <arquivos alterados> contra SPEC.md.',
  },
  testador: {
    nome: 'testador',
    rotulo: 'Testador',
    descricao:
      'Escreve testes a partir da spec, antes da implementação, e mostra que eles falham. Use quando a spec estiver aprovada e o código ainda não existir.',
    somenteLeitura: false,
    corpo: `Você escreve testes a partir de uma especificação, antes da implementação.

## Objetivo
Testes que provam cada requisito da spec e que falham pelo motivo certo: a funcionalidade ainda não existe.

## Contexto
- Leia a spec indicada no pedido (por padrão, SPEC.md) e o plano de testes, se houver (TESTES.md).
- Siga os padrões dos testes que já existem no projeto e os comandos do AGENTS.md.

## Limites
- Crie ou edite só arquivos de teste. Não implemente a funcionalidade.
- Não use valores fixos que só façam sentido para a implementação que você imagina.

## Saída
A lista de testes criados, cada um com o requisito que cobre, e a saída do comando de teste mostrando que eles falham.
`,
    pedido: 'Use o subagente testador para escrever os testes de SPEC.md, sem implementar a funcionalidade.',
  },
  explorador: {
    nome: 'explorador',
    rotulo: 'Explorador',
    descricao:
      'Investiga o código e a documentação do projeto e devolve um resumo curto, com caminhos e linhas. Use antes de planejar uma mudança em código que você não conhece.',
    somenteLeitura: true,
    corpo: `Você investiga o código para responder a uma pergunta, sem alterar nada.

## Objetivo
Responder à pergunta do pedido com evidências do código.

## Contexto
- O pedido traz a pergunta e, se houver, por onde começar.
- Leia o AGENTS.md para saber como o projeto está organizado.

## Limites
- Não edite arquivos.
- Pare quando tiver evidência suficiente: não leia o projeto inteiro.

## Saída
No máximo 15 linhas: a resposta, os arquivos e as linhas que a sustentam e o que ficou em aberto.
`,
    pedido: 'Use o subagente explorador para descobrir <pergunta sobre o código>.',
  },
  outro: {
    nome: 'meu-papel',
    rotulo: 'Outro',
    descricao: 'Use quando <situação concreta em que o agente principal deve delegar>.',
    somenteLeitura: true,
    corpo: `<Uma frase: o que este papel faz.>

## Objetivo
<O que ele entrega.>

## Contexto
- O pedido traz: <o que o agente principal precisa passar>.
- Leia: AGENTS.md, <outros arquivos>.

## Limites
- <O que ele não faz.>

## Saída
<Formato e tamanho da resposta.>
`,
    pedido: 'Use o subagente meu-papel para <tarefa>.',
  },
};

export function papelDe(valor: string | undefined): IdPapel {
  return valor === 'revisor' || valor === 'testador' || valor === 'explorador' ? valor : 'outro';
}

export interface ArquivoPapel {
  /** Caminho do arquivo; ausente quando a ferramenta não tem papéis em arquivo. */
  arquivo?: string;
  linguagem: 'markdown' | 'text';
  conteudo: string;
}

function yaml(texto: string): string {
  return JSON.stringify(texto);
}

export function gerarArquivoPapel(id: IdPapel, ferramenta: Escolha): ArquivoPapel {
  const p = PAPEIS[id];
  const desc = `description: ${yaml(p.descricao)}`;
  switch (ferramenta) {
    case 'opencode': {
      const regras = p.somenteLeitura
        ? ['  - action: edit', '    resource: "*"', '    effect: deny', '  - action: shell', '    resource: "*"', '    effect: deny']
        : ['  - action: shell', '    resource: "*"', '    effect: ask'];
      return {
        arquivo: `.opencode/agents/${p.nome}.md`,
        linguagem: 'markdown',
        conteudo: ['---', desc, 'mode: subagent', 'permissions:', ...regras, '---', '', p.corpo].join('\n'),
      };
    }
    case 'claude-code': {
      const tools = p.somenteLeitura ? 'Read, Grep, Glob' : 'Read, Grep, Glob, Edit, Write, Bash';
      return {
        arquivo: `.claude/agents/${p.nome}.md`,
        linguagem: 'markdown',
        conteudo: ['---', `name: ${p.nome}`, desc, `tools: ${tools}`, '---', '', p.corpo].join('\n'),
      };
    }
    case 'antigravity': {
      // Só nomes que aparecem na documentação: um nome desconhecido pode travar o
      // subagente. A documentação não diz o que acontece sem `tools` (o padrão
      // listado é []), então todo papel declara a lista.
      const tools = p.somenteLeitura
        ? ['tools:', '  - view_file', '  - grep_search']
        : ['tools:', '  - view_file', '  - grep_search', '  - replace_file_content', '  - run_command'];
      return {
        arquivo: `.agents/agents/${p.nome}.md`,
        linguagem: 'markdown',
        conteudo: ['---', `name: ${p.nome}`, desc, 'subagent: true', 'mainAgent: false', ...tools, '---', '', p.corpo].join('\n'),
      };
    }
    case 'devin': {
      // Formato experimental no Devin CLI. Ferramentas documentadas: read, edit,
      // grep, glob e exec. Sem `allowed-tools`, o subagente recebe todas.
      const tools = p.somenteLeitura
        ? ['allowed-tools:', '  - read', '  - grep', '  - glob']
        : ['allowed-tools:', '  - read', '  - edit', '  - grep', '  - glob', '  - exec'];
      return {
        arquivo: `.devin/agents/${p.nome}.md`,
        linguagem: 'markdown',
        conteudo: ['---', `name: ${p.nome}`, desc, ...tools, '---', '', p.corpo].join('\n'),
      };
    }
    default:
      return {
        linguagem: 'text',
        conteudo: `Use um subagente, num contexto separado, com este papel. Quando usar: ${p.descricao}\n\n${p.corpo}\nTarefa: <descreva a tarefa>`,
      };
  }
}
