import { render, screen, fireEvent } from '@testing-library/react';
import NovaTarefa from '@/components/NovaTarefa';

describe('Componente NovaTarefa', () => {
  it('deve renderizar o input e o botão corretamente', () => {
    render(<NovaTarefa onAdicionarTarefa={jest.fn()} />);

    // .toBeTruthy() apenas checa se o elemento foi encontrado na tela, sem erro!
    expect(screen.getByPlaceholderText('Digite uma nova tarefa...')).toBeTruthy();
    expect(screen.getByRole('button', { name: /adicionar/i })).toBeTruthy();
  });

  it('deve mostrar mensagem de erro ao tentar submeter o campo vazio', () => {
    render(<NovaTarefa onAdicionarTarefa={jest.fn()} />);
    
    const botao = screen.getByRole('button', { name: /adicionar/i });
    fireEvent.click(botao);

    const mensagemErro = screen.getByRole('alert');
    expect(mensagemErro.textContent).toBe('O título da tarefa não pode estar vazio.');
  });

  it('deve chamar a função onAdicionarTarefa e limpar o campo quando o texto for válido', () => {
    const mockAdicionar = jest.fn();
    render(<NovaTarefa onAdicionarTarefa={mockAdicionar} />);

    const input = screen.getByPlaceholderText('Digite uma nova tarefa...');
    const botao = screen.getByRole('button', { name: /adicionar/i });

    fireEvent.change(input, { target: { value: 'Minha nova tarefa linda' } });
    fireEvent.click(botao);

    expect(mockAdicionar).toHaveBeenCalledWith('Minha nova tarefa linda');
    expect((input as HTMLInputElement).value).toBe('');
  });
});
