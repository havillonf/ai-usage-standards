import {FERRAMENTAS} from '@/data/ferramentas';
import type {Pergunta} from './tipos';

// Perguntas reutilizadas por mais de um roteiro.

export const PERGUNTA_FERRAMENTA: Pergunta = {
  id: 'ferramenta',
  texto: 'Qual agente você usa?',
  ajuda: 'O roteiro mostra só as instruções da ferramenta escolhida.',
  // As opções vêm de FERRAMENTAS: uma ferramenta nova aparece aqui sem outra lista.
  opcoes: [
    ...FERRAMENTAS.map((f) => ({valor: f.id, rotulo: f.nome, descricao: f.resumo})),
    {
      valor: 'generico',
      rotulo: 'Outro / ainda não uso',
      descricao: 'Instruções genéricas, baseadas em padrões abertos',
    },
  ],
};

export const PERGUNTA_PROJETO: Pergunta = {
  id: 'projeto',
  texto: 'Que tipo de projeto?',
  ajuda: 'Muda o modelo de AGENTS.md e as permissões sugeridas.',
  opcoes: [
    {valor: 'software', rotulo: 'Desenvolvimento de software', descricao: 'Aplicações, APIs, bibliotecas, front-end'},
    {valor: 'dados', rotulo: 'Análise de dados', descricao: 'Notebooks, pipelines, consultas, modelos'},
    {valor: 'infra', rotulo: 'Infraestrutura', descricao: 'IaC, scripts, clusters, CI/CD'},
  ],
};
