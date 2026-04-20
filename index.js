const express = require("express");
const app = express();

app.use(express.json());

const PORT = process.env.PORT || 3000;

// rota de chat
app.post("/chat", (req, res) => {
  const mensagem = req.body.mensagem;

  let resposta = "";

  if (mensagem.toLowerCase().includes("oi")) {
    resposta = "Olá! Como posso te ajudar?";
  } else if (mensagem.toLowerCase().includes("nome")) {
    resposta = "Sou um chat simples 😄";
  } else {
    resposta = "Não entendi muito bem, mas estou aprendendo!";
  }

  res.json({ resposta });
});

app.listen(PORT, () => {
  console.log("Servidor rodando 🚀");
});
