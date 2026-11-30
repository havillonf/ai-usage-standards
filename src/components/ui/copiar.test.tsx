import {render, screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {afterEach, describe, expect, it, vi} from 'vitest';
import BlocoCodigo from './BlocoCodigo';

// Sem a API de área de transferência (HTTP num servidor interno), o botão usa a
// alternativa e, se ela também falhar, avisa em vez de ficar calado.
describe('botão Copiar', () => {
  afterEach(() => vi.restoreAllMocks());

  function semClipboard() {
    Object.defineProperty(navigator, 'clipboard', {value: undefined, configurable: true});
  }

  it('usa a alternativa quando não há navigator.clipboard', async () => {
    semClipboard();
    const exec = vi.fn(() => true);
    Object.defineProperty(document, 'execCommand', {value: exec, configurable: true});
    render(<BlocoCodigo codigo="npm test" />);
    await userEvent.click(screen.getByRole('button', {name: 'Copiar'}));
    expect(exec).toHaveBeenCalledWith('copy');
    expect(screen.getByRole('button', {name: 'Copiado ✓'})).toBeInTheDocument();
  });

  it('avisa quando nenhuma forma de copiar funciona', async () => {
    semClipboard();
    Object.defineProperty(document, 'execCommand', {value: () => false, configurable: true});
    render(<BlocoCodigo codigo="npm test" />);
    await userEvent.click(screen.getByRole('button', {name: 'Copiar'}));
    expect(screen.getByRole('button', {name: 'Selecione e copie'})).toBeInTheDocument();
    expect(screen.getByText(/Selecione o texto e use Ctrl\+C/)).toBeInTheDocument();
  });
});
