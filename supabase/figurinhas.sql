-- ============================================================
--  CATÁLOGO DE 60 FIGURINHAS — Meu Álbum Sáfico
--  Execute DEPOIS do schema.sql
--
--  Estrutura:
--  1-20   → Capas de livros (quiz)
--  21-50  → Capas de livros sortidas (sem quiz)
--  51-55  → Figurinhas Lendo Sáficos
--  56-60  → Figurinhas com frases sáficas
-- ============================================================

-- ─────────────────────────────────────────────────────────────
-- FIGURINHAS DE QUIZ (1-20) — Substituir com dados reais
-- Cada livro tem 2 perguntas; o sistema sorteia 1 para cada usuária
-- Adicione os capa_url e capa_bloqueada_url após fazer o upload das imagens
-- ─────────────────────────────────────────────────────────────
INSERT INTO figurinhas
  (numero, tipo, nome, autora, subtitulo,
   pergunta_1, resposta_1, variacoes_1,
   pergunta_2, resposta_2, variacoes_2,
   link_amazon)
VALUES

(1, 'quiz',
 'Amora',
 'Natalia Borges Polesso',
 'Contos sobre amor entre mulheres',
 'Qual o nome da autora de Amora?',
 'Natalia Borges Polesso',
 '["natalia polesso", "natália borges polesso", "natalia", "polesso"]',
 'Amora é um livro de contos ou romance?',
 'contos',
 '["livro de contos", "conto", "coletânea de contos"]',
 'https://amzn.to/exemplo1'),

(2, 'quiz',
 'As Vantagens de Ser Você',
 'Ray Tavares',
 NULL,
 'Qual o nome da autora de As Vantagens de Ser Você?',
 'Ray Tavares',
 '["ray", "tavares"]',
 'As Vantagens de Ser Você é ambientado em qual cidade?',
 'São Paulo',
 '["sp", "são paulo", "sao paulo"]',
 'https://amzn.to/exemplo2'),

(3, 'quiz',
 'Jardim para Duas',
 'Mazey Eddings',
 NULL,
 'Qual o nome da autora de Jardim para Duas?',
 'Mazey Eddings',
 '["mazey", "eddings"]',
 'Jardim para Duas foi traduzido de qual idioma?',
 'inglês',
 '["ingles", "inglês", "english"]',
 'https://amzn.to/exemplo3'),

(4, 'quiz',
 'Livro 4 — A definir',
 'Autora 4',
 NULL,
 'Pergunta 1 sobre o livro 4?',
 'Resposta 1',
 '[]',
 'Pergunta 2 sobre o livro 4?',
 'Resposta 2',
 '[]',
 NULL),

(5, 'quiz',
 'Livro 5 — A definir',
 'Autora 5',
 NULL,
 'Pergunta 1 sobre o livro 5?',
 'Resposta 1',
 '[]',
 'Pergunta 2 sobre o livro 5?',
 'Resposta 2',
 '[]',
 NULL),

(6, 'quiz',
 'Livro 6 — A definir',
 'Autora 6',
 NULL,
 'Pergunta 1 sobre o livro 6?',
 'Resposta 1',
 '[]',
 'Pergunta 2 sobre o livro 6?',
 'Resposta 2',
 '[]',
 NULL),

(7, 'quiz',
 'Livro 7 — A definir',
 'Autora 7',
 NULL,
 'Pergunta 1 sobre o livro 7?',
 'Resposta 1',
 '[]',
 'Pergunta 2 sobre o livro 7?',
 'Resposta 2',
 '[]',
 NULL),

(8, 'quiz',
 'Livro 8 — A definir',
 'Autora 8',
 NULL,
 'Pergunta 1 sobre o livro 8?',
 'Resposta 1',
 '[]',
 'Pergunta 2 sobre o livro 8?',
 'Resposta 2',
 '[]',
 NULL),

(9, 'quiz',
 'Livro 9 — A definir',
 'Autora 9',
 NULL,
 'Pergunta 1 sobre o livro 9?',
 'Resposta 1',
 '[]',
 'Pergunta 2 sobre o livro 9?',
 'Resposta 2',
 '[]',
 NULL),

(10, 'quiz',
 'Livro 10 — A definir',
 'Autora 10',
 NULL,
 'Pergunta 1 sobre o livro 10?',
 'Resposta 1',
 '[]',
 'Pergunta 2 sobre o livro 10?',
 'Resposta 2',
 '[]',
 NULL),

