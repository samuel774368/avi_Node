// Dados em memória + funções auxiliares
// Mantém bem simples pra servir de base pra 2ª parte da AV1.

let proximoId = 3;

export const tarefas = [
  { id: 1, titulo: "Estudar Node", concluida: false },
  { id: 2, titulo: "Fazer telas no Figma", concluida: true }
];

export function listarTarefas() {
  return tarefas;
}

export function criarTarefa({ titulo }) {
  const novaTarefa = {
    id: proximoId++,
    titulo,
    concluida: false
  };

  tarefas.push(novaTarefa);
  return novaTarefa;
}
