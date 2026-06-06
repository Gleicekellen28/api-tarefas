const TarefaService = require("../services/tarefaService");

class TarefaController {

    static async listar(req, res) {
        try {

            const { concluida } = req.query;

            let tarefas;

            if (concluida !== undefined) {
                tarefas = await TarefaService.listarPorStatus(
                    concluida === "true"
                );
            } else {
                tarefas = await TarefaService.listarTarefas();
            }

            res.json({ tarefas });

        } catch (error) {

            console.error(error);

            res.status(500).json({
                erro: "Erro ao listar tarefas"
            });
        }
    }

    static async buscarPorId(req, res) {

        try {

            const id = parseInt(req.params.id);

            const tarefa = await TarefaService.buscarPorId(id);

            if (!tarefa) {
                return res.status(404).json({
                    erro: "Tarefa não encontrada"
                });
            }

            res.json(tarefa);

        } catch (error) {

            console.error(error);

            res.status(500).json({
                erro: "Erro ao buscar tarefa"
            });
        }
    }

    static async criar(req, res) {

        try {

            const { titulo, descricao } = req.body;

            const tarefa = await TarefaService.criarTarefa(
                titulo,
                descricao
            );

            res.status(201).json({
                mensagem: "Tarefa criada!",
                tarefa
            });

        } catch (error) {

            const status = error.status || 500;

            res.status(status).json({
                erro: error.message
            });
        }
    }

    static async atualizar(req, res) {

        try {

            const id = parseInt(req.params.id);

            const tarefa = await TarefaService.atualizarCompleto(
                id,
                req.body
            );

            res.json({
                mensagem: "Tarefa atualizada!",
                tarefa
            });

        } catch (error) {

            const status = error.status || 500;

            res.status(status).json({
                erro: error.message
            });
        }
    }

    static async deletar(req, res) {

        try {

            const id = parseInt(req.params.id);

            const tarefa = await TarefaService.deletarTarefa(id);

            res.json({
                mensagem: "Tarefa removida!",
                tarefa
            });

        } catch (error) {

            const status = error.status || 500;

            res.status(status).json({
                erro: error.message
            });
        }
    }
}

module.exports = TarefaController;