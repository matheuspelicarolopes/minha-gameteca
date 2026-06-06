const express = require("express");
const axios = require("axios");
const app = express();
app.use(express.json());

// Relação usuário <-> jogo
let biblioteca = [];

const CATALOGO_URL = "http://localhost:3001";
const USUARIOS_URL = "http://localhost:3002";

// Adiciona um jogo à biblioteca de um usuário
app.post("/biblioteca", (req, res) => {
  const { usuarioId, jogoId } = req.body;
  biblioteca.push({ usuarioId, jogoId });
  res.status(201).json({ mensagem: "Jogo adicionado à biblioteca" });
});

// Retorna o usuário com os jogos completos da sua biblioteca
app.get("/biblioteca/:usuarioId", async (req, res) => {
  const usuarioId = parseInt(req.params.usuarioId);

  try {
    // Busca os dados do usuário no usuarios-service
    const respostaUsuario = await axios.get(
      `${USUARIOS_URL}/usuarios/${usuarioId}`,
    );
    const usuario = respostaUsuario.data;

    // Filtra os jogoIds que esse usuário tem
    const jogoIds = biblioteca
      .filter((entry) => entry.usuarioId === usuarioId)
      .map((entry) => entry.jogoId);

    // Busca os dados de cada jogo no catalogo-service (em paralelo)
    const promessasJogos = jogoIds.map((jogoId) =>
      axios.get(`${CATALOGO_URL}/jogos/${jogoId}`),
    );
    const respostasJogos = await Promise.all(promessasJogos);
    const jogos = respostasJogos.map((r) => r.data);

    // Monta a resposta final
    res.json({ ...usuario, jogos });
  } catch (erro) {
    if (erro.code === "ECONNREFUSED") {
      return res.status(503).json({ erro: "Um dos serviços está fora do ar" });
    }
    if (erro.response?.status === 404) {
      return res.status(404).json({ erro: "Usuário ou jogo não encontrado" });
    }
    res.status(500).json({ erro: "Erro interno" });
  }
});

app.listen(3000, () => console.log("biblioteca-service rodando na porta 3000"));
