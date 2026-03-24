-- Criação do banco
CREATE DATABASE IF NOT EXISTS bd_sistema;
USE bd_sistema;

-- =========================
-- TABELA USUARIO
-- =========================
CREATE TABLE usuario (
  id_usuario INT AUTO_INCREMENT PRIMARY KEY,
  tipo ENUM('PF','PJ') NOT NULL,
  email VARCHAR(120) NOT NULL UNIQUE,
  senha VARCHAR(255) NOT NULL,
  data_criacao DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- =========================
-- TABELA PESSOA FISICA
-- =========================
CREATE TABLE pessoa_fisica (
  id_pf INT AUTO_INCREMENT PRIMARY KEY,
  id_usuario INT NOT NULL,
  nome VARCHAR(120) NOT NULL,
  cpf CHAR(11) NOT NULL,
  data_nascimento DATE NOT NULL,
  telefone VARCHAR(20),
  
  CONSTRAINT fk_pf_usuario
  FOREIGN KEY (id_usuario) REFERENCES usuario(id_usuario)
  ON DELETE CASCADE
) ENGINE=InnoDB;

-- =========================
-- TABELA PESSOA JURIDICA
-- =========================
CREATE TABLE pessoa_juridica (
  id_pj INT AUTO_INCREMENT PRIMARY KEY,
  id_usuario INT NOT NULL UNIQUE,
  razao_social VARCHAR(150) NOT NULL,
  nome_fantasia VARCHAR(150),
  cnpj CHAR(14) NOT NULL UNIQUE,
  inscricao_estadual VARCHAR(20),
  telefone VARCHAR(20),

  CONSTRAINT fk_pj_usuario
  FOREIGN KEY (id_usuario) REFERENCES usuario(id_usuario)
  ON DELETE CASCADE
) ENGINE=InnoDB;

-- =========================
-- TABELA SOCIO
-- =========================
CREATE TABLE socio_majoritario (
  id_socio INT AUTO_INCREMENT PRIMARY KEY,
  id_usuario_pj INT NOT NULL,
  nome VARCHAR(120) NOT NULL,
  cpf CHAR(11) NOT NULL UNIQUE,
  data_nascimento DATE,

  CONSTRAINT fk_socio_pj
  FOREIGN KEY (id_usuario_pj) REFERENCES pessoa_juridica(id_pj)
  ON DELETE CASCADE
) ENGINE=InnoDB;

-- =========================
-- TABELA ANUNCIO DE VAGA
-- =========================
CREATE TABLE anuncio_vaga (
  id_anuncio INT AUTO_INCREMENT PRIMARY KEY,
  id_usuario_pj INT NOT NULL,
  nome_anuncio VARCHAR(200) NOT NULL,
  descricao TEXT NOT NULL,
  requisitos TEXT,
  salario DECIMAL(10,2),
  foto_empresa VARCHAR(255),
  foto_vaga VARCHAR(255),
  data_publicacao DATETIME DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT fk_anuncio_pj
  FOREIGN KEY (id_usuario_pj) REFERENCES pessoa_juridica(id_pj)
  ON DELETE CASCADE
) ENGINE=InnoDB;

-- =========================
-- TABELA CANDIDATURA
-- =========================
CREATE TABLE candidatura (
  id_candidatura INT AUTO_INCREMENT PRIMARY KEY,
  id_anuncio INT NOT NULL,
  id_usuario_pf INT NOT NULL,
  data_candidatura DATETIME DEFAULT CURRENT_TIMESTAMP,
  status ENUM('Enviado','Em análise','Aprovado','Reprovado') DEFAULT 'Enviado',

  CONSTRAINT fk_candidatura_anuncio
  FOREIGN KEY (id_anuncio) REFERENCES anuncio_vaga(id_anuncio)
  ON DELETE CASCADE,

  CONSTRAINT fk_candidatura_pf
  FOREIGN KEY (id_usuario_pf) REFERENCES pessoa_fisica(id_pf)
  ON DELETE CASCADE
) ENGINE=InnoDB;

-- =========================
-- DADOS DE TESTE (OPCIONAL)
-- =========================

INSERT INTO usuario (tipo, email, senha) VALUES
('PF', 'ale@gmail.com', '123'),
('PJ', 'empresa@gmail.com', '123');

INSERT INTO pessoa_fisica (id_usuario, nome, cpf, data_nascimento)
VALUES (1, 'Ale', '22222222222', '2000-01-01');

INSERT INTO pessoa_juridica (id_usuario, razao_social, cnpj)
VALUES (2, 'Empresa Teste LTDA', '77777777777777');

INSERT INTO anuncio_vaga (id_usuario_pj, nome_anuncio, descricao)
VALUES (1, 'Vaga Dev', 'Trabalhar com sistema');

INSERT INTO candidatura (id_anuncio, id_usuario_pf)
VALUES (1, 1);