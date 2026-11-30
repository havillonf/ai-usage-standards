// Modelos de especificação, tarefas e plano de testes. Fonte única: usados no
// roteiro "Planejar uma funcionalidade" (bloco `template`) e nos artigos
// (<Template id="..." />).
//
// Escritos do zero para o guia, sob a licença do site (CC BY 4.0). Não copie
// nem adapte texto de obras com licença incompatível (o livro de SDD citado
// na bibliografia é CC BY-NC-SA 4.0). As ideias vêm das fontes primárias: EARS (Mavin),
// níveis de rigor (Böckeler) e TDD (Beck).

export type IdTemplate = 'spec-curta' | 'spec-completa' | 'tarefas' | 'plano-de-testes' | 'papel';

export interface Template {
  titulo: string;
  /** Nome sugerido do arquivo, usado também no botão "Baixar". */
  arquivo: string;
  conteudo: string;
}

const SPEC_CURTA = `# Spec: <nome da funcionalidade>

## Objetivo
<!-- Uma ou duas frases: o que muda e por quê.
     Ex.: Recusar reservas de sala que se sobrepõem, em vez de descobrir o
     conflito só no dia. -->

## Requisitos
<!-- De 3 a 7, cada um verificável, com gatilho e condição explícitos.
     Ex.: Quando uma reserva se sobrepuser a outra da mesma sala, o sistema
     deve recusá-la e mostrar a reserva conflitante. -->
- **REQ-01** —
- **REQ-02** —
- **REQ-03** —

## Fora do escopo
<!-- O que não será feito agora. Dê a razão quando parecer esquecimento. -->
-

## Perguntas em aberto
<!-- O que o agente teria que adivinhar. Resolva antes de implementar. -->
-

## Como verificar
<!-- O comando ou o passo a passo que prova que terminou.
     Ex.: npm test -- reservas -->
-
`;

const SPEC_COMPLETA = `# Spec: <nome da funcionalidade>

Estado: rascunho | em revisão | aprovada | implementada
Responsável: <nome>
Atualizada em: <AAAA-MM-DD>

## Objetivo
<!-- Que problema isto resolve e para quem, em 2 a 4 frases. Quem não
     participou da conversa precisa entender por que a funcionalidade existe.
     Ex.: Hoje as salas do laboratório são reservadas por planilha, e reservas
     sobrepostas só aparecem no dia. O sistema passa a recusar conflitos no
     momento da reserva. -->

## Contexto
<!-- O que o agente precisa saber e não está no código: decisões já tomadas,
     restrições, sistemas envolvidos. Aponte arquivos em vez de descrevê-los.
     Ex.: As reservas ficam na tabela \`reservas\` (src/db/schema.ts). O login
     institucional já existe e fornece o nome e o e-mail do usuário. -->

## Requisitos
<!-- Uma frase por requisito, com gatilho e condição explícitos (formato EARS):
       O sistema deve …                                   (sempre válido)
       Quando <evento>, o sistema deve …                  (evento)
       Enquanto <estado>, o sistema deve …                (estado)
       Se <situação indesejada>, então o sistema deve …   (comportamento indesejado)
       Onde <recurso opcional>, o sistema deve …          (opcional)
     Use números em vez de adjetivos: "em até 500 ms", não "rápido". -->
- **REQ-01** — O sistema deve …
- **REQ-02** — Quando …, o sistema deve …
- **REQ-03** — Se …, então o sistema deve …

## Exemplos de entrada e saída
<!-- Uma tabela por regra de validação ou de cálculo. Inclua os casos que
     costumam faltar: vazio, só espaços, limites exatos, valores repetidos. -->

| Entrada | Resultado esperado | Requisito |
|---|---|---|
| | | REQ-01 |

## Fora do escopo
<!-- O que não será construído agora. Quando um item puder parecer
     esquecimento, escreva a razão numa linha.
     Ex.: Reservas recorrentes: ficam para a v2. -->
- <item>: <razão>

## Perguntas
<!-- Tudo o que o agente teria que adivinhar: exclusão de itens com
     dependentes, edições simultâneas, quem vê e quem altera o quê, fuso
     horário. Enquanto não houver resposta, a pergunta fica aberta, e nada
     que dependa dela é implementado. -->
- [ ] **Aberta:** <pergunta>
- [x] **Respondida:** <pergunta> → <resposta>

## Verificação
<!-- Um teste ou comando por requisito, mais uma verificação de ponta a ponta
     que mostre a funcionalidade inteira funcionando. -->

| Requisito | Como verificar |
|---|---|
| REQ-01 | \`<comando de teste>\` |

**Ponta a ponta:** <passos ou comando>
`;

