'use client'; // Avisa ao Next.js que este componente usa interatividade do navegador

import { useState } from 'react';

interface NovaTarefaProps {
  onAdicionarTarefa: (titulo: string) => void;
}

export default function NovaTarefa({ onAdicionarTarefa }: NovaTarefaProps) {
  const [titulo, setTitulo] = useState('');
  const [erro, setErro] = useState('');

  const eSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // Impede a página de recarregar com o formulário

    // Validação simples: não aceita espaços vazios
    if (!titulo.trim()) {
      setErro('O título da tarefa não pode estar vazio.');
      return;
    }

    onAdicionarTarefa(titulo);
    setTitulo(''); // Limpa o campo após adicionar
    setErro('');   // Limpa o erro anterior
  };

  return (
    <form onSubmit={eSubmit} className="flex flex-col gap-2 p-4 bg-gray-100 rounded-lg">
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Digite uma nova tarefa..."
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          className="border p-2 rounded flex-1 text-black"
        />
        <button type="submit" className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600">
          Adicionar
        </button>
      </div>
      {erro && <p className="text-red-500 text-sm" role="alert">{erro}</p>}
    </form>
  );
}
