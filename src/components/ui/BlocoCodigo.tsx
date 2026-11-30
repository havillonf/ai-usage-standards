import {useState, type ReactNode} from 'react';
import {baixarArquivo} from '@/lib/exportar';
import styles from './BlocoCodigo.module.css';

export type EstadoCopia = 'copiado' | 'falhou' | null;

/**
 * Cópia sem a API de área de transferência, que os navegadores só liberam em
 * HTTPS ou localhost (ex.: o site servido por HTTP num servidor interno).
 */
function copiarSemClipboard(texto: string): boolean {
  const area = document.createElement('textarea');
  area.value = texto;
  area.setAttribute('readonly', '');
  area.style.position = 'fixed';
  area.style.opacity = '0';
  document.body.appendChild(area);
  area.select();
  try {
    return document.execCommand?.('copy') ?? false;
  } catch {
    return false;
  } finally {
    area.remove();
  }
}

export function useCopiar(): [EstadoCopia, (texto: string) => void] {
  const [estado, setEstado] = useState<EstadoCopia>(null);
  const mostrar = (e: EstadoCopia) => {
    setEstado(e);
    window.setTimeout(() => setEstado(null), e === 'falhou' ? 4000 : 2000);
  };
  const copiar = (texto: string) => {
    const alternativa = () => mostrar(copiarSemClipboard(texto) ? 'copiado' : 'falhou');
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(texto).then(() => mostrar('copiado'), alternativa);
    } else {
      alternativa();
    }
  };
  return [estado, copiar];
}

/**
 * Bloco de código com título, botão de copiar e, opcionalmente, de baixar.
 * Usado para prompts prontos, arquivos de configuração e trechos dos artigos.
 */
export default function BlocoCodigo({
  codigo,
  titulo,
  linguagem,
  nomeArquivo,
  variante = 'codigo',
}: {
  codigo: string;
  titulo?: string;
  linguagem?: string;
  /** Se informado, mostra o botão "Baixar" com este nome de arquivo. */
  nomeArquivo?: string;
  variante?: 'codigo' | 'prompt';
}): ReactNode {
  const [copiado, copiar] = useCopiar();
  const texto = codigo.replace(/\n$/, '');
  return (
    <figure className={`${styles.bloco} ${variante === 'prompt' ? styles.prompt : ''}`}>
      <figcaption className={styles.cabecalho}>
        <span className={styles.titulo}>
          {variante === 'prompt' && <span className={styles.etiqueta}>Prompt</span>}
          {titulo ?? linguagem ?? ''}
        </span>
        <span className={styles.acoes}>
          {nomeArquivo && (
            <button
              type="button"
              className="botao botao-pequeno"
              onClick={() => baixarArquivo(nomeArquivo.split('/').pop()!, codigo, 'text/plain')}>
              Baixar
            </button>
          )}
          <button type="button" className="botao botao-pequeno" onClick={() => copiar(texto)}>
            {copiado === 'copiado' ? 'Copiado ✓' : copiado === 'falhou' ? 'Selecione e copie' : 'Copiar'}
          </button>
          <span className="visualmente-oculto" aria-live="polite">
            {copiado === 'copiado'
              ? 'Copiado para a área de transferência'
              : copiado === 'falhou'
                ? 'Não foi possível copiar. Selecione o texto e use Ctrl+C.'
                : ''}
          </span>
        </span>
      </figcaption>
      <pre className={styles.pre}>
        <code className={linguagem ? `language-${linguagem}` : undefined}>{texto}</code>
      </pre>
    </figure>
  );
}
