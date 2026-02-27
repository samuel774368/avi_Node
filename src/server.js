import express from "express";
import { criarTarefa, listarTarefas } from "./dados.js";

const app = express();
const PORTA = 3000;

app.use(express.json());

// Rota “ping” opcional (ajuda a testar rapidinho se o servidor tá no ar)
app.get("/", (req, res) => {
  res.status(200).json({ status: "ok", nome: "AV1 API", data: new Date().toISOString() });
});

// GET /tarefas -> lista tudo
app.get("/tarefas", (req, res) => {
  const tarefas = listarTarefas();
  res.status(200).json(tarefas);
});

// POST /tarefas -> cria nova tarefa
app.post("/tarefas", (req, res) => {
  const { titulo } = req.body ?? {};

  if (!titulo || String(titulo).trim() === "") {
    return res.status(400).json({ erro: "Título é obrigatório." });
  }

  const novaTarefa = criarTarefa({ titulo: String(titulo).trim() });
  return res.status(201).json(novaTarefa);
});

app.listen(PORTA, () => {
  console.log(`Servidor rodando em http://localhost:${PORTA}`);
});
