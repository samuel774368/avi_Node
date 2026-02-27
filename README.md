# AV1 — API simples em Node.js + Express (dados em memória)

API mínima para a **1ª parte da AV1**, com:
- Node + Express
- ES Modules (`"type": "module"`)
- Dados em memória (array de objetos)
- Rotas HTTP: **GET** e **POST**
- Validação mínima (status **400**)

## Requisitos
- Node.js 18+ (recomendado)

## Como rodar
1) Instale as dependências:

```powershell
npm install
```

2) Rode o servidor:

```powershell
npm run dev
```

O servidor sobe em `http://localhost:3000`.

## Rotas

### GET /tarefas
Retorna a lista de tarefas.
- **Status**: 200

Exemplo de resposta:

```json
[
  { "id": 1, "titulo": "Estudar Node", "concluida": false },
  { "id": 2, "titulo": "Fazer telas no Figma", "concluida": true }
]
```

### POST /tarefas
Cria uma nova tarefa.
- **Status**: 201 (sucesso)
- **Status**: 400 (validação)

Body (JSON):

```json
{ "titulo": "Minha nova tarefa" }
```

Exemplo de erro (status 400):

```json
{ "erro": "Título é obrigatório." }
```

## Observações
- Os dados ficam apenas em memória: ao reiniciar o servidor, volta ao estado inicial.
- A rota `GET /` existe só como *ping* (facilita testar se tá online).
