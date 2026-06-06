const express = require("express");
const cors = require("cors");

const tarefaRoutes = require("./routes/tarefaRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    mensagem: "API de Tarefas funcionando!"
  });
});

app.use("/tarefas", tarefaRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});