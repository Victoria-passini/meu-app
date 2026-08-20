import { Tarefa } from './types';

// O hook recebe uma lista de tarefas e devolve o total de itens atual
export function useContadorDeTarefas(tarefas: Tarefa[]) {
  const total = tarefas.length;
  
  return {
    total
  };
}
