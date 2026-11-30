import type {ReactNode} from 'react';
import BlocoCodigo from '@/components/ui/BlocoCodigo';
import {TEMPLATES, type IdTemplate} from '@/data/templates';

/** Mostra um modelo de src/data/templates.ts, com botões de copiar e baixar (ex.: <Template id="spec-curta" />). */
export default function Template({id}: {id: IdTemplate}): ReactNode {
  const t = TEMPLATES[id];
  if (!t) throw new Error(`Modelo desconhecido: "${id}". Verifique src/data/templates.ts.`);
  return <BlocoCodigo titulo={t.titulo} linguagem="markdown" nomeArquivo={t.arquivo} codigo={t.conteudo} />;
}
