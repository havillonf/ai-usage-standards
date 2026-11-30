import type {FerramentaId} from './ferramentas';

// Matriz de compatibilidade: qual ferramenta suporta qual recurso.
// Toda célula deve ter fonte ou ficar como 'verificar'. Atualize `VERIFICADO_EM`
// a cada revisão; ele é exibido como "última revisão".

export const VERIFICADO_EM = '2026-11';

export type Suporte = 'sim' | 'parcial' | 'nao' | 'verificar';

export interface Celula {
  suporte: Suporte;
  nota?: string;
  fonte?: string;
}

export interface Recurso {
  id: string;
  recurso: string;
  descricao: string;
  celulas: Record<FerramentaId, Celula>;
}

export const MATRIZ: Recurso[] = [
  {
    id: 'modelos',
    recurso: 'Escolha de modelo/provedor',
    descricao: 'Permite usar LLMs de provedores diferentes ou endpoints próprios.',
    celulas: {
      opencode: {
        suporte: 'sim',
        nota: 'Vários provedores e endpoints compatíveis com a API da OpenAI.',
        fonte: 'https://opencode.ai/docs/providers/',
      },
      cline: {
        suporte: 'sim',
        nota: 'Vários provedores; permite modelos diferentes para Plan e Act.',
        fonte: 'https://docs.cline.bot/features/plan-and-act',
      },
      'claude-code': {
        suporte: 'parcial',
        nota: 'Focado nos modelos Claude (API direta ou provedores de nuvem).',
        fonte: 'https://code.claude.com/docs/',
      },
      antigravity: {
        suporte: 'parcial',
        nota: 'Conjunto de modelos oferecido pela própria ferramenta.',
        fonte: 'https://antigravity.google/docs/',
      },
      devin: {
        suporte: 'parcial',
        nota: 'Modelos de vários fornecedores escolhidos na ferramenta; sem endpoint próprio na oferta padrão.',
        fonte: 'https://docs.devin.ai/cli/models',
      },
    },
  },
  {
    id: 'agents-md',
    recurso: 'AGENTS.md',
    descricao: 'Lê instruções de projeto do arquivo aberto AGENTS.md.',
    celulas: {
      opencode: {
        suporte: 'sim',
        nota: 'Padrão nativo; usa CLAUDE.md como alternativa se não houver AGENTS.md.',
        fonte: 'https://opencode.ai/docs/rules/',
      },
      cline: {
        suporte: 'sim',
        nota: 'Detectado junto com .clinerules/; aparece no painel de regras.',
        fonte: 'https://docs.cline.bot/customization/cline-rules',
      },
      'claude-code': {
        suporte: 'sim',
        nota: 'Lido quando não há CLAUDE.md (configurável); ou via import em CLAUDE.md.',
        fonte: 'https://code.claude.com/docs/en/memory',
      },
      antigravity: {
        suporte: 'sim',
        nota: 'Na raiz, em subdiretórios e global (~/.gemini/AGENTS.md).',
        fonte: 'https://antigravity.google/docs/rules',
      },
      devin: {
        suporte: 'sim',
        nota: 'Na nuvem e no CLI; inclui até 16 KiB de cada arquivo.',
        fonte: 'https://docs.devin.ai/onboard-devin/agents-md',
      },
    },
  },
  {
    id: 'regras-escopo',
    recurso: 'Regras com escopo por caminho',
    descricao: 'Instruções que só carregam ao trabalhar em certos arquivos.',
    celulas: {
      opencode: {
        suporte: 'parcial',
        nota: 'AGENTS.md por diretório e campo "instructions" com globs.',
        fonte: 'https://opencode.ai/docs/rules/',
      },
      cline: {
        suporte: 'sim',
        nota: 'Frontmatter "paths" nas regras.',
        fonte: 'https://docs.cline.bot/customization/cline-rules',
      },
      'claude-code': {
        suporte: 'sim',
        nota: '.claude/rules/ com escopo por caminho.',
        fonte: 'https://code.claude.com/docs/en/memory',
      },
      antigravity: {
        suporte: 'sim',
        nota: 'Gatilho "glob" em .agents/rules/.',
        fonte: 'https://antigravity.google/docs/rules',
      },
      devin: {
        suporte: 'parcial',
        nota: 'No CLI: gatilho "glob" em .devin/rules/. Na nuvem, não confirmado.',
        fonte: 'https://docs.devin.ai/cli/extensibility/rules',
      },
    },
  },
  {
    id: 'skills',
    recurso: 'Agent Skills (SKILL.md)',
    descricao: 'Pacotes de instruções e scripts carregados sob demanda.',
    celulas: {
      opencode: {
        suporte: 'sim',
        nota: 'Inclui compatibilidade com .claude/skills.',
        fonte: 'https://opencode.ai/docs/rules/',
      },
      cline: {
        suporte: 'parcial',
        nota: 'Experimental: habilitar em Settings → Features.',
        fonte: 'https://docs.cline.bot/features/skills',
      },
      'claude-code': {
        suporte: 'sim',
        fonte: 'https://code.claude.com/docs/en/skills',
      },
      antigravity: {
        suporte: 'sim',
        nota: '.agents/skills/ no workspace e ~/.gemini/config/skills/ no global; o CLI lê também caminhos antigos.',
        fonte: 'https://antigravity.google/docs/skills',
      },
      devin: {
        suporte: 'sim',
        nota: '.devin/skills/ e .agents/skills/ no CLI; também na nuvem.',
        fonte: 'https://docs.devin.ai/cli/extensibility/skills/overview',
      },
    },
  },
  {
    id: 'mcp',
    recurso: 'MCP',
    descricao: 'Conecta servidores Model Context Protocol.',
    celulas: {
      opencode: {suporte: 'sim', fonte: 'https://opencode.ai/docs/mcp-servers/'},
      cline: {suporte: 'sim', fonte: 'https://docs.cline.bot/mcp/configuring-mcp-servers'},
      'claude-code': {suporte: 'sim', fonte: 'https://code.claude.com/docs/en/mcp'},
      antigravity: {suporte: 'sim', nota: 'MCP Store e servidores próprios.', fonte: 'https://antigravity.google/docs/mcp'},
      devin: {suporte: 'sim', nota: 'Marketplace e servidores próprios (stdio, SSE, HTTP).', fonte: 'https://docs.devin.ai/work-with-devin/mcp'},
    },
  },
  {
    id: 'plano',
    recurso: 'Modo de planejamento',
    descricao: 'Modo que explora e planeja sem editar arquivos.',
    celulas: {
      opencode: {
        suporte: 'sim',
        nota: 'Agente "plan" (alternar com Tab).',
        fonte: 'https://opencode.ai/docs/agents/',
      },
      cline: {
        suporte: 'sim',
        nota: 'Modos Plan e Act.',
        fonte: 'https://docs.cline.bot/features/plan-and-act',
      },
      'claude-code': {
        suporte: 'sim',
        nota: 'Plan mode (Shift+Tab).',
        fonte: 'https://code.claude.com/docs/en/permission-modes',
      },
      antigravity: {
        suporte: 'sim',
        nota: 'Modo de planejamento; agentMode "plan" no CLI.',
        fonte: 'https://antigravity.google/docs/settings?tab=ide',
      },
      devin: {
        suporte: 'parcial',
        nota: 'Modo Plan no CLI (/plan), mas a documentação não diz que ele bloqueia edições; /ask responde sem alterar código.',
        fonte: 'https://docs.devin.ai/cli/essential-commands',
      },
    },
  },
  {
    id: 'permissoes',
    recurso: 'Regras de permissão (allow/ask/deny)',
    descricao: 'Regras declarativas por ferramenta ou comando.',
    celulas: {
      opencode: {
        suporte: 'sim',
        nota: 'Lista "permissions" no opencode.json; a última regra que casa vence.',
        fonte: 'https://opencode.ai/docs/permissions/',
      },
      cline: {
        suporte: 'parcial',
        nota: 'Chaves de auto-aprovação por categoria; não há regras por comando.',
        fonte: 'https://docs.cline.bot/features/auto-approve',
      },
      'claude-code': {
        suporte: 'sim',
        nota: 'permissions.allow/ask/deny em settings.json.',
        fonte: 'https://code.claude.com/docs/en/permissions',
      },
      antigravity: {
        suporte: 'sim',
        nota: 'Allowlist e denylist de terminal; regras allow/ask/deny no CLI.',
        fonte: 'https://antigravity.google/docs/settings?tab=ide',
      },
      devin: {
        suporte: 'sim',
        nota: 'No CLI: permissions.allow/ask/deny em .devin/config.json.',
        fonte: 'https://docs.devin.ai/cli/reference/permissions',
      },
    },
  },
  {
    id: 'sandbox',
    recurso: 'Sandbox de execução',
    descricao: 'Isolamento de sistema de arquivos e rede para comandos.',
    celulas: {
      opencode: {suporte: 'verificar'},
      cline: {suporte: 'verificar'},
      'claude-code': {
        suporte: 'sim',
        fonte: 'https://code.claude.com/docs/en/sandboxing',
      },
      antigravity: {
        suporte: 'sim',
        nota: 'Terminal sandbox (macOS e Linux); ativado no strict mode.',
        fonte: 'https://antigravity.google/docs/settings?tab=ide',
      },
      devin: {
        suporte: 'sim',
        nota: 'Na nuvem, cada sessão roda numa VM própria; no CLI, --sandbox (macOS e Linux).',
        fonte: 'https://docs.devin.ai/cli/sandbox',
      },
    },
  },
  {
    id: 'hooks',
    recurso: 'Hooks',
    descricao: 'Scripts determinísticos disparados em eventos do agente.',
    celulas: {
      opencode: {
        suporte: 'parcial',
        nota: 'Via plugins.',
        fonte: 'https://opencode.ai/docs/plugins/',
      },
      cline: {
        suporte: 'sim',
        nota: 'Scripts por evento (como PreToolUse) em .clinerules/hooks/, com "Enable Hooks" ligado; no CLI e no SDK, também via plugins.',
        fonte: 'https://docs.cline.bot/customization/clineignore',
      },
      'claude-code': {
        suporte: 'sim',
        fonte: 'https://code.claude.com/docs/en/hooks-guide',
      },
      antigravity: {
        suporte: 'sim',
        nota: '.agents/hooks.json (workspace) ou ~/.gemini/config/hooks.json; IDE e CLI.',
        fonte: 'https://antigravity.google/docs/hooks',
      },
      devin: {
        suporte: 'parcial',
        nota: 'No CLI (PreToolUse, PostToolUse, Stop…). Na nuvem, não confirmado.',
        fonte: 'https://docs.devin.ai/cli/extensibility/hooks/overview',
      },
    },
  },
  {
    id: 'subagentes',
    recurso: 'Subagentes',
    descricao: 'Agentes auxiliares, com contexto próprio, criados pelo agente principal.',
    celulas: {
      opencode: {
        suporte: 'sim',
        nota: 'Subagentes "general" e "explore" embutidos.',
        fonte: 'https://opencode.ai/docs/agents/',
      },
      cline: {
        suporte: 'parcial',
        nota: 'spawn_agent no CLI e no Desktop; não nas extensões de IDE.',
        fonte: 'https://docs.cline.bot/features/subagents',
      },
      'claude-code': {
        suporte: 'sim',
        nota: 'Explore, Plan e general-purpose embutidos.',
        fonte: 'https://code.claude.com/docs/en/sub-agents',
      },
      antigravity: {
        suporte: 'sim',
        nota: 'research, browser e self embutidos; vários em paralelo.',
        fonte: 'https://antigravity.google/docs/subagents/',
      },
      devin: {
        suporte: 'sim',
        nota: 'Subagentes no CLI; na nuvem, "managed Devins" em VMs separadas.',
        fonte: 'https://docs.devin.ai/work-with-devin/advanced-capabilities',
      },
    },
  },
  {
    id: 'papeis',
    recurso: 'Papéis customizados',
    descricao: 'Subagentes definidos pelo usuário num arquivo, com descrição, prompt e ferramentas próprios.',
    celulas: {
      opencode: {
        suporte: 'sim',
        nota: '.opencode/agents/ com mode: subagent e permissions.',
        fonte: 'https://opencode.ai/docs/agents/',
      },
      cline: {
        suporte: 'verificar',
        nota: 'Não documentado: o agente principal escreve as instruções de cada subagente.',
        fonte: 'https://docs.cline.bot/features/subagents',
      },
      'claude-code': {
        suporte: 'sim',
        nota: '.claude/agents/ com name, description e tools.',
        fonte: 'https://code.claude.com/docs/en/sub-agents',
      },
      antigravity: {
        suporte: 'sim',
        nota: '.agents/agents/ com name, description e tools.',
        fonte: 'https://antigravity.google/docs/subagents/',
      },
      devin: {
        suporte: 'parcial',
        nota: 'Experimental no CLI (.devin/agents/).',
        fonte: 'https://docs.devin.ai/cli/subagents',
      },
    },
  },
  {
    id: 'headless',
    recurso: 'Execução não interativa (CI)',
    descricao: 'Roda o agente a partir de scripts e pipelines.',
    celulas: {
      opencode: {
        suporte: 'sim',
        nota: 'opencode run.',
        fonte: 'https://opencode.ai/docs/cli/',
      },
      cline: {
        suporte: 'sim',
        nota: 'Pelo Cline CLI.',
        fonte: 'https://docs.cline.bot/',
      },
      'claude-code': {
        suporte: 'sim',
        nota: 'claude -p.',
        fonte: 'https://code.claude.com/docs/en/headless',
      },
      antigravity: {
        suporte: 'sim',
        nota: 'agy -p no CLI.',
        fonte: 'https://antigravity.google/docs/cli/headless/',
      },
      devin: {
        suporte: 'sim',
        nota: 'devin -p no CLI; API para criar sessões.',
        fonte: 'https://docs.devin.ai/api-reference/overview',
      },
    },
  },
];
