const pool = require("../config/pg");
const Tarefa = require("../models/Tarefa");

class TarefaRepository {

    static async findAll() {
        const result = await pool.query(
            "SELECT * FROM tarefas ORDER BY data_criacao DESC"
        );

        return result.rows.map(Tarefa.fromRow);
    }

    static async findByStatus(concluida) {
        const result = await pool.query(
            "SELECT * FROM tarefas WHERE concluida = $1",
            [concluida]
        );

        return result.rows.map(Tarefa.fromRow);
    }

    static async findById(id) {
        const result = await pool.query(
            "SELECT * FROM tarefas WHERE id = $1",
            [id]
        );

        return result.rows[0]
            ? Tarefa.fromRow(result.rows[0])
            : null;
    }

    static async create(titulo, descricao) {
        const result = await pool.query(
            "INSERT INTO tarefas (titulo, descricao) VALUES ($1, $2) RETURNING *",
            [titulo, descricao]
        );

        return Tarefa.fromRow(result.rows[0]);
    }

    static async update(id, data) {

        const { titulo, descricao, concluida } = data;

        const result = await pool.query(
            `UPDATE tarefas
             SET titulo = $1,
                 descricao = $2,
                 concluida = $3
             WHERE id = $4
             RETURNING *`,
            [titulo, descricao, concluida, id]
        );

        return result.rows[0]
            ? Tarefa.fromRow(result.rows[0])
            : null;
    }

    static async delete(id) {
        const result = await pool.query(
            "DELETE FROM tarefas WHERE id = $1 RETURNING *",
            [id]
        );

        return result.rows[0]
            ? Tarefa.fromRow(result.rows[0])
            : null;
    }
}

module.exports = TarefaRepository;