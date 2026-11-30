import {useState, type ReactNode} from 'react';
import {CHECKLISTS, type IdChecklist} from '@/data/checklists';
import styles from './Checklist.module.css';

const CONCLUIDO_PADRAO = '✓ Todos os itens verificados. Pode seguir para a instalação.';
const PENDENTE_PADRAO = 'Se algum item não puder ser confirmado, não instale.';

export default function ChecklistAuditoria({id}: {id: IdChecklist}): ReactNode {
  const lista: {titulo: string; itens: readonly string[]; concluido?: string; pendente?: string} = CHECKLISTS[id];
  const [marcados, setMarcados] = useState<ReadonlySet<number>>(new Set());
  const completo = marcados.size === lista.itens.length;

  const alternar = (i: number) =>
    setMarcados((m) => {
      const n = new Set(m);
      if (n.has(i)) n.delete(i);
      else n.add(i);
      return n;
    });

  return (
    <fieldset className={styles.checklist}>
      <legend className={styles.titulo}>{lista.titulo}</legend>
      <ul className={styles.itens}>
        {lista.itens.map((item, i) => (
          <li key={item}>
            <label className={styles.item}>
              <input type="checkbox" checked={marcados.has(i)} onChange={() => alternar(i)} />
              <span>{item}</span>
            </label>
          </li>
        ))}
      </ul>
      <p className={completo ? styles.ok : styles.pendente} aria-live="polite">
        {completo
          ? (lista.concluido ?? CONCLUIDO_PADRAO)
          : `${marcados.size} de ${lista.itens.length} verificados. ${lista.pendente ?? PENDENTE_PADRAO}`}
      </p>
    </fieldset>
  );
}