(11, 'quiz',
 'Livro 11 — A definir',
 'Autora 11',
 NULL,
 'Pergunta 1 sobre o livro 11?',
 'Resposta 1',
 '[]',
 'Pergunta 2 sobre o livro 11?',
 'Resposta 2',
 '[]',
 NULL),

(12, 'quiz',
 'Livro 12 — A definir',
 'Autora 12',
 NULL,
 'Pergunta 1 sobre o livro 12?',
 'Resposta 1',
 '[]',
 'Pergunta 2 sobre o livro 12?',
 'Resposta 2',
 '[]',
 NULL),

(13, 'quiz',
 'Livro 13 — A definir',
 'Autora 13',
 NULL,
 'Pergunta 1 sobre o livro 13?',
 'Resposta 1',
 '[]',
 'Pergunta 2 sobre o livro 13?',
 'Resposta 2',
 '[]',
 NULL),

(14, 'quiz',
 'Livro 14 — A definir',
 'Autora 14',
 NULL,
 'Pergunta 1 sobre o livro 14?',
 'Resposta 1',
 '[]',
 'Pergunta 2 sobre o livro 14?',
 'Resposta 2',
 '[]',
 NULL),

(15, 'quiz',
 'Livro 15 — A definir',
 'Autora 15',
 NULL,
 'Pergunta 1 sobre o livro 15?',
 'Resposta 1',
 '[]',
 'Pergunta 2 sobre o livro 15?',
 'Resposta 2',
 '[]',
 NULL),

(16, 'quiz',
 'Livro 16 — A definir',
 'Autora 16',
 NULL,
 'Pergunta 1 sobre o livro 16?',
 'Resposta 1',
 '[]',
 'Pergunta 2 sobre o livro 16?',
 'Resposta 2',
 '[]',
 NULL),

(17, 'quiz',
 'Livro 17 — A definir',
 'Autora 17',
 NULL,
 'Pergunta 1 sobre o livro 17?',
 'Resposta 1',
 '[]',
 'Pergunta 2 sobre o livro 17?',
 'Resposta 2',
 '[]',
 NULL),

(18, 'quiz',
 'Livro 18 — A definir',
 'Autora 18',
 NULL,
 'Pergunta 1 sobre o livro 18?',
 'Resposta 1',
 '[]',
 'Pergunta 2 sobre o livro 18?',
 'Resposta 2',
 '[]',
 NULL),

(19, 'quiz',
 'Livro 19 — A definir',
 'Autora 19',
 NULL,
 'Pergunta 1 sobre o livro 19?',
 'Resposta 1',
 '[]',
 'Pergunta 2 sobre o livro 19?',
 'Resposta 2',
 '[]',
 NULL),

(20, 'quiz',
 'Livro 20 — A definir',
 'Autora 20',
 NULL,
 'Pergunta 1 sobre o livro 20?',
 'Resposta 1',
 '[]',
 'Pergunta 2 sobre o livro 20?',
 'Resposta 2',
 '[]',
 NULL);