const TAREFAS = `# Tarefas: <nome da funcionalidade>

Spec: [SPEC.md](SPEC.md)

## Desenho
<!-- O agente propõe, você revisa. Só o necessário para implementar sem
     adivinhar. -->

**Arquivos que mudam:**
- \`<caminho>\`: <o que muda>

**Dados:** <tabelas, campos ou formatos novos ou alterados>

**Interfaces:** <funções, endpoints ou componentes públicos, com a assinatura>

## Tarefas
<!-- Cada tarefa cabe numa sessão, diz quais requisitos atende e qual comando
     prova que terminou. Marque [x] só depois de ver a saída do comando. -->
- [ ] **T1.** <descrição>
  - Atende: REQ-01
  - Verificar: \`<comando>\`
- [ ] **T2.** <descrição>
  - Atende: REQ-02, REQ-03
  - Verificar: \`<comando>\`

## Decisões durante a implementação
<!-- Ambiguidades que apareceram e como foram resolvidas. Se a decisão mudou
     um requisito, atualize também a SPEC.md. -->
-
`;

const PLANO_DE_TESTES = `# Plano de testes: <nome da funcionalidade>

Spec: [SPEC.md](SPEC.md)

<!-- Escrito antes do código. Cada requisito tem pelo menos um caso, e cada
     linha das tabelas de entrada e saída da spec vira um caso, de preferência
     num teste parametrizado. -->

| Requisito | Caso | Tipo | Arquivo | Estado |
|---|---|---|---|---|
| REQ-01 | <situação> → <resultado esperado> | unitário | \`<caminho do teste>\` | falhando |
| REQ-02 | | integração | | |
| — | Ponta a ponta: <fluxo completo> | e2e | | |

<!-- Estado: "falhando" quando o teste existe e a funcionalidade ainda não;
     "passando" depois da implementação. Um teste que nunca falhou não prova
     nada: confirme que ele falha, pelo motivo certo, antes de implementar. -->

## Comandos
- Um teste só: \`<comando>\`
- Suíte completa: \`<comando>\`

## Fora dos testes automatizados
<!-- O que será conferido à mão, e por quê.
     Ex.: layout da tela de reservas: conferido no navegador. -->
-
`;

const PAPEL = `# Papel: <nome>

## Quando usar
<!-- Vira o campo "description": a ferramenta usa este texto para decidir
     quando delegar. Seja concreto e comece por "Use quando…".
     Ex.: Use depois de implementar uma tarefa, para revisar o diff contra a
     spec antes do PR. -->

## Objetivo
<!-- O que o papel entrega, numa frase. Não descreva uma persona
     ("especialista sênior"): descreva o trabalho. -->

## Contexto
<!-- O subagente não vê a sua conversa. Diga o que ele lê antes de começar
     e o que o pedido de delegação precisa trazer. Aponte arquivos em vez de
     colar o conteúdo. -->
- Ler: AGENTS.md, <spec ou documento>
- O pedido traz: <ex.: a lista de arquivos alterados>

## Limites
<!-- O que ele não faz. O que precisa ser garantido vai nas permissões da
     ferramenta, e não só neste texto. -->
- Não edita arquivos.
-

## Ferramentas
<!-- Só as necessárias. Ex.: leitura e busca; comandos de teste com
     confirmação. -->
-

## Saída
<!-- Formato e tamanho da resposta. Um resumo curto economiza o contexto do
     agente principal. -->
-
`;

export const TEMPLATES: Record<IdTemplate, Template> = {
  'spec-curta': {titulo: 'SPEC.md — modelo curto', arquivo: 'SPEC.md', conteudo: SPEC_CURTA},
  'spec-completa': {titulo: 'SPEC.md — modelo completo', arquivo: 'SPEC.md', conteudo: SPEC_COMPLETA},
  tarefas: {titulo: 'TAREFAS.md — desenho e tarefas', arquivo: 'TAREFAS.md', conteudo: TAREFAS},
  'plano-de-testes': {titulo: 'TESTES.md — plano de testes', arquivo: 'TESTES.md', conteudo: PLANO_DE_TESTES},
  papel: {titulo: 'Papel de agente — modelo para planejar', arquivo: 'PAPEL.md', conteudo: PAPEL},
};
