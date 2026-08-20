import { render, screen } from '@testing-library/react';
import ListaTarefas from '@/components/ListaTarefas';

describe('Renderização da Página de Tarefas', () => {
  it('deve renderizar corretamente os elementos iniciais e o valor do hook', () => {
    const tarefasMocadas = [
      { id: 1, titulo: 'Tarefa Teste 1', concluida: false },
      { id: 2, titulo: 'Tarefa Teste 2', concluida: false },
    ];

    render(<ListaTarefas tarefasIniciais={tarefasMocadas} />);

    // Verifica a renderização dos elementos encomendados pelo requisito
    expect(screen.getByText('Tarefa Teste 1')).toBeTruthy();
    expect(screen.getByText('Tarefa Teste 2')).toBeTruthy();
    
    // Verifica se o valor retornado pelo hook contador aparece corretamente na tela
    const contador = screen.getByTestId('contador');
    expect(contador.textContent).toContain('2');
  });
});