-- ─────────────────────────────────────────────────────────────
-- FIGURINHAS SORTIDAS (21-50) — Capas de livros sem quiz
-- Podem gerar repetidas. Sem raridade visual.
-- ─────────────────────────────────────────────────────────────
INSERT INTO figurinhas (numero, tipo, nome, autora, link_amazon)
VALUES
(21, 'sortida', 'Livro Sortido 21 — A definir', 'Autora 21', NULL),
(22, 'sortida', 'Livro Sortido 22 — A definir', 'Autora 22', NULL),
(23, 'sortida', 'Livro Sortido 23 — A definir', 'Autora 23', NULL),
(24, 'sortida', 'Livro Sortido 24 — A definir', 'Autora 24', NULL),
(25, 'sortida', 'Livro Sortido 25 — A definir', 'Autora 25', NULL),
(26, 'sortida', 'Livro Sortido 26 — A definir', 'Autora 26', NULL),
(27, 'sortida', 'Livro Sortido 27 — A definir', 'Autora 27', NULL),
(28, 'sortida', 'Livro Sortido 28 — A definir', 'Autora 28', NULL),
(29, 'sortida', 'Livro Sortido 29 — A definir', 'Autora 29', NULL),
(30, 'sortida', 'Livro Sortido 30 — A definir', 'Autora 30', NULL),
(31, 'sortida', 'Livro Sortido 31 — A definir', 'Autora 31', NULL),
(32, 'sortida', 'Livro Sortido 32 — A definir', 'Autora 32', NULL),
(33, 'sortida', 'Livro Sortido 33 — A definir', 'Autora 33', NULL),
(34, 'sortida', 'Livro Sortido 34 — A definir', 'Autora 34', NULL),
(35, 'sortida', 'Livro Sortido 35 — A definir', 'Autora 35', NULL),
(36, 'sortida', 'Livro Sortido 36 — A definir', 'Autora 36', NULL),
(37, 'sortida', 'Livro Sortido 37 — A definir', 'Autora 37', NULL),
(38, 'sortida', 'Livro Sortido 38 — A definir', 'Autora 38', NULL),
(39, 'sortida', 'Livro Sortido 39 — A definir', 'Autora 39', NULL),
(40, 'sortida', 'Livro Sortido 40 — A definir', 'Autora 40', NULL),
(41, 'sortida', 'Livro Sortido 41 — A definir', 'Autora 41', NULL),
(42, 'sortida', 'Livro Sortido 42 — A definir', 'Autora 42', NULL),
(43, 'sortida', 'Livro Sortido 43 — A definir', 'Autora 43', NULL),
(44, 'sortida', 'Livro Sortido 44 — A definir', 'Autora 44', NULL),
(45, 'sortida', 'Livro Sortido 45 — A definir', 'Autora 45', NULL),
(46, 'sortida', 'Livro Sortido 46 — A definir', 'Autora 46', NULL),
(47, 'sortida', 'Livro Sortido 47 — A definir', 'Autora 47', NULL),
(48, 'sortida', 'Livro Sortido 48 — A definir', 'Autora 48', NULL),
(49, 'sortida', 'Livro Sortido 49 — A definir', 'Autora 49', NULL),
(50, 'sortida', 'Livro Sortido 50 — A definir', 'Autora 50', NULL);

-- ─────────────────────────────────────────────────────────────
-- FIGURINHAS LENDO SÁFICOS (51-55)
-- Podem ter raridade visual
-- ─────────────────────────────────────────────────────────────
INSERT INTO figurinhas (numero, tipo, nome, raridade)
VALUES
(51, 'ls', 'LS: Logo Clássica',    'comum'),
(52, 'ls', 'LS: Logo Especial',    'rara'),
(53, 'ls', 'LS: Mascote Leitora',  'comum'),
(54, 'ls', 'LS: Edição Pride',     'especial'),
(55, 'ls', 'LS: Fundadora',        'rara');

-- ─────────────────────────────────────────────────────────────
-- FIGURINHAS DE FRASES (56-60)
-- Frases sobre literatura sáfica. Podem ter raridade visual.
-- ─────────────────────────────────────────────────────────────
INSERT INTO figurinhas (numero, tipo, nome, subtitulo, raridade)
VALUES
(56, 'frase', 'Amor entre páginas',     'Toda leitura é um ato de amor',                       'comum'),
(57, 'frase', 'Sáficas leem',           'Porque a literatura nos salva',                        'comum'),
(58, 'frase', 'Coragem de existir',      'Histórias que nos ensinam a ser',                     'rara'),
(59, 'frase', 'Nós existimos',          'A representação importa. Sempre.',                     'rara'),
(60, 'frase', 'Álbum Completo',         'Completei meu Álbum Sáfico 🌸',                       'especial');

-- ─────────────────────────────────────────────────────────────
-- ATUALIZAR IDs DAS AÇÕES DE CLIQUE
-- Execute após inserir as figurinhas e definir quais figuras
-- cada ação vai liberar. Ajuste os figurinha_id conforme necessário.
-- ─────────────────────────────────────────────────────────────
-- Exemplo: WhatsApp libera figurinha 31 (primeira sortida)
UPDATE acoes_clique SET figurinha_id = 31 WHERE tipo = 'whatsapp';
UPDATE acoes_clique SET figurinha_id = 32 WHERE tipo = 'instagram';
UPDATE acoes_clique SET figurinha_id = 33 WHERE tipo = 'tiktok';
UPDATE acoes_clique SET figurinha_id = 34 WHERE tipo = 'x';
UPDATE acoes_clique SET figurinha_id = 35 WHERE tipo = 'compartilhar';
