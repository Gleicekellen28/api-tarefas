CREATE DATABASE tarefas_db;

\c tarefas_db;

CREATE TABLE IF NOT EXISTS tarefas (
    id SERIAL PRIMARY KEY,
    titulo VARCHAR(255) NOT NULL,
    descricao TEXT,
    concluida BOOLEAN DEFAULT false,
    data_criacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO tarefas (titulo, descricao, concluida) VALUES
('Estudar Express', 'Aprender rotas e middlewares', false),
('Fazer exercícios', 'Praticar Node.js', true),
('Revisar middlewares', 'Revisão para prova', false);