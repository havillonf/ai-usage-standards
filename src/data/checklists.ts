// Checklists de revisão: os de auditoria são exigidos pela regra R5 antes de
// usar skills e servidores MCP de terceiros; o de spec é usado no roteiro
// "Planejar uma funcionalidade".

export const CHECKLISTS = {
  'auditoria-skill': {
    titulo: 'Auditoria da skill (R5)',
    itens: [
      'Sei quem publica a skill, e a fonte é confiável (repositório oficial, autor conhecido).',
      'A skill tem licença compatível com o uso no projeto.',
      'Li o SKILL.md inteiro: as instruções fazem só o que a descrição promete.',
      'Não há instruções para ler credenciais, enviar dados para fora ou desativar verificações.',
      'Li todos os scripts: sei o que executam, quais arquivos leem e escrevem e que rede acessam.',
      'Não há permissões pré-aprovadas amplas (ex.: allowed-tools) nem comandos executados automaticamente sem necessidade.',
      'A skill está ativa/mantida, ou estou disposto a mantê-la eu mesmo.',
    ],
  },
  'auditoria-mcp': {
    titulo: 'Auditoria do servidor MCP (R5)',
    itens: [
      'O servidor é oficial do fornecedor do sistema ou de uma fonte reconhecida.',
      'Sei quais ferramentas (tools) ele expõe e se alguma escreve ou apaga dados.',
      'Consigo dar a ele um token com escopo mínimo (de preferência somente leitura).',
      'A versão está fixada (servidores locais) e sei como revisar atualizações.',
      'Sei de onde vêm os dados que ele devolve; se vierem de fontes externas, trato como não confiáveis (prompt injection).',
      'A credencial fica em variável de ambiente, não escrita em arquivo versionado.',
      'Vou habilitá-lo só neste projeto, não globalmente.',
    ],
  },
  'revisao-spec': {
    titulo: 'Revisão da spec',
    itens: [
      'Alguém que não participou da conversa conseguiria implementar só com a spec, sem adivinhar.',
      'Nenhum requisito depende de um adjetivo sem número ("rápido", "seguro", "intuitivo").',
      'Cada requisito diz quando vale e pode ser conferido por um teste ou comando.',
      'Regras de validação e de cálculo têm exemplos de entrada e saída, com os casos de borda.',
      'A seção "Fora do escopo" existe, e os itens que podem parecer esquecimento têm a razão.',
      'Não sobrou pergunta aberta da qual a implementação dependa.',
      'A spec tem o tamanho do risco: nada que eu não esteja disposto a revisar.',
    ],
    concluido: '✓ Spec revisada. Pode seguir para a implementação.',
    pendente: 'Ajuste a spec antes de implementar: mudar agora custa menos.',
  },
} as const;

export type IdChecklist = keyof typeof CHECKLISTS;
