CREATE DATABASE tarefas_db;

\c tarefas_db;

CREATE TABLE IF NOT EXISTS tarefas (
    id SERIAL PRIMARY KEY,
    titulo VARCHAR(255) NOT NULL,
    concluida BOOLEAN DEFAULT false,
    data_criacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO tarefas (titulo, concluida) VALUES
('Estudar Express', false),
('Fazer exercícios', true),
('Revisar middlewares', false);