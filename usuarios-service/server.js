const express = require("express");
const app = express();
app.use(express.json());

let usuarios = [
  { id: 1, nome: "Ana", email: "ana@email.com" },
  { id: 2, nome: "Bruno", email: "bruno@email.com" },
  { id: 3, nome: "Carla", email: "carla@email.com" },
];

let proximoId = 4;

// Lista todos os usuários
app.get("/usuarios", (req, res) => {
  res.json(usuarios);
});

// Retorna um usuário específico
app.get("/usuarios/:id", (req, res) => {
  const usuario = usuarios.find((u) => u.id === parseInt(req.params.id));
  if (!usuario) return res.status(404).json({ erro: "Usuário não encontrado" });
  res.json(usuario);
});

// Cadastra um novo usuário
app.post("/usuarios", (req, res) => {
  const { nome, email } = req.body;
  const novoUsuario = { id: proximoId++, nome, email };
  usuarios.push(novoUsuario);
  res.status(201).json(novoUsuario);
});

app.listen(3002, () => console.log("usuarios-service rodando na porta 3002"));
