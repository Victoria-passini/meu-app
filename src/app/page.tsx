import { Tarefa } from '@/hooks/types';
import ListaTarefas from '@/components/ListaTarefas';

// Função que simula uma busca no banco de dados ou API diretamente no servidor
async function buscarTarefasDaAPI(): Promise<Tarefa[]> {
  return Promise.resolve([
    { id: 1, titulo: 'Aprender Next.js 15 e App Router', concluida: true },
    { id: 2, titulo: 'Configurar e dominar o ambiente do Jest', concluida: true },
  ]);
}

// Este é um Server Component puro (não tem 'use client')
export default async function Home() {
  const tarefasIniciais = await buscarTarefasDaAPI();

  return (
    <main className="min-h-screen bg-gray-50 py-10 px-4 flex flex-col items-center">
      <ListaTarefas tarefasIniciais={tarefasIniciais} />
    </main>
  );
}
