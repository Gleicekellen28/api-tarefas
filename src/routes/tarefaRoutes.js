const express = require("express");
const router = express.Router();

const TarefaController = require("../controllers/tarefaController");

router.get("/", TarefaController.listar);
router.get("/:id", TarefaController.buscarPorId);
router.post("/", TarefaController.criar);
router.put("/:id", TarefaController.atualizar);
router.delete("/:id", TarefaController.deletar);

module.exports = router;