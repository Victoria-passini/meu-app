import { renderHook } from '@testing-library/react';
import { useContadorDeTarefas } from '@/hooks/useContadorDeTarefas';
import { Tarefa } from '@/hooks/types';

describe('useContadorDeTarefas', () => {
  it('deve retornar zero quando a lista de tarefas estiver vazia', () => {
    const tarefasVazias: Tarefa[] = [];
    const { result } = renderHook(() => useContadorDeTarefas(tarefasVazias));
    
    expect(result.current.total).toBe(0);
  });

  it('deve retornar a quantidade correta de tarefas na lista', () => {
    const listaDeTarefas: Tarefa[] = [
      { id: 1, titulo: 'Estudar Next.js 15', concluida: false },
      { id: 2, titulo: 'Escrever testes unitários', concluida: true },
    ];
    const { result } = renderHook(() => useContadorDeTarefas(listaDeTarefas));
    
    expect(result.current.total).toBe(2);
  });
});
