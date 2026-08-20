'use client';

import { useState } from 'react';
import { Tarefa } from '@/hooks/types';
import { useContadorDeTarefas } from '@/hooks/useContadorDeTarefas';
import NovaTarefa from '@/components/NovaTarefa';

interface ListaTarefasProps {
  tarefasIniciais: Tarefa[];
}

export default function ListaTarefas({ tarefasIniciais }: ListaTarefasProps) {
  const [tarefas, setTarefas] = useState<Tarefa[]>(tarefasIniciais);
  const { total } = useContadorDeTarefas(tarefas);

  const adicionarNovaTarefa = (titulo: string) => {
    const nova: Tarefa = {
      id: Date.now(),
      titulo,
      concluida: false,
    };
    setTarefas([...tarefas, nova]);
  };

  return (
    <div className="max-w-md w-full bg-white shadow-md rounded-xl p-6 border border-gray-100">
      <h1 className="text-2xl font-bold text-gray-800 mb-2 text-center">Gerenciador de Tarefas 📝</h1>
      <p className="text-sm font-medium text-blue-600 bg-blue-50 text-center py-1.5 rounded-md mb-6" data-testid="contador">
        Total de tarefas ativas: <span className="font-bold text-base">{total}</span>
      </p>
      <div className="mb-6">
        <NovaTarefa onAdicionarTarefa={adicionarNovaTarefa} />
      </div>
      <h2 className="text-lg font-semibold text-gray-700 mb-3">Sua lista:</h2>
      <ul className="space-y-2">
        {tarefas.map((tarefa) => (
          <li key={tarefa.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-100">
            <span className="text-sm text-gray-700">{tarefa.titulo}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
