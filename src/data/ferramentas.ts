// Ferramentas de referência usadas nas abas "Na prática" e na matriz.
// A ordem aqui é a ordem em que aparecem no site.

export type FerramentaId = 'opencode' | 'cline' | 'claude-code' | 'antigravity' | 'devin';

export interface Ferramenta {
  id: FerramentaId;
  nome: string;
  formato: string;
  licenca: string;
  site: string;
  docs: string;
  /** Uma linha, mostrada na pergunta "Qual agente você usa?". */
  resumo: string;
}

export const FERRAMENTAS: Ferramenta[] = [
  {
    id: 'opencode',
    nome: 'OpenCode',
    formato: 'CLI (TUI)',
    licenca: 'Open source',
    site: 'https://opencode.ai/',
    docs: 'https://opencode.ai/docs/',
    resumo: 'CLI open source, vários provedores de modelo',
  },
  {
    id: 'cline',
    nome: 'Cline',
    formato: 'Extensão de IDE e CLI',
    licenca: 'Open source',
    site: 'https://cline.bot/',
    docs: 'https://docs.cline.bot/',
    resumo: 'Extensão de IDE open source, vários provedores',
  },
  {
    id: 'claude-code',
    nome: 'Claude Code',
    formato: 'CLI, extensões de IDE, desktop e web',
    licenca: 'Proprietária',
    site: 'https://claude.com/product/claude-code',
    docs: 'https://code.claude.com/docs/',
    resumo: 'CLI, IDE, desktop e web, da Anthropic',
  },
  {
    id: 'antigravity',
    nome: 'Antigravity',
    formato: 'IDE, app e CLI',
    licenca: 'Proprietária',
    site: 'https://antigravity.google/',
    docs: 'https://antigravity.google/docs/',
    resumo: 'IDE, app e CLI com agentes, do Google',
  },
  {
    id: 'devin',
    nome: 'Devin',
    formato: 'Nuvem (app web, Slack, API) e CLI',
    licenca: 'Proprietária',
    site: 'https://devin.ai/',
    docs: 'https://docs.devin.ai/',
    resumo: 'Agente autônomo na nuvem e CLI, da Cognition',
  },
];

export const NOME_FERRAMENTA: Record<FerramentaId, string> = Object.fromEntries(
  FERRAMENTAS.map((f) => [f.id, f.nome]),
) as Record<FerramentaId, string>;
