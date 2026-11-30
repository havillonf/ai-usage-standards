import type {ReactNode} from 'react';
import BlocoCodigo from '@/components/ui/BlocoCodigo';
import type {Escolha} from '@/content/tipos';
import {gerarArquivoPapel, type IdPapel} from '@/geradores/papeis';

/** Arquivo de papel de agente para uma ferramenta (ex.: <ArquivoPapel papel="revisor" ferramenta="claude-code" />). */
export default function ArquivoPapel({papel, ferramenta}: {papel: IdPapel; ferramenta: Escolha}): ReactNode {
  const r = gerarArquivoPapel(papel, ferramenta);
  return r.arquivo ? (
    <BlocoCodigo titulo={r.arquivo} linguagem={r.linguagem} nomeArquivo={r.arquivo} codigo={r.conteudo} />
  ) : (
    <BlocoCodigo variante="prompt" titulo="Delegar com o papel por extenso" codigo={r.conteudo} />
  );
}
