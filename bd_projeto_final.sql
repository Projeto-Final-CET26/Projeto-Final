-- --------------------------------------------------------
-- Anfitrião:                    127.0.0.1
-- Versão do servidor:           8.4.3 - MySQL Community Server - GPL
-- SO do servidor:               Win64
-- HeidiSQL Versão:              12.17.0.7270
-- --------------------------------------------------------

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET NAMES utf8 */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;


-- A despejar estrutura da base de dados para projeto_final
CREATE DATABASE IF NOT EXISTS `projeto_final` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;
USE `projeto_final`;

-- A despejar estrutura para tabela projeto_final.campo
DROP TABLE IF EXISTS `campo`;
CREATE TABLE IF NOT EXISTS `campo` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nome` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `morada` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `cidade` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `capacidade` int NOT NULL DEFAULT (0),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- A despejar dados para tabela projeto_final.campo: ~0 rows (aproximadamente)
INSERT INTO `campo` (`id`, `nome`, `morada`, `cidade`, `capacidade`) VALUES
	(1, 'Lusitano da Luz', '', '', 0);

-- A despejar estrutura para tabela projeto_final.categoria_metricas
DROP TABLE IF EXISTS `categoria_metricas`;
CREATE TABLE IF NOT EXISTS `categoria_metricas` (
  `id` int NOT NULL AUTO_INCREMENT,
  `desc` varchar(50) COLLATE utf8mb4_general_ci NOT NULL DEFAULT '0',
  `desporto_id` int NOT NULL DEFAULT '0',
  PRIMARY KEY (`id`),
  KEY `FK_categoria_metricas_desportos` (`desporto_id`),
  CONSTRAINT `FK_categoria_metricas_desportos` FOREIGN KEY (`desporto_id`) REFERENCES `desportos` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=52 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- A despejar dados para tabela projeto_final.categoria_metricas: ~17 rows (aproximadamente)
INSERT INTO `categoria_metricas` (`id`, `desc`, `desporto_id`) VALUES
	(35, 'Ataque', 1),
	(36, 'Defesa', 1),
	(37, 'Posses e Transição', 1),
	(38, 'Disciplina e Faltas', 1),
	(39, 'Ataque', 2),
	(40, 'Defesa', 2),
	(41, 'Construção e Passe', 2),
	(42, 'Bolas Paradas', 2),
	(43, 'Disciplina e Faltas', 2),
	(44, 'Ataque', 3),
	(45, 'Defesa e Bloco', 3),
	(46, 'Serviço e Receção', 3),
	(47, 'Ocorrências e Faltas', 3),
	(48, 'Ataque', 4),
	(49, 'Defesa e Guarda-Redes', 4),
	(50, 'Transição', 4),
	(51, 'Disciplina e Sanções', 4);

-- A despejar estrutura para tabela projeto_final.competicao
DROP TABLE IF EXISTS `competicao`;
CREATE TABLE IF NOT EXISTS `competicao` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nome` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL DEFAULT '0',
  `tipo_competicao` int NOT NULL DEFAULT (0),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- A despejar dados para tabela projeto_final.competicao: ~0 rows (aproximadamente)

-- A despejar estrutura para tabela projeto_final.coordenadas_metrica
DROP TABLE IF EXISTS `coordenadas_metrica`;
CREATE TABLE IF NOT EXISTS `coordenadas_metrica` (
  `id` int NOT NULL AUTO_INCREMENT,
  `registo_metrica_id` int NOT NULL DEFAULT '0',
  `posicao_X` decimal(20,6) NOT NULL,
  `posicao_Y` decimal(20,6) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `FK__metricas_id` (`registo_metrica_id`) USING BTREE,
  CONSTRAINT `FK_coordenadas_metrica_registo_metrica` FOREIGN KEY (`registo_metrica_id`) REFERENCES `registo_metrica` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- A despejar dados para tabela projeto_final.coordenadas_metrica: ~1 rows (aproximadamente)
INSERT INTO `coordenadas_metrica` (`id`, `registo_metrica_id`, `posicao_X`, `posicao_Y`) VALUES
	(7, 43, 90.070000, 38.980000),
	(8, 44, 88.640000, 60.140000);

-- A despejar estrutura para tabela projeto_final.desportos
DROP TABLE IF EXISTS `desportos`;
CREATE TABLE IF NOT EXISTS `desportos` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nome` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL DEFAULT '0',
  `icone_url` text CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- A despejar dados para tabela projeto_final.desportos: ~4 rows (aproximadamente)
INSERT INTO `desportos` (`id`, `nome`, `icone_url`) VALUES
	(1, 'Basquetebol', NULL),
	(2, 'Futebol', NULL),
	(3, 'Voleibol', NULL),
	(4, 'Andebol', NULL);

-- A despejar estrutura para tabela projeto_final.epoca
DROP TABLE IF EXISTS `epoca`;
CREATE TABLE IF NOT EXISTS `epoca` (
  `id` int NOT NULL AUTO_INCREMENT,
  `epoca` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=29 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- A despejar dados para tabela projeto_final.epoca: ~27 rows (aproximadamente)
INSERT INTO `epoca` (`id`, `epoca`) VALUES
	(2, '2000/2001'),
	(3, '2001/2002'),
	(4, '2002/2003'),
	(5, '2003/2004'),
	(6, '2004/2005'),
	(7, '2005/2006'),
	(8, '2006/2007'),
	(9, '2007/2008'),
	(10, '2008/2009'),
	(11, '2009/2010'),
	(12, '2010/2011'),
	(13, '2011/2012'),
	(14, '2012/2013'),
	(15, '2013/2014'),
	(16, '2014/2015'),
	(17, '2015/2016'),
	(18, '2016/2017'),
	(19, '2017/2018'),
	(20, '2018/2019'),
	(21, '2019/2020'),
	(22, '2020/2021'),
	(23, '2021/2022'),
	(24, '2022/2023'),
	(25, '2023/2024'),
	(26, '2024/2025'),
	(27, '2025/2026'),
	(28, '2026/2027');

-- A despejar estrutura para tabela projeto_final.equipa
DROP TABLE IF EXISTS `equipa`;
CREATE TABLE IF NOT EXISTS `equipa` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nome` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL DEFAULT '0',
  `campo_id` int DEFAULT NULL,
  `liga_id` int DEFAULT NULL,
  `desporto_id` int NOT NULL,
  `cidade` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `ano_fundacao` year DEFAULT NULL,
  `logo_url` text CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci,
  PRIMARY KEY (`id`),
  KEY `FK_equipa_campo` (`campo_id`),
  KEY `FK_equipa_desportos` (`desporto_id`),
  KEY `FK_equipa_liga` (`liga_id`),
  CONSTRAINT `FK_equipa_campo` FOREIGN KEY (`campo_id`) REFERENCES `campo` (`id`),
  CONSTRAINT `FK_equipa_desportos` FOREIGN KEY (`desporto_id`) REFERENCES `desportos` (`id`),
  CONSTRAINT `FK_equipa_liga` FOREIGN KEY (`liga_id`) REFERENCES `liga` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- A despejar dados para tabela projeto_final.equipa: ~7 rows (aproximadamente)
INSERT INTO `equipa` (`id`, `nome`, `campo_id`, `liga_id`, `desporto_id`, `cidade`, `ano_fundacao`, `logo_url`) VALUES
	(1, 'Lusitano FC', 1, 52, 2, 'Évora', '2026', 'klknlmk'),
	(2, 'Atlético Lusitano FC', 1, 52, 2, 'Évora', '1954', ''),
	(3, 'Sporting Clube Alentejano', 1, 52, 2, 'Beja', '1962', ''),
	(4, 'Atlético Lusitano FC', 1, 52, 2, 'Évora', '1954', ''),
	(5, 'Sporting Clube Alentejano', 1, 52, 2, 'Beja', '1962', ''),
	(6, 'Benfica', 1, 50, 2, 'Lisboa', '1904', NULL),
	(8, 'Drenas FC', NULL, 50, 1, 'Évora', '1980', NULL);

-- A despejar estrutura para tabela projeto_final.gestor
DROP TABLE IF EXISTS `gestor`;
CREATE TABLE IF NOT EXISTS `gestor` (
  `id` int NOT NULL AUTO_INCREMENT,
  `primeiro_nome` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `apelido` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `equipa_id` int DEFAULT NULL,
  `utilizador_id` int NOT NULL,
  PRIMARY KEY (`id`),
  KEY `FK_gestor_equipa` (`equipa_id`),
  KEY `FK_gestor_utilizadores` (`utilizador_id`),
  CONSTRAINT `FK_gestor_equipa` FOREIGN KEY (`equipa_id`) REFERENCES `equipa` (`id`),
  CONSTRAINT `FK_gestor_utilizadores` FOREIGN KEY (`utilizador_id`) REFERENCES `utilizadores` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- A despejar dados para tabela projeto_final.gestor: ~0 rows (aproximadamente)

-- A despejar estrutura para tabela projeto_final.gestor_equipas
DROP TABLE IF EXISTS `gestor_equipas`;
CREATE TABLE IF NOT EXISTS `gestor_equipas` (
  `id` int DEFAULT NULL,
  `gestor_id` int DEFAULT NULL,
  `equipa_id` int DEFAULT NULL,
  KEY `FK_gestor_equipas_gestor` (`gestor_id`),
  KEY `FK_gestor_equipas_equipa` (`equipa_id`),
  CONSTRAINT `FK_gestor_equipas_equipa` FOREIGN KEY (`equipa_id`) REFERENCES `equipa` (`id`) ON DELETE CASCADE,
  CONSTRAINT `FK_gestor_equipas_gestor` FOREIGN KEY (`gestor_id`) REFERENCES `gestor` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- A despejar dados para tabela projeto_final.gestor_equipas: ~0 rows (aproximadamente)

-- A despejar estrutura para tabela projeto_final.jogador
DROP TABLE IF EXISTS `jogador`;
CREATE TABLE IF NOT EXISTS `jogador` (
  `id` int NOT NULL AUTO_INCREMENT,
  `primeiro_nome` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL DEFAULT '0',
  `apelido` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `nacionalidade` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `data_nascimento` date NOT NULL,
  `altura_cm` float NOT NULL,
  `peso_kg` float NOT NULL,
  `foto_url` text CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci,
  `numero_camisola` int NOT NULL,
  `equipa_id` int NOT NULL,
  `desporto_id` int NOT NULL,
  `posicao` int NOT NULL,
  `utilizador_id` int DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FK_jogador_desportos` (`desporto_id`),
  KEY `FK_jogador_posicoes` (`posicao`),
  KEY `FK_jogador_utilizadores` (`utilizador_id`),
  KEY `FK_jogador_equipa` (`equipa_id`),
  CONSTRAINT `FK_jogador_desportos` FOREIGN KEY (`desporto_id`) REFERENCES `desportos` (`id`),
  CONSTRAINT `FK_jogador_equipa` FOREIGN KEY (`equipa_id`) REFERENCES `equipa` (`id`),
  CONSTRAINT `FK_jogador_posicoes` FOREIGN KEY (`posicao`) REFERENCES `posicoes` (`id`),
  CONSTRAINT `FK_jogador_utilizadores` FOREIGN KEY (`utilizador_id`) REFERENCES `utilizadores` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=53 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- A despejar dados para tabela projeto_final.jogador: ~51 rows (aproximadamente)
INSERT INTO `jogador` (`id`, `primeiro_nome`, `apelido`, `nacionalidade`, `data_nascimento`, `altura_cm`, `peso_kg`, `foto_url`, `numero_camisola`, `equipa_id`, `desporto_id`, `posicao`, `utilizador_id`) VALUES
	(2, 'Cristiano', 'Ronaldo', 'Português', '2026-11-03', 180, 75, NULL, 7, 1, 2, 15, NULL),
	(3, 'Tiago', 'Ferreira', 'Portuguesa', '1998-03-14', 189, 82, NULL, 1, 2, 2, 6, NULL),
	(4, 'Rafael', 'Mendes', 'Portuguesa', '2001-07-22', 187, 80.5, NULL, 12, 2, 2, 6, NULL),
	(5, 'Lucas', 'Oliveira', 'Brasileira', '2003-11-05', 191, 84, NULL, 24, 2, 2, 6, NULL),
	(6, 'Diogo', 'Almeida', 'Portuguesa', '1997-02-19', 186, 79, NULL, 4, 2, 2, 7, NULL),
	(7, 'Henrique', 'Silva', 'Portuguesa', '1999-09-10', 188, 81.5, NULL, 5, 2, 2, 7, NULL),
	(8, 'Mateus', 'Rocha', 'Brasileira', '2000-04-28', 185, 78, NULL, 15, 2, 2, 7, NULL),
	(9, 'André', 'Carvalho', 'Portuguesa', '2004-01-17', 184, 76.5, NULL, 22, 2, 2, 7, NULL),
	(10, 'Gonçalo', 'Costa', 'Portuguesa', '1998-06-03', 178, 73, NULL, 2, 2, 2, 8, NULL),
	(11, 'Vasco', 'Pinto', 'Portuguesa', '2002-10-12', 179, 74, NULL, 13, 2, 2, 8, NULL),
	(12, 'Pedro', 'Marques', 'Portuguesa', '1997-12-08', 177, 72.5, NULL, 3, 2, 2, 9, NULL),
	(13, 'Fábio', 'Sousa', 'Portuguesa', '2003-05-25', 176, 71, NULL, 14, 2, 2, 9, NULL),
	(14, 'Rúben', 'Lopes', 'Portuguesa', '1996-08-15', 182, 76, NULL, 6, 2, 2, 10, NULL),
	(15, 'Tomás', 'Nunes', 'Portuguesa', '2001-01-30', 180, 74.5, NULL, 16, 2, 2, 10, NULL),
	(16, 'Bruno', 'Gomes', 'Portuguesa', '1998-11-21', 179, 73.5, NULL, 8, 2, 2, 11, NULL),
	(17, 'Daniel', 'Ribeiro', 'Portuguesa', '2002-04-11', 181, 75, NULL, 18, 2, 2, 11, NULL),
	(18, 'Miguel', 'Teixeira', 'Portuguesa', '1999-03-07', 178, 72, NULL, 10, 2, 2, 12, NULL),
	(19, 'Artur', 'Cardoso', 'Brasileira', '2002-09-19', 177, 71.5, NULL, 20, 2, 2, 12, NULL),
	(20, 'Francisco', 'Martins', 'Portuguesa', '2000-02-14', 176, 70.5, NULL, 7, 2, 2, 13, NULL),
	(21, 'Rodrigo', 'Pereira', 'Portuguesa', '2003-08-29', 175, 69.5, NULL, 17, 2, 2, 13, NULL),
	(22, 'João', 'Antunes', 'Portuguesa', '1998-05-02', 177, 71, NULL, 11, 2, 2, 14, NULL),
	(23, 'Samuel', 'Araújo', 'Angolana', '2001-12-16', 179, 73, NULL, 21, 2, 2, 14, NULL),
	(24, 'Guilherme', 'Moreira', 'Portuguesa', '1997-07-04', 186, 81, NULL, 9, 2, 2, 15, NULL),
	(25, 'Gabriel', 'Santos', 'Brasileira', '2000-10-23', 185, 80, NULL, 19, 2, 2, 15, NULL),
	(26, 'David', 'Correia', 'Portuguesa', '2002-06-18', 183, 78.5, NULL, 23, 2, 2, 15, NULL),
	(27, 'Bernardo', 'Fonseca', 'Portuguesa', '2004-03-11', 184, 77.5, NULL, 25, 2, 2, 15, NULL),
	(28, 'Tiago', 'Ferreira', 'Portuguesa', '1998-03-14', 189, 82, NULL, 1, 4, 2, 6, NULL),
	(29, 'Rafael', 'Mendes', 'Portuguesa', '2001-07-22', 187, 80.5, NULL, 12, 4, 2, 6, NULL),
	(30, 'Lucas', 'Oliveira', 'Brasileira', '2003-11-05', 191, 84, NULL, 24, 4, 2, 6, NULL),
	(31, 'Diogo', 'Almeida', 'Portuguesa', '1997-02-19', 186, 79, NULL, 4, 4, 2, 7, NULL),
	(32, 'Henrique', 'Silva', 'Portuguesa', '1999-09-10', 188, 81.5, NULL, 5, 4, 2, 7, NULL),
	(33, 'Mateus', 'Rocha', 'Brasileira', '2000-04-28', 185, 78, NULL, 15, 4, 2, 7, NULL),
	(34, 'André', 'Carvalho', 'Portuguesa', '2004-01-17', 184, 76.5, NULL, 22, 4, 2, 7, NULL),
	(35, 'Gonçalo', 'Costa', 'Portuguesa', '1998-06-03', 178, 73, NULL, 2, 4, 2, 8, NULL),
	(36, 'Vasco', 'Pinto', 'Portuguesa', '2002-10-12', 179, 74, NULL, 13, 4, 2, 8, NULL),
	(37, 'Pedro', 'Marques', 'Portuguesa', '1997-12-08', 177, 72.5, NULL, 3, 4, 2, 9, NULL),
	(38, 'Fábio', 'Sousa', 'Portuguesa', '2003-05-25', 176, 71, NULL, 14, 4, 2, 9, NULL),
	(39, 'Rúben', 'Lopes', 'Portuguesa', '1996-08-15', 182, 76, NULL, 6, 4, 2, 10, NULL),
	(40, 'Tomás', 'Nunes', 'Portuguesa', '2001-01-30', 180, 74.5, NULL, 16, 4, 2, 10, NULL),
	(41, 'Bruno', 'Gomes', 'Portuguesa', '1998-11-21', 179, 73.5, NULL, 8, 4, 2, 11, NULL),
	(42, 'Daniel', 'Ribeiro', 'Portuguesa', '2002-04-11', 181, 75, NULL, 18, 4, 2, 11, NULL),
	(43, 'Miguel', 'Teixeira', 'Portuguesa', '1999-03-07', 178, 72, NULL, 10, 4, 2, 12, NULL),
	(44, 'Artur', 'Cardoso', 'Brasileira', '2002-09-19', 177, 71.5, NULL, 20, 4, 2, 12, NULL),
	(45, 'Francisco', 'Martins', 'Portuguesa', '2000-02-14', 176, 70.5, NULL, 7, 4, 2, 13, NULL),
	(46, 'Rodrigo', 'Pereira', 'Portuguesa', '2003-08-29', 175, 69.5, NULL, 17, 4, 2, 13, NULL),
	(47, 'João', 'Antunes', 'Portuguesa', '1998-05-02', 177, 71, NULL, 11, 4, 2, 14, NULL),
	(48, 'Samuel', 'Araújo', 'Angolana', '2001-12-16', 179, 73, NULL, 21, 4, 2, 14, NULL),
	(49, 'Guilherme', 'Moreira', 'Portuguesa', '1997-07-04', 186, 81, NULL, 9, 4, 2, 15, NULL),
	(50, 'Gabriel', 'Santos', 'Brasileira', '2000-10-23', 185, 80, NULL, 19, 4, 2, 15, NULL),
	(51, 'David', 'Correia', 'Portuguesa', '2002-06-18', 183, 78.5, NULL, 23, 4, 2, 15, NULL),
	(52, 'Bernardo', 'Fonseca', 'Portuguesa', '2004-03-11', 184, 77.5, NULL, 25, 4, 2, 15, NULL);

-- A despejar estrutura para tabela projeto_final.jogador_equipas
DROP TABLE IF EXISTS `jogador_equipas`;
CREATE TABLE IF NOT EXISTS `jogador_equipas` (
  `id` int NOT NULL AUTO_INCREMENT,
  `jogador_id` int DEFAULT NULL,
  `equipa_id` int DEFAULT NULL,
  `epoca_id` int DEFAULT NULL,
  `data_inicio` int DEFAULT NULL,
  `data_fim` int DEFAULT NULL,
  `posicao_id` int DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FK__jogador__` (`jogador_id`),
  KEY `FK__equipa` (`equipa_id`),
  KEY `FK__epoca` (`epoca_id`),
  KEY `FK__posicoes_` (`posicao_id`),
  CONSTRAINT `FK__epoca` FOREIGN KEY (`epoca_id`) REFERENCES `epoca` (`id`),
  CONSTRAINT `FK__equipa` FOREIGN KEY (`equipa_id`) REFERENCES `equipa` (`id`),
  CONSTRAINT `FK__jogador__` FOREIGN KEY (`jogador_id`) REFERENCES `jogador` (`id`),
  CONSTRAINT `FK__posicoes_` FOREIGN KEY (`posicao_id`) REFERENCES `posicoes` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- A despejar dados para tabela projeto_final.jogador_equipas: ~0 rows (aproximadamente)

-- A despejar estrutura para tabela projeto_final.jogo
DROP TABLE IF EXISTS `jogo`;
CREATE TABLE IF NOT EXISTS `jogo` (
  `id` int NOT NULL AUTO_INCREMENT,
  `epoca_id` int NOT NULL,
  `campo_id` int NOT NULL,
  `equipa_casa` int NOT NULL,
  `equipa_fora` int NOT NULL,
  `pontos_casa` int NOT NULL,
  `pontos_fora` int NOT NULL,
  `data_hora` datetime NOT NULL,
  PRIMARY KEY (`id`),
  KEY `fk_epoca_id` (`epoca_id`),
  KEY `FK_jogo_campo` (`campo_id`),
  KEY `FK_jogo_equipa_casa` (`equipa_casa`),
  KEY `FK_jogo_equipa_fora` (`equipa_fora`),
  CONSTRAINT `fk_epoca_id` FOREIGN KEY (`epoca_id`) REFERENCES `epoca` (`id`),
  CONSTRAINT `FK_jogo_campo` FOREIGN KEY (`campo_id`) REFERENCES `campo` (`id`),
  CONSTRAINT `FK_jogo_equipa_casa` FOREIGN KEY (`equipa_casa`) REFERENCES `equipa` (`id`),
  CONSTRAINT `FK_jogo_equipa_fora` FOREIGN KEY (`equipa_fora`) REFERENCES `equipa` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- A despejar dados para tabela projeto_final.jogo: ~0 rows (aproximadamente)
INSERT INTO `jogo` (`id`, `epoca_id`, `campo_id`, `equipa_casa`, `equipa_fora`, `pontos_casa`, `pontos_fora`, `data_hora`) VALUES
	(2, 28, 1, 1, 1, 1, 1, '2026-11-03 09:18:50'),
	(4, 2, 1, 4, 5, 0, 0, '2026-11-29 15:00:00');

-- A despejar estrutura para tabela projeto_final.jogo_jogadores
DROP TABLE IF EXISTS `jogo_jogadores`;
CREATE TABLE IF NOT EXISTS `jogo_jogadores` (
  `id` int NOT NULL AUTO_INCREMENT,
  `jogo_id` int NOT NULL,
  `equipa_id` int NOT NULL,
  `jogador_id` int NOT NULL,
  `estatuto` enum('Titular','Suplente') CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `numero_camisola` int DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `KF_jogo_jogo` (`jogo_id`),
  KEY `FK__equipa_jogo` (`equipa_id`),
  KEY `FK__jogador_jogo` (`jogador_id`),
  CONSTRAINT `FK__equipa_jogo` FOREIGN KEY (`equipa_id`) REFERENCES `equipa` (`id`),
  CONSTRAINT `FK__jogador_jogo` FOREIGN KEY (`jogador_id`) REFERENCES `jogador` (`id`),
  CONSTRAINT `KF_jogo_jogo` FOREIGN KEY (`jogo_id`) REFERENCES `jogo` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=27 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- A despejar dados para tabela projeto_final.jogo_jogadores: ~25 rows (aproximadamente)
INSERT INTO `jogo_jogadores` (`id`, `jogo_id`, `equipa_id`, `jogador_id`, `estatuto`, `numero_camisola`) VALUES
	(1, 4, 4, 28, 'Titular', 1),
	(2, 4, 4, 35, 'Titular', 2),
	(3, 4, 4, 31, 'Titular', 4),
	(4, 4, 4, 32, 'Titular', 5),
	(5, 4, 4, 37, 'Titular', 3),
	(6, 4, 4, 39, 'Titular', 6),
	(7, 4, 4, 41, 'Titular', 8),
	(8, 4, 4, 43, 'Titular', 10),
	(9, 4, 4, 45, 'Titular', 7),
	(10, 4, 4, 47, 'Titular', 11),
	(11, 4, 4, 49, 'Titular', 9),
	(12, 4, 4, 29, 'Suplente', 12),
	(13, 4, 4, 30, 'Suplente', 24),
	(14, 4, 4, 33, 'Suplente', 15),
	(15, 4, 4, 34, 'Suplente', 22),
	(16, 4, 4, 36, 'Suplente', 13),
	(17, 4, 4, 38, 'Suplente', 14),
	(18, 4, 4, 40, 'Suplente', 16),
	(19, 4, 4, 42, 'Suplente', 18),
	(20, 4, 4, 44, 'Suplente', 20),
	(21, 4, 4, 46, 'Suplente', 17),
	(22, 4, 4, 48, 'Suplente', 21),
	(23, 4, 4, 50, 'Suplente', 19),
	(24, 4, 4, 51, 'Suplente', 23),
	(25, 4, 4, 52, 'Suplente', 25);

-- A despejar estrutura para tabela projeto_final.jogo_substituicoes
DROP TABLE IF EXISTS `jogo_substituicoes`;
CREATE TABLE IF NOT EXISTS `jogo_substituicoes` (
  `id` int NOT NULL AUTO_INCREMENT,
  `jogo_id` int NOT NULL,
  `equipa_id` int NOT NULL,
  `jogador_sai_id` int NOT NULL,
  `jogador_entra_id` int NOT NULL,
  `periodo` int NOT NULL,
  `tempo_segundos` int NOT NULL,
  PRIMARY KEY (`id`),
  KEY `FK_jogo_substituicoes_jogo` (`jogo_id`),
  KEY `FK_jogo_substituicoes_equipa` (`equipa_id`),
  KEY `FK_jogo_substituicoes_jogador_sai` (`jogador_sai_id`),
  KEY `FK_jogo_substituicoes_jogador_entra` (`jogador_entra_id`),
  CONSTRAINT `FK_jogo_substituicoes_equipa` FOREIGN KEY (`equipa_id`) REFERENCES `equipa` (`id`),
  CONSTRAINT `FK_jogo_substituicoes_jogador_entra` FOREIGN KEY (`jogador_entra_id`) REFERENCES `jogador` (`id`),
  CONSTRAINT `FK_jogo_substituicoes_jogador_sai` FOREIGN KEY (`jogador_sai_id`) REFERENCES `jogador` (`id`),
  CONSTRAINT `FK_jogo_substituicoes_jogo` FOREIGN KEY (`jogo_id`) REFERENCES `jogo` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- A despejar dados para tabela projeto_final.jogo_substituicoes: ~0 rows (aproximadamente)

-- A despejar estrutura para tabela projeto_final.lesao
DROP TABLE IF EXISTS `lesao`;
CREATE TABLE IF NOT EXISTS `lesao` (
  `id` int NOT NULL AUTO_INCREMENT,
  `estado` enum('Átiva','Recuperada') CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL DEFAULT 'Átiva',
  `descricao` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `jogador_id` int NOT NULL,
  `epoca_id` int NOT NULL,
  `zona` int NOT NULL,
  `data_inicio` date NOT NULL,
  `data_prevista_fim` date DEFAULT NULL,
  `data_fim` date DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FK__jogador___` (`jogador_id`),
  KEY `FK__epoca_` (`epoca_id`),
  KEY `FK_lesao_zona_lesao` (`zona`),
  CONSTRAINT `FK__epoca_` FOREIGN KEY (`epoca_id`) REFERENCES `epoca` (`id`),
  CONSTRAINT `FK__jogador___` FOREIGN KEY (`jogador_id`) REFERENCES `jogador` (`id`),
  CONSTRAINT `FK_lesao_zona_lesao` FOREIGN KEY (`zona`) REFERENCES `zona_lesao` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- A despejar dados para tabela projeto_final.lesao: ~0 rows (aproximadamente)

-- A despejar estrutura para tabela projeto_final.liga
DROP TABLE IF EXISTS `liga`;
CREATE TABLE IF NOT EXISTS `liga` (
  `id` int NOT NULL AUTO_INCREMENT,
  `desc` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL DEFAULT '0',
  `pais_id` int NOT NULL DEFAULT (0),
  `desporto_id` int DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FK_liga_pais` (`pais_id`),
  KEY `FK_liga_desportos` (`desporto_id`),
  CONSTRAINT `FK_liga_desportos` FOREIGN KEY (`desporto_id`) REFERENCES `desportos` (`id`),
  CONSTRAINT `FK_liga_pais` FOREIGN KEY (`pais_id`) REFERENCES `pais` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=101 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- A despejar dados para tabela projeto_final.liga: ~49 rows (aproximadamente)
INSERT INTO `liga` (`id`, `desc`, `pais_id`, `desporto_id`) VALUES
	(50, 'Liga Portugal Betclic', 142, 2),
	(51, 'Liga Portugal 2 Meu Super', 142, 2),
	(52, 'Liga 3', 142, 2),
	(53, 'Campeonato de Portugal', 142, 2),
	(54, 'AF Algarve - 1.ª Divisão', 142, 2),
	(55, 'AF Algarve - 2.ª Divisão', 142, 2),
	(56, 'AF Angra do Heroísmo - Campeonato de Seniores', 142, 2),
	(57, 'AF Aveiro - Campeonato SABSEG', 142, 2),
	(58, 'AF Aveiro - 1.ª Divisão', 142, 2),
	(59, 'AF Aveiro - 2.ª Divisão', 142, 2),
	(60, 'AF Beja - Divisão de Honra', 142, 2),
	(61, 'AF Beja - 1.ª Divisão', 142, 2),
	(62, 'AF Braga - Pró-Nacional', 142, 2),
	(63, 'AF Braga - Divisão de Honra', 142, 2),
	(64, 'AF Braga - 1.ª Divisão', 142, 2),
	(65, 'AF Bragança - Divisão de Honra', 142, 2),
	(66, 'AF Bragança - 1.ª Divisão', 142, 2),
	(67, 'AF Castelo Branco - Campeonato Distrital de Seniores', 142, 2),
	(68, 'AF Castelo Branco - 1.ª Divisão', 142, 2),
	(69, 'AF Coimbra - Divisão de Elite', 142, 2),
	(70, 'AF Coimbra - Divisão de Honra', 142, 2),
	(71, 'AF Coimbra - 1.ª Divisão', 142, 2),
	(72, 'AF Évora - Divisão de Elite', 142, 2),
	(73, 'AF Évora - Liga AFE', 142, 2),
	(74, 'AF Guarda - 1.ª Divisão', 142, 2),
	(75, 'AF Guarda - 2.ª Divisão', 142, 2),
	(76, 'AF Horta - Campeonato de Seniores', 142, 2),
	(77, 'AF Leiria - Divisão de Honra', 142, 2),
	(78, 'AF Leiria - 1.ª Divisão', 142, 2),
	(79, 'AF Lisboa - 1.ª Divisão', 142, 2),
	(80, 'AF Lisboa - 2.ª Divisão', 142, 2),
	(81, 'AF Lisboa - 3.ª Divisão', 142, 2),
	(82, 'AF Madeira - Divisão de Honra', 142, 2),
	(83, 'AF Ponta Delgada - Campeonato de Seniores', 142, 2),
	(84, 'AF Portalegre - Campeonato Distrital de Seniores', 142, 2),
	(85, 'AF Porto - Liga Pro', 142, 2),
	(86, 'AF Porto - Divisão de Elite', 142, 2),
	(87, 'AF Porto - Divisão de Honra', 142, 2),
	(88, 'AF Porto - 1.ª Divisão', 142, 2),
	(89, 'AF Santarém - 1.ª Divisão', 142, 2),
	(90, 'AF Santarém - 2.ª Divisão', 142, 2),
	(91, 'AF Setúbal - 1.ª Divisão', 142, 2),
	(92, 'AF Setúbal - 2.ª Divisão', 142, 2),
	(93, 'AF Viana do Castelo - 1.ª Divisão', 142, 2),
	(94, 'AF Vila Real - Divisão de Honra', 142, 2),
	(95, 'AF Vila Real - 1.ª Divisão', 142, 2),
	(96, 'AF Viseu - Divisão de Honra', 142, 2),
	(97, 'AF Viseu - 1.ª Divisão', 142, 2),
	(98, 'AF Viseu - 2.ª Divisão', 142, 2);

-- A despejar estrutura para tabela projeto_final.metricas
DROP TABLE IF EXISTS `metricas`;
CREATE TABLE IF NOT EXISTS `metricas` (
  `id` int NOT NULL AUTO_INCREMENT,
  `descricao` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `unidade` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `desporto_id` int NOT NULL,
  `categoria` int NOT NULL,
  `tem_sucesso` tinyint(1) NOT NULL DEFAULT '0',
  PRIMARY KEY (`id`),
  KEY `FK_metricas_desportos` (`desporto_id`),
  KEY `FK_metricas_categoria_metricas` (`categoria`),
  CONSTRAINT `FK_metricas_categoria_metricas` FOREIGN KEY (`categoria`) REFERENCES `categoria_metricas` (`id`),
  CONSTRAINT `FK_metricas_desportos` FOREIGN KEY (`desporto_id`) REFERENCES `desportos` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=84 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- A despejar dados para tabela projeto_final.metricas: ~77 rows (aproximadamente)
INSERT INTO `metricas` (`id`, `descricao`, `unidade`, `desporto_id`, `categoria`, `tem_sucesso`) VALUES
	(3, 'Remate', 'qtd', 2, 39, 1),
	(4, 'Lançamento de 2 pontos', 'qtd', 1, 35, 1),
	(5, 'Lançamento de 3 pontos', 'qtd', 1, 35, 1),
	(6, 'Lance livre', 'qtd', 1, 35, 1),
	(7, 'Assistência', 'qtd', 1, 35, 0),
	(8, 'Ressalto ofensivo', 'qtd', 1, 35, 0),
	(9, 'Bloqueio ofensivo', 'qtd', 1, 35, 0),
	(10, 'Ressalto defensivo', 'qtd', 1, 36, 0),
	(11, 'Roubo de bola', 'qtd', 1, 36, 0),
	(12, 'Bloco', 'qtd', 1, 36, 0),
	(13, 'Desvio de passe', 'qtd', 1, 36, 0),
	(14, 'Perda de bola', 'qtd', 1, 37, 0),
	(15, 'Passe', 'qtd', 1, 37, 1),
	(16, 'Drible', 'qtd', 1, 37, 1),
	(17, 'Contra-ataque', 'qtd', 1, 37, 0),
	(18, 'Falta pessoal', 'qtd', 1, 38, 0),
	(19, 'Falta técnica', 'qtd', 1, 38, 0),
	(20, 'Falta antidesportiva', 'qtd', 1, 38, 0),
	(21, 'Falta sofrida', 'qtd', 1, 38, 0),
	(23, 'Assistência', 'qtd', 2, 39, 0),
	(24, 'Drible', 'qtd', 2, 39, 1),
	(25, 'Cruzamento', 'qtd', 2, 39, 1),
	(26, 'Desmarcação', 'qtd', 2, 39, 1),
	(27, 'Desarme', 'qtd', 2, 40, 1),
	(28, 'Corte', 'qtd', 2, 40, 0),
	(29, 'Interceção', 'qtd', 2, 40, 0),
	(30, 'Bloqueio de remate', 'qtd', 2, 40, 0),
	(31, 'Duelo aéreo', 'qtd', 2, 40, 1),
	(32, 'Duelo individual', 'qtd', 2, 40, 1),
	(33, 'Defesa de remate', 'qtd', 2, 40, 1),
	(35, 'Saída da baliza', 'qtd', 2, 40, 1),
	(36, 'Passe', 'qtd', 2, 41, 1),
	(37, 'Passe-chave', 'qtd', 2, 41, 0),
	(38, 'Passe longo', 'qtd', 2, 41, 1),
	(39, 'Perda de bola', 'qtd', 2, 41, 0),
	(40, 'Recuperação de bola', 'qtd', 2, 41, 0),
	(41, 'Canto', 'qtd', 2, 42, 0),
	(42, 'Livre', 'qtd', 2, 42, 0),
	(43, 'Penálti', 'qtd', 2, 42, 0),
	(44, 'Lançamento de linha lateral', 'qtd', 2, 42, 0),
	(45, 'Falta', 'qtd', 2, 43, 0),
	(46, 'Falta sofrida', 'qtd', 2, 43, 0),
	(47, 'Cartão amarelo', 'qtd', 2, 43, 0),
	(48, 'Cartão vermelho', 'qtd', 2, 43, 0),
	(49, 'Fora de jogo', 'qtd', 2, 43, 0),
	(50, 'Ataque', 'qtd', 3, 44, 1),
	(51, 'Ataque de segunda linha', 'qtd', 3, 44, 1),
	(52, 'Largada', 'qtd', 3, 44, 1),
	(53, 'Bloco', 'qtd', 3, 45, 1),
	(54, 'Defesa de campo', 'qtd', 3, 45, 1),
	(55, 'Cobertura de ataque', 'qtd', 3, 45, 0),
	(56, 'Serviço', 'qtd', 3, 46, 1),
	(57, 'Ace', 'qtd', 3, 46, 0),
	(58, 'Receção', 'qtd', 3, 46, 1),
	(59, 'Distribuição', 'qtd', 3, 46, 1),
	(60, 'Falta', 'qtd', 3, 47, 0),
	(61, 'Cartão amarelo', 'qtd', 3, 47, 0),
	(62, 'Cartão vermelho', 'qtd', 3, 47, 0),
	(63, 'Erro não forçado', 'qtd', 3, 47, 0),
	(64, 'Remate', 'qtd', 4, 48, 1),
	(66, 'Assistência', 'qtd', 4, 48, 0),
	(67, 'Penetração', 'qtd', 4, 48, 1),
	(68, 'Livre de 7 metros', 'qtd', 4, 48, 1),
	(69, 'Desarme', 'qtd', 4, 49, 1),
	(70, 'Bloco', 'qtd', 4, 49, 0),
	(71, 'Interceção', 'qtd', 4, 49, 0),
	(72, 'Defesa de remate', 'qtd', 4, 49, 1),
	(74, 'Passe', 'qtd', 4, 50, 1),
	(75, 'Perda de bola', 'qtd', 4, 50, 0),
	(76, 'Recuperação de bola', 'qtd', 4, 50, 0),
	(77, 'Contra-ataque', 'qtd', 4, 50, 0),
	(78, 'Falta', 'qtd', 4, 51, 0),
	(79, 'Exclusão de 2 minutos', 'qtd', 4, 51, 0),
	(80, 'Cartão amarelo', 'qtd', 4, 51, 0),
	(81, 'Cartão vermelho', 'qtd', 4, 51, 0),
	(82, 'Autogolo', 'qtd', 2, 40, 0),
	(83, 'Autogolo', 'qtd', 4, 49, 0);

-- A despejar estrutura para tabela projeto_final.metricas_jogo
DROP TABLE IF EXISTS `metricas_jogo`;
CREATE TABLE IF NOT EXISTS `metricas_jogo` (
  `id` int NOT NULL AUTO_INCREMENT,
  `gestor_id` int NOT NULL,
  `jogador_id` int NOT NULL,
  `jogo_id` int NOT NULL,
  `equipa_id` int NOT NULL,
  `metrica_id` int NOT NULL,
  `valor` decimal(20,6) NOT NULL,
  `sucessos` decimal(20,6) NOT NULL DEFAULT '0.000000',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_mjogo` (`jogo_id`,`jogador_id`,`metrica_id`),
  KEY `FK__gestor` (`gestor_id`),
  KEY `FK__jogador` (`jogador_id`),
  KEY `FK__jogo` (`jogo_id`),
  KEY `FK__metricas` (`metrica_id`),
  KEY `FK_metricas_jogo_equipa` (`equipa_id`),
  CONSTRAINT `FK__gestor` FOREIGN KEY (`gestor_id`) REFERENCES `gestor` (`id`),
  CONSTRAINT `FK__jogador` FOREIGN KEY (`jogador_id`) REFERENCES `jogador` (`id`),
  CONSTRAINT `FK__jogo` FOREIGN KEY (`jogo_id`) REFERENCES `jogo` (`id`),
  CONSTRAINT `FK__metricas` FOREIGN KEY (`metrica_id`) REFERENCES `metricas` (`id`),
  CONSTRAINT `FK_metricas_jogo_equipa` FOREIGN KEY (`equipa_id`) REFERENCES `equipa` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- A despejar dados para tabela projeto_final.metricas_jogo: ~0 rows (aproximadamente)

-- A despejar estrutura para tabela projeto_final.pais
DROP TABLE IF EXISTS `pais`;
CREATE TABLE IF NOT EXISTS `pais` (
  `id` int NOT NULL AUTO_INCREMENT,
  `desc` varchar(50) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `logo_url` text COLLATE utf8mb4_general_ci,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=196 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- A despejar dados para tabela projeto_final.pais: ~195 rows (aproximadamente)
INSERT INTO `pais` (`id`, `desc`, `logo_url`) VALUES
	(1, 'Afeganistão', 'https://flagcdn.com/w320/af.png'),
	(2, 'África do Sul', 'https://flagcdn.com/w320/za.png'),
	(3, 'Albânia', 'https://flagcdn.com/w320/al.png'),
	(4, 'Alemanha', 'https://flagcdn.com/w320/de.png'),
	(5, 'Andorra', 'https://flagcdn.com/w320/ad.png'),
	(6, 'Angola', 'https://flagcdn.com/w320/ao.png'),
	(7, 'Antígua e Barbuda', 'https://flagcdn.com/w320/ag.png'),
	(8, 'Arábia Saudita', 'https://flagcdn.com/w320/sa.png'),
	(9, 'Argélia', 'https://flagcdn.com/w320/dz.png'),
	(10, 'Argentina', 'https://flagcdn.com/w320/ar.png'),
	(11, 'Arménia', 'https://flagcdn.com/w320/am.png'),
	(12, 'Austrália', 'https://flagcdn.com/w320/au.png'),
	(13, 'Áustria', 'https://flagcdn.com/w320/at.png'),
	(14, 'Azerbaijão', 'https://flagcdn.com/w320/az.png'),
	(15, 'Bahamas', 'https://flagcdn.com/w320/bs.png'),
	(16, 'Bahrein', 'https://flagcdn.com/w320/bh.png'),
	(17, 'Bangladesh', 'https://flagcdn.com/w320/bd.png'),
	(18, 'Barbados', 'https://flagcdn.com/w320/bb.png'),
	(19, 'Bélgica', 'https://flagcdn.com/w320/be.png'),
	(20, 'Belize', 'https://flagcdn.com/w320/bz.png'),
	(21, 'Benim', 'https://flagcdn.com/w320/bj.png'),
	(22, 'Bielorrússia', 'https://flagcdn.com/w320/by.png'),
	(23, 'Bolívia', 'https://flagcdn.com/w320/bo.png'),
	(24, 'Bósnia e Herzegovina', 'https://flagcdn.com/w320/ba.png'),
	(25, 'Botsuana', 'https://flagcdn.com/w320/bw.png'),
	(26, 'Brasil', 'https://flagcdn.com/w320/br.png'),
	(27, 'Brunei', 'https://flagcdn.com/w320/bn.png'),
	(28, 'Bulgária', 'https://flagcdn.com/w320/bg.png'),
	(29, 'Burquina Faso', 'https://flagcdn.com/w320/bf.png'),
	(30, 'Burundi', 'https://flagcdn.com/w320/bi.png'),
	(31, 'Butão', 'https://flagcdn.com/w320/bt.png'),
	(32, 'Cabo Verde', 'https://flagcdn.com/w320/cv.png'),
	(33, 'Camarões', 'https://flagcdn.com/w320/cm.png'),
	(34, 'Camboja', 'https://flagcdn.com/w320/kh.png'),
	(35, 'Canadá', 'https://flagcdn.com/w320/ca.png'),
	(36, 'Catar', 'https://flagcdn.com/w320/qa.png'),
	(37, 'Cazaquistão', 'https://flagcdn.com/w320/kz.png'),
	(38, 'Chade', 'https://flagcdn.com/w320/td.png'),
	(39, 'Chile', 'https://flagcdn.com/w320/cl.png'),
	(40, 'China', 'https://flagcdn.com/w320/cn.png'),
	(41, 'Chipre', 'https://flagcdn.com/w320/cy.png'),
	(42, 'Colômbia', 'https://flagcdn.com/w320/co.png'),
	(43, 'Comores', 'https://flagcdn.com/w320/km.png'),
	(44, 'Congo', 'https://flagcdn.com/w320/cg.png'),
	(45, 'Coreia do Norte', 'https://flagcdn.com/w320/kp.png'),
	(46, 'Coreia do Sul', 'https://flagcdn.com/w320/kr.png'),
	(47, 'Costa do Marfim', 'https://flagcdn.com/w320/ci.png'),
	(48, 'Costa Rica', 'https://flagcdn.com/w320/cr.png'),
	(49, 'Croácia', 'https://flagcdn.com/w320/hr.png'),
	(50, 'Cuba', 'https://flagcdn.com/w320/cu.png'),
	(51, 'Dinamarca', 'https://flagcdn.com/w320/dk.png'),
	(52, 'Dominica', 'https://flagcdn.com/w320/dm.png'),
	(53, 'Egito', 'https://flagcdn.com/w320/eg.png'),
	(54, 'El Salvador', 'https://flagcdn.com/w320/sv.png'),
	(55, 'Emirados Árabes Unidos', 'https://flagcdn.com/w320/ae.png'),
	(56, 'Equador', 'https://flagcdn.com/w320/ec.png'),
	(57, 'Eritreia', 'https://flagcdn.com/w320/er.png'),
	(58, 'Eslováquia', 'https://flagcdn.com/w320/sk.png'),
	(59, 'Eslovénia', 'https://flagcdn.com/w320/si.png'),
	(60, 'Espanha', 'https://flagcdn.com/w320/es.png'),
	(61, 'Estados Unidos', 'https://flagcdn.com/w320/us.png'),
	(62, 'Estónia', 'https://flagcdn.com/w320/ee.png'),
	(63, 'Etiópia', 'https://flagcdn.com/w320/et.png'),
	(64, 'Fiji', 'https://flagcdn.com/w320/fj.png'),
	(65, 'Filipinas', 'https://flagcdn.com/w320/ph.png'),
	(66, 'Finlândia', 'https://flagcdn.com/w320/fi.png'),
	(67, 'França', 'https://flagcdn.com/w320/fr.png'),
	(68, 'Gabão', 'https://flagcdn.com/w320/ga.png'),
	(69, 'Gâmbia', 'https://flagcdn.com/w320/gm.png'),
	(70, 'Gana', 'https://flagcdn.com/w320/gh.png'),
	(71, 'Geórgia', 'https://flagcdn.com/w320/ge.png'),
	(72, 'Granada', 'https://flagcdn.com/w320/gd.png'),
	(73, 'Grécia', 'https://flagcdn.com/w320/gr.png'),
	(74, 'Guatemala', 'https://flagcdn.com/w320/gt.png'),
	(75, 'Guiana', 'https://flagcdn.com/w320/gy.png'),
	(76, 'Guiné', 'https://flagcdn.com/w320/gn.png'),
	(77, 'Guiné-Bissau', 'https://flagcdn.com/w320/gw.png'),
	(78, 'Guiné Equatorial', 'https://flagcdn.com/w320/gq.png'),
	(79, 'Haiti', 'https://flagcdn.com/w320/ht.png'),
	(80, 'Honduras', 'https://flagcdn.com/w320/hn.png'),
	(81, 'Hungria', 'https://flagcdn.com/w320/hu.png'),
	(82, 'Iémen', 'https://flagcdn.com/w320/ye.png'),
	(83, 'Ilhas Marshall', 'https://flagcdn.com/w320/mh.png'),
	(84, 'Ilhas Salomão', 'https://flagcdn.com/w320/sb.png'),
	(85, 'Índia', 'https://flagcdn.com/w320/in.png'),
	(86, 'Indonésia', 'https://flagcdn.com/w320/id.png'),
	(87, 'Irão', 'https://flagcdn.com/w320/ir.png'),
	(88, 'Iraque', 'https://flagcdn.com/w320/iq.png'),
	(89, 'Irlanda', 'https://flagcdn.com/w320/ie.png'),
	(90, 'Islândia', 'https://flagcdn.com/w320/is.png'),
	(91, 'Israel', 'https://flagcdn.com/w320/il.png'),
	(92, 'Itália', 'https://flagcdn.com/w320/it.png'),
	(93, 'Jamaica', 'https://flagcdn.com/w320/jm.png'),
	(94, 'Japão', 'https://flagcdn.com/w320/jp.png'),
	(95, 'Jibuti', 'https://flagcdn.com/w320/dj.png'),
	(96, 'Jordânia', 'https://flagcdn.com/w320/jo.png'),
	(97, 'Laos', 'https://flagcdn.com/w320/la.png'),
	(98, 'Lesoto', 'https://flagcdn.com/w320/ls.png'),
	(99, 'Letónia', 'https://flagcdn.com/w320/lv.png'),
	(100, 'Líbano', 'https://flagcdn.com/w320/lb.png'),
	(101, 'Libéria', 'https://flagcdn.com/w320/lr.png'),
	(102, 'Líbia', 'https://flagcdn.com/w320/ly.png'),
	(103, 'Listenstaine', 'https://flagcdn.com/w320/li.png'),
	(104, 'Lituânia', 'https://flagcdn.com/w320/lt.png'),
	(105, 'Luxemburgo', 'https://flagcdn.com/w320/lu.png'),
	(106, 'Macedónia do Norte', 'https://flagcdn.com/w320/mk.png'),
	(107, 'Madagáscar', 'https://flagcdn.com/w320/mg.png'),
	(108, 'Malásia', 'https://flagcdn.com/w320/my.png'),
	(109, 'Maláui', 'https://flagcdn.com/w320/mw.png'),
	(110, 'Maldivas', 'https://flagcdn.com/w320/mv.png'),
	(111, 'Mali', 'https://flagcdn.com/w320/ml.png'),
	(112, 'Malta', 'https://flagcdn.com/w320/mt.png'),
	(113, 'Marrocos', 'https://flagcdn.com/w320/ma.png'),
	(114, 'Maurícia', 'https://flagcdn.com/w320/mu.png'),
	(115, 'Mauritânia', 'https://flagcdn.com/w320/mr.png'),
	(116, 'México', 'https://flagcdn.com/w320/mx.png'),
	(117, 'Mianmar', 'https://flagcdn.com/w320/mm.png'),
	(118, 'Micronésia', 'https://flagcdn.com/w320/fm.png'),
	(119, 'Moçambique', 'https://flagcdn.com/w320/mz.png'),
	(120, 'Moldávia', 'https://flagcdn.com/w320/md.png'),
	(121, 'Mónaco', 'https://flagcdn.com/w320/mc.png'),
	(122, 'Mongólia', 'https://flagcdn.com/w320/mn.png'),
	(123, 'Montenegro', 'https://flagcdn.com/w320/me.png'),
	(124, 'Namíbia', 'https://flagcdn.com/w320/na.png'),
	(125, 'Nauru', 'https://flagcdn.com/w320/nr.png'),
	(126, 'Nepal', 'https://flagcdn.com/w320/np.png'),
	(127, 'Nicarágua', 'https://flagcdn.com/w320/ni.png'),
	(128, 'Níger', 'https://flagcdn.com/w320/ne.png'),
	(129, 'Nigéria', 'https://flagcdn.com/w320/ng.png'),
	(130, 'Noruega', 'https://flagcdn.com/w320/no.png'),
	(131, 'Nova Zelândia', 'https://flagcdn.com/w320/nz.png'),
	(132, 'Omã', 'https://flagcdn.com/w320/om.png'),
	(133, 'Países Baixos', 'https://flagcdn.com/w320/nl.png'),
	(134, 'Palau', 'https://flagcdn.com/w320/pw.png'),
	(135, 'Palestina', 'https://flagcdn.com/w320/ps.png'),
	(136, 'Panamá', 'https://flagcdn.com/w320/pa.png'),
	(137, 'Papua-Nova Guiné', 'https://flagcdn.com/w320/pg.png'),
	(138, 'Paquistão', 'https://flagcdn.com/w320/pk.png'),
	(139, 'Paraguai', 'https://flagcdn.com/w320/py.png'),
	(140, 'Peru', 'https://flagcdn.com/w320/pe.png'),
	(141, 'Polónia', 'https://flagcdn.com/w320/pl.png'),
	(142, 'Portugal', 'https://flagcdn.com/w320/pt.png'),
	(143, 'Quénia', 'https://flagcdn.com/w320/ke.png'),
	(144, 'Quirguistão', 'https://flagcdn.com/w320/kg.png'),
	(145, 'Quiribáti', 'https://flagcdn.com/w320/ki.png'),
	(146, 'Reino Unido', 'https://flagcdn.com/w320/gb.png'),
	(147, 'República Centro-Africana', 'https://flagcdn.com/w320/cf.png'),
	(148, 'República Checa', 'https://flagcdn.com/w320/cz.png'),
	(149, 'República Democrática do Congo', 'https://flagcdn.com/w320/cd.png'),
	(150, 'República Dominicana', 'https://flagcdn.com/w320/do.png'),
	(151, 'Roménia', 'https://flagcdn.com/w320/ro.png'),
	(152, 'Ruanda', 'https://flagcdn.com/w320/rw.png'),
	(153, 'Rússia', 'https://flagcdn.com/w320/ru.png'),
	(154, 'Samoa', 'https://flagcdn.com/w320/ws.png'),
	(155, 'Santa Lúcia', 'https://flagcdn.com/w320/lc.png'),
	(156, 'São Cristóvão e Neves', 'https://flagcdn.com/w320/kn.png'),
	(157, 'São Marino', 'https://flagcdn.com/w320/sm.png'),
	(158, 'São Tomé e Príncipe', 'https://flagcdn.com/w320/st.png'),
	(159, 'São Vicente e Granadinas', 'https://flagcdn.com/w320/vc.png'),
	(160, 'Seicheles', 'https://flagcdn.com/w320/sc.png'),
	(161, 'Senegal', 'https://flagcdn.com/w320/sn.png'),
	(162, 'Serra Leoa', 'https://flagcdn.com/w320/sl.png'),
	(163, 'Sérvia', 'https://flagcdn.com/w320/rs.png'),
	(164, 'Singapura', 'https://flagcdn.com/w320/sg.png'),
	(165, 'Síria', 'https://flagcdn.com/w320/sy.png'),
	(166, 'Somália', 'https://flagcdn.com/w320/so.png'),
	(167, 'Sri Lanka', 'https://flagcdn.com/w320/lk.png'),
	(168, 'Suazilândia', 'https://flagcdn.com/w320/sz.png'),
	(169, 'Sudão', 'https://flagcdn.com/w320/sd.png'),
	(170, 'Sudão do Sul', 'https://flagcdn.com/w320/ss.png'),
	(171, 'Suécia', 'https://flagcdn.com/w320/se.png'),
	(172, 'Suíça', 'https://flagcdn.com/w320/ch.png'),
	(173, 'Suriname', 'https://flagcdn.com/w320/sr.png'),
	(174, 'Tailândia', 'https://flagcdn.com/w320/th.png'),
	(175, 'Taiwan', 'https://flagcdn.com/w320/tw.png'),
	(176, 'Tajiquistão', 'https://flagcdn.com/w320/tj.png'),
	(177, 'Tanzânia', 'https://flagcdn.com/w320/tz.png'),
	(178, 'Timor-Leste', 'https://flagcdn.com/w320/tl.png'),
	(179, 'Togo', 'https://flagcdn.com/w320/tg.png'),
	(180, 'Tonga', 'https://flagcdn.com/w320/to.png'),
	(181, 'Trindade e Tobago', 'https://flagcdn.com/w320/tt.png'),
	(182, 'Tunísia', 'https://flagcdn.com/w320/tn.png'),
	(183, 'Turcomenistão', 'https://flagcdn.com/w320/tm.png'),
	(184, 'Turquia', 'https://flagcdn.com/w320/tr.png'),
	(185, 'Tuvalu', 'https://flagcdn.com/w320/tv.png'),
	(186, 'Ucrânia', 'https://flagcdn.com/w320/ua.png'),
	(187, 'Uganda', 'https://flagcdn.com/w320/ug.png'),
	(188, 'Uruguai', 'https://flagcdn.com/w320/uy.png'),
	(189, 'Usbequistão', 'https://flagcdn.com/w320/uz.png'),
	(190, 'Vanuatu', 'https://flagcdn.com/w320/vu.png'),
	(191, 'Vaticano', 'https://flagcdn.com/w320/va.png'),
	(192, 'Venezuela', 'https://flagcdn.com/w320/ve.png'),
	(193, 'Vietname', 'https://flagcdn.com/w320/vn.png'),
	(194, 'Zâmbia', 'https://flagcdn.com/w320/zm.png'),
	(195, 'Zimbabué', 'https://flagcdn.com/w320/zw.png');

-- A despejar estrutura para tabela projeto_final.posicao_metricas
DROP TABLE IF EXISTS `posicao_metricas`;
CREATE TABLE IF NOT EXISTS `posicao_metricas` (
  `id` int NOT NULL AUTO_INCREMENT,
  `posicao_id` int DEFAULT NULL,
  `metrica_id` int NOT NULL,
  `equipa_id` int DEFAULT NULL,
  `pos_k` int GENERATED ALWAYS AS (ifnull(`posicao_id`,0)) VIRTUAL,
  `eq_k` int GENERATED ALWAYS AS (ifnull(`equipa_id`,0)) VIRTUAL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_pm` (`eq_k`,`pos_k`,`metrica_id`),
  KEY `fk_pm_posicao` (`posicao_id`),
  KEY `fk_pm_metrica` (`metrica_id`),
  KEY `fk_pm_equipa` (`equipa_id`),
  CONSTRAINT `fk_pm_equipa` FOREIGN KEY (`equipa_id`) REFERENCES `equipa` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_pm_metrica` FOREIGN KEY (`metrica_id`) REFERENCES `metricas` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_pm_posicao` FOREIGN KEY (`posicao_id`) REFERENCES `posicoes` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=448 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- A despejar dados para tabela projeto_final.posicao_metricas: ~245 rows (aproximadamente)
INSERT INTO `posicao_metricas` (`id`, `posicao_id`, `metrica_id`, `equipa_id`) VALUES
	(1, 2, 7, NULL),
	(2, 1, 7, NULL),
	(3, 2, 15, NULL),
	(4, 1, 15, NULL),
	(5, 2, 16, NULL),
	(6, 1, 16, NULL),
	(7, 2, 11, NULL),
	(8, 1, 11, NULL),
	(9, 2, 5, NULL),
	(10, 1, 5, NULL),
	(11, 2, 4, NULL),
	(12, 1, 4, NULL),
	(13, 2, 13, NULL),
	(14, 1, 13, NULL),
	(15, 2, 17, NULL),
	(16, 1, 17, NULL),
	(17, 3, 4, NULL),
	(18, 3, 5, NULL),
	(19, 3, 7, NULL),
	(20, 3, 16, NULL),
	(21, 3, 8, NULL),
	(22, 3, 10, NULL),
	(23, 3, 11, NULL),
	(24, 3, 17, NULL),
	(25, 5, 4, NULL),
	(26, 4, 4, NULL),
	(27, 5, 8, NULL),
	(28, 4, 8, NULL),
	(29, 5, 10, NULL),
	(30, 4, 10, NULL),
	(31, 5, 12, NULL),
	(32, 4, 12, NULL),
	(33, 5, 9, NULL),
	(34, 4, 9, NULL),
	(35, 5, 13, NULL),
	(36, 4, 13, NULL),
	(37, 5, 7, NULL),
	(38, 4, 7, NULL),
	(69, 6, 33, NULL),
	(71, 6, 35, NULL),
	(72, 6, 36, NULL),
	(73, 6, 38, NULL),
	(74, 6, 39, NULL),
	(75, 7, 27, NULL),
	(76, 7, 28, NULL),
	(77, 7, 29, NULL),
	(78, 7, 30, NULL),
	(79, 7, 31, NULL),
	(80, 7, 32, NULL),
	(81, 7, 36, NULL),
	(82, 7, 38, NULL),
	(83, 7, 39, NULL),
	(84, 7, 40, NULL),
	(85, 9, 27, NULL),
	(86, 8, 27, NULL),
	(87, 9, 28, NULL),
	(88, 8, 28, NULL),
	(89, 9, 29, NULL),
	(90, 8, 29, NULL),
	(91, 9, 25, NULL),
	(92, 8, 25, NULL),
	(93, 9, 24, NULL),
	(94, 8, 24, NULL),
	(95, 9, 36, NULL),
	(96, 8, 36, NULL),
	(97, 9, 37, NULL),
	(98, 8, 37, NULL),
	(99, 9, 32, NULL),
	(100, 8, 32, NULL),
	(101, 9, 40, NULL),
	(102, 8, 40, NULL),
	(103, 9, 39, NULL),
	(104, 8, 39, NULL),
	(105, 10, 27, NULL),
	(106, 10, 29, NULL),
	(107, 10, 28, NULL),
	(108, 10, 40, NULL),
	(109, 10, 36, NULL),
	(110, 10, 38, NULL),
	(111, 10, 32, NULL),
	(112, 10, 39, NULL),
	(113, 11, 36, NULL),
	(114, 11, 37, NULL),
	(115, 11, 38, NULL),
	(116, 11, 40, NULL),
	(117, 11, 27, NULL),
	(118, 11, 3, NULL),
	(119, 11, 24, NULL),
	(120, 11, 23, NULL),
	(121, 11, 39, NULL),
	(122, 12, 37, NULL),
	(123, 12, 23, NULL),
	(124, 12, 3, NULL),
	(125, 12, 24, NULL),
	(126, 12, 36, NULL),
	(127, 12, 26, NULL),
	(128, 12, 39, NULL),
	(129, 14, 24, NULL),
	(130, 13, 24, NULL),
	(131, 29, 24, NULL),
	(132, 28, 24, NULL),
	(133, 14, 25, NULL),
	(134, 13, 25, NULL),
	(135, 29, 25, NULL),
	(136, 28, 25, NULL),
	(137, 14, 3, NULL),
	(138, 13, 3, NULL),
	(139, 29, 3, NULL),
	(140, 28, 3, NULL),
	(141, 14, 23, NULL),
	(142, 13, 23, NULL),
	(143, 29, 23, NULL),
	(144, 28, 23, NULL),
	(145, 14, 26, NULL),
	(146, 13, 26, NULL),
	(147, 29, 26, NULL),
	(148, 28, 26, NULL),
	(149, 14, 37, NULL),
	(150, 13, 37, NULL),
	(151, 29, 37, NULL),
	(152, 28, 37, NULL),
	(153, 14, 36, NULL),
	(154, 13, 36, NULL),
	(155, 29, 36, NULL),
	(156, 28, 36, NULL),
	(157, 14, 39, NULL),
	(158, 13, 39, NULL),
	(159, 29, 39, NULL),
	(160, 28, 39, NULL),
	(161, 14, 32, NULL),
	(162, 13, 32, NULL),
	(163, 29, 32, NULL),
	(164, 28, 32, NULL),
	(165, 14, 49, NULL),
	(166, 13, 49, NULL),
	(167, 29, 49, NULL),
	(168, 28, 49, NULL),
	(169, 15, 3, NULL),
	(170, 15, 26, NULL),
	(171, 15, 24, NULL),
	(172, 15, 23, NULL),
	(173, 15, 31, NULL),
	(174, 15, 36, NULL),
	(175, 15, 37, NULL),
	(176, 15, 39, NULL),
	(177, 15, 49, NULL),
	(286, 16, 59, NULL),
	(287, 16, 56, NULL),
	(288, 16, 57, NULL),
	(289, 16, 53, NULL),
	(290, 16, 54, NULL),
	(291, 16, 52, NULL),
	(292, 17, 50, NULL),
	(293, 17, 51, NULL),
	(294, 17, 53, NULL),
	(295, 17, 56, NULL),
	(296, 17, 57, NULL),
	(297, 17, 54, NULL),
	(298, 18, 50, NULL),
	(299, 18, 58, NULL),
	(300, 18, 56, NULL),
	(301, 18, 57, NULL),
	(302, 18, 54, NULL),
	(303, 18, 53, NULL),
	(304, 18, 55, NULL),
	(305, 19, 50, NULL),
	(306, 19, 53, NULL),
	(307, 19, 56, NULL),
	(308, 19, 57, NULL),
	(309, 19, 55, NULL),
	(310, 20, 58, NULL),
	(311, 20, 54, NULL),
	(312, 20, 59, NULL),
	(313, 20, 55, NULL),
	(334, 21, 72, NULL),
	(336, 21, 74, NULL),
	(337, 21, 75, NULL),
	(338, 27, 64, NULL),
	(339, 22, 64, NULL),
	(340, 27, 66, NULL),
	(341, 22, 66, NULL),
	(342, 27, 74, NULL),
	(343, 22, 74, NULL),
	(344, 27, 75, NULL),
	(345, 22, 75, NULL),
	(346, 27, 77, NULL),
	(347, 22, 77, NULL),
	(348, 27, 76, NULL),
	(349, 22, 76, NULL),
	(350, 26, 64, NULL),
	(351, 23, 64, NULL),
	(352, 26, 66, NULL),
	(353, 23, 66, NULL),
	(354, 26, 67, NULL),
	(355, 23, 67, NULL),
	(356, 26, 74, NULL),
	(357, 23, 74, NULL),
	(358, 26, 75, NULL),
	(359, 23, 75, NULL),
	(360, 26, 69, NULL),
	(361, 23, 69, NULL),
	(362, 26, 70, NULL),
	(363, 23, 70, NULL),
	(364, 26, 71, NULL),
	(365, 23, 71, NULL),
	(366, 24, 74, NULL),
	(367, 24, 66, NULL),
	(368, 24, 67, NULL),
	(369, 24, 64, NULL),
	(370, 24, 75, NULL),
	(371, 24, 69, NULL),
	(372, 24, 71, NULL),
	(373, 24, 76, NULL),
	(374, 25, 64, NULL),
	(375, 25, 74, NULL),
	(376, 25, 75, NULL),
	(377, 25, 70, NULL),
	(378, 25, 69, NULL),
	(421, NULL, 6, NULL),
	(422, NULL, 14, NULL),
	(423, NULL, 18, NULL),
	(424, NULL, 19, NULL),
	(425, NULL, 20, NULL),
	(426, NULL, 21, NULL),
	(428, NULL, 45, NULL),
	(429, NULL, 46, NULL),
	(430, NULL, 47, NULL),
	(431, NULL, 48, NULL),
	(432, NULL, 41, NULL),
	(433, NULL, 42, NULL),
	(434, NULL, 43, NULL),
	(435, NULL, 44, NULL),
	(436, NULL, 60, NULL),
	(437, NULL, 61, NULL),
	(438, NULL, 62, NULL),
	(439, NULL, 63, NULL),
	(441, NULL, 78, NULL),
	(442, NULL, 80, NULL),
	(443, NULL, 81, NULL),
	(444, NULL, 79, NULL),
	(445, NULL, 68, NULL),
	(446, NULL, 82, NULL),
	(447, NULL, 83, NULL);

-- A despejar estrutura para tabela projeto_final.posicoes
DROP TABLE IF EXISTS `posicoes`;
CREATE TABLE IF NOT EXISTS `posicoes` (
  `id` int NOT NULL AUTO_INCREMENT,
  `desporto_id` int NOT NULL,
  `nome` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `sigla` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  PRIMARY KEY (`id`),
  KEY `FK_posicoes_desportos` (`desporto_id`),
  CONSTRAINT `FK_posicoes_desportos` FOREIGN KEY (`desporto_id`) REFERENCES `desportos` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=30 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- A despejar dados para tabela projeto_final.posicoes: ~29 rows (aproximadamente)
INSERT INTO `posicoes` (`id`, `desporto_id`, `nome`, `sigla`) VALUES
	(1, 1, 'Base', 'PG'),
	(2, 1, 'Escolta', 'SG'),
	(3, 1, 'Extremo', 'SF'),
	(4, 1, 'Extremo-Poste', 'PF'),
	(5, 1, 'Poste', 'C'),
	(6, 2, 'Guarda-Redes', 'GR'),
	(7, 2, 'Defesa Central', 'DC'),
	(8, 2, 'Lateral Direito', 'LD'),
	(9, 2, 'Lateral Esquerdo', 'LE'),
	(10, 2, 'Médio Defensivo', 'MDF'),
	(11, 2, 'Médio Centro', 'MC'),
	(12, 2, 'Médio Ofensivo', 'MO'),
	(13, 2, 'Extremo Direito', 'ED'),
	(14, 2, 'Extremo Esquerdo', 'EE'),
	(15, 2, 'Ponta de Lança', 'PL'),
	(16, 3, 'Distribuidor', 'DIS'),
	(17, 3, 'Oposto', 'OP'),
	(18, 3, 'Rececionista-Atacante (Zona 4)', 'RA'),
	(19, 3, 'Central', 'CEN'),
	(20, 3, 'Líbero', 'LIB'),
	(21, 4, 'Guarda-Redes', 'GR'),
	(22, 4, 'Ponta Esquerdo', 'PE'),
	(23, 4, 'Lateral Esquerdo', 'LE'),
	(24, 4, 'Central', 'CENT'),
	(25, 4, 'Pivô', 'PIV'),
	(26, 4, 'Lateral Direito', 'LD'),
	(27, 4, 'Ponta Direito', 'PD'),
	(28, 2, 'Médio Esquerdo', 'ME'),
	(29, 2, 'Médio Direito', 'MD');

-- A despejar estrutura para tabela projeto_final.posicoes_secundarias
DROP TABLE IF EXISTS `posicoes_secundarias`;
CREATE TABLE IF NOT EXISTS `posicoes_secundarias` (
  `id` int NOT NULL AUTO_INCREMENT,
  `posicao_id` int NOT NULL,
  `jogador_id` int NOT NULL,
  PRIMARY KEY (`id`),
  KEY `FK__posicoes` (`posicao_id`),
  KEY `FK__jogador_` (`jogador_id`),
  CONSTRAINT `FK__jogador_` FOREIGN KEY (`jogador_id`) REFERENCES `jogador` (`id`),
  CONSTRAINT `FK__posicoes` FOREIGN KEY (`posicao_id`) REFERENCES `posicoes` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- A despejar dados para tabela projeto_final.posicoes_secundarias: ~0 rows (aproximadamente)

-- A despejar estrutura para tabela projeto_final.registo_metrica
DROP TABLE IF EXISTS `registo_metrica`;
CREATE TABLE IF NOT EXISTS `registo_metrica` (
  `id` int NOT NULL AUTO_INCREMENT,
  `jogador_id` int NOT NULL,
  `equipa_id` int NOT NULL,
  `jogo_id` int NOT NULL,
  `metrica_id` int NOT NULL,
  `periodo` int NOT NULL DEFAULT '0',
  `tempo_segundos` float NOT NULL DEFAULT (0),
  `sucesso` enum('S','N','N/A') CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `tem_posicao` enum('S','N') CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `obs` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FK_registo_metrica_jogador` (`jogador_id`),
  KEY `FK_registo_metrica_jogo` (`jogo_id`),
  KEY `FK_registo_metrica_metricas` (`metrica_id`),
  KEY `FK_registo_metrica_equipa` (`equipa_id`),
  CONSTRAINT `FK_registo_metrica_equipa` FOREIGN KEY (`equipa_id`) REFERENCES `equipa` (`id`),
  CONSTRAINT `FK_registo_metrica_jogador` FOREIGN KEY (`jogador_id`) REFERENCES `jogador` (`id`),
  CONSTRAINT `FK_registo_metrica_jogo` FOREIGN KEY (`jogo_id`) REFERENCES `jogo` (`id`),
  CONSTRAINT `FK_registo_metrica_metricas` FOREIGN KEY (`metrica_id`) REFERENCES `metricas` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=45 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- A despejar dados para tabela projeto_final.registo_metrica: ~2 rows (aproximadamente)
INSERT INTO `registo_metrica` (`id`, `jogador_id`, `equipa_id`, `jogo_id`, `metrica_id`, `periodo`, `tempo_segundos`, `sucesso`, `tem_posicao`, `obs`) VALUES
	(43, 32, 1, 4, 3, 1, 126, 'S', 'S', NULL),
	(44, 49, 1, 4, 3, 1, 0, 'S', 'S', NULL);

-- A despejar estrutura para tabela projeto_final.registo_submetricas
DROP TABLE IF EXISTS `registo_submetricas`;
CREATE TABLE IF NOT EXISTS `registo_submetricas` (
  `registo_metrica_id` int NOT NULL,
  `submetrica_id` int NOT NULL,
  PRIMARY KEY (`registo_metrica_id`,`submetrica_id`),
  KEY `fk_rms_registo` (`registo_metrica_id`),
  KEY `fk_rms_submetrica` (`submetrica_id`),
  CONSTRAINT `fk_rms_registo` FOREIGN KEY (`registo_metrica_id`) REFERENCES `registo_metrica` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_rms_submetrica` FOREIGN KEY (`submetrica_id`) REFERENCES `submetricas` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- A despejar dados para tabela projeto_final.registo_submetricas: ~1 rows (aproximadamente)
INSERT INTO `registo_submetricas` (`registo_metrica_id`, `submetrica_id`) VALUES
	(43, 6),
	(44, 6);

-- A despejar estrutura para tabela projeto_final.submetricas
DROP TABLE IF EXISTS `submetricas`;
CREATE TABLE IF NOT EXISTS `submetricas` (
  `id` int NOT NULL AUTO_INCREMENT,
  `metrica_id` int NOT NULL,
  `descricao` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `equipa_id` int DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FK__metricas__` (`metrica_id`),
  KEY `FK_submetricas_equipa` (`equipa_id`),
  CONSTRAINT `FK__metricas__` FOREIGN KEY (`metrica_id`) REFERENCES `metricas` (`id`) ON DELETE CASCADE,
  CONSTRAINT `FK_submetricas_equipa` FOREIGN KEY (`equipa_id`) REFERENCES `equipa` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=41 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- A despejar dados para tabela projeto_final.submetricas: ~34 rows (aproximadamente)
INSERT INTO `submetricas` (`id`, `metrica_id`, `descricao`, `equipa_id`) VALUES
	(5, 3, 'Pontapé de Bicicleta', NULL),
	(6, 3, 'Cabeceamento', NULL),
	(7, 4, 'Bandeja', NULL),
	(8, 4, 'Meia distância', NULL),
	(9, 4, 'Afundanço', NULL),
	(10, 5, 'Do canto', NULL),
	(11, 5, 'Da frente', NULL),
	(12, 3, 'Pé direito', NULL),
	(13, 3, 'Pé esquerdo', NULL),
	(14, 3, 'Dentro da área', NULL),
	(15, 3, 'Fora da área', NULL),
	(16, 36, 'Curto', NULL),
	(17, 36, 'Em profundidade', NULL),
	(18, 36, 'Para trás', NULL),
	(19, 36, 'Lateral', NULL),
	(20, 25, 'Rasteiro', NULL),
	(21, 25, 'Alto', NULL),
	(22, 41, 'Curto', NULL),
	(23, 41, 'Cruzado', NULL),
	(24, 42, 'Direto', NULL),
	(25, 42, 'Indireto', NULL),
	(26, 33, 'Segura', NULL),
	(27, 33, 'Para canto', NULL),
	(28, 50, 'Diagonal', NULL),
	(29, 50, 'Paralela', NULL),
	(30, 50, 'Batida no bloco', NULL),
	(31, 56, 'Flutuante', NULL),
	(32, 56, 'Em suspensão', NULL),
	(33, 53, 'Individual', NULL),
	(34, 53, 'Duplo', NULL),
	(35, 64, 'Em suspensão', NULL),
	(36, 64, 'Em apoio', NULL),
	(37, 64, 'De 9 metros', NULL),
	(38, 64, 'Da ala', NULL),
	(39, 3, 'De penálti', NULL),
	(40, 3, 'De livre direto', NULL);

-- A despejar estrutura para tabela projeto_final.submetricas_jogo
DROP TABLE IF EXISTS `submetricas_jogo`;
CREATE TABLE IF NOT EXISTS `submetricas_jogo` (
  `jogo_id` int NOT NULL,
  `jogador_id` int NOT NULL,
  `submetrica_id` int NOT NULL,
  `valor` decimal(20,6) NOT NULL,
  `sucessos` decimal(20,6) NOT NULL DEFAULT '0.000000',
  PRIMARY KEY (`jogo_id`,`jogador_id`,`submetrica_id`),
  KEY `jogador_id` (`jogador_id`),
  KEY `submetrica_id` (`submetrica_id`),
  CONSTRAINT `submetricas_jogo_ibfk_1` FOREIGN KEY (`jogo_id`) REFERENCES `jogo` (`id`),
  CONSTRAINT `submetricas_jogo_ibfk_2` FOREIGN KEY (`jogador_id`) REFERENCES `jogador` (`id`),
  CONSTRAINT `submetricas_jogo_ibfk_3` FOREIGN KEY (`submetrica_id`) REFERENCES `submetricas` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- A despejar dados para tabela projeto_final.submetricas_jogo: ~0 rows (aproximadamente)

-- A despejar estrutura para tabela projeto_final.tipo_competicao
DROP TABLE IF EXISTS `tipo_competicao`;
CREATE TABLE IF NOT EXISTS `tipo_competicao` (
  `id` int NOT NULL AUTO_INCREMENT,
  `tipo` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- A despejar dados para tabela projeto_final.tipo_competicao: ~0 rows (aproximadamente)

-- A despejar estrutura para tabela projeto_final.tipo_utilizador
DROP TABLE IF EXISTS `tipo_utilizador`;
CREATE TABLE IF NOT EXISTS `tipo_utilizador` (
  `id` int NOT NULL AUTO_INCREMENT,
  `tipo` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL DEFAULT '0',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- A despejar dados para tabela projeto_final.tipo_utilizador: ~3 rows (aproximadamente)
INSERT INTO `tipo_utilizador` (`id`, `tipo`) VALUES
	(1, 'Admin'),
	(2, 'Gestor'),
	(3, 'Jogador');

-- A despejar estrutura para tabela projeto_final.utilizadores
DROP TABLE IF EXISTS `utilizadores`;
CREATE TABLE IF NOT EXISTS `utilizadores` (
  `id` int NOT NULL AUTO_INCREMENT,
  `primeiro_nome` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL DEFAULT '0',
  `apelido` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `tipo` int NOT NULL DEFAULT '0',
  `password` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `email` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `foto_url` text CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci,
  `data_registo` date NOT NULL,
  PRIMARY KEY (`id`),
  KEY `FK_utilizadores_tipo_utilizador` (`tipo`) USING BTREE,
  CONSTRAINT `FK_utilizadores_tipo_utilizador` FOREIGN KEY (`tipo`) REFERENCES `tipo_utilizador` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- A despejar dados para tabela projeto_final.utilizadores: ~0 rows (aproximadamente)

-- A despejar estrutura para vista projeto_final.vw_estatisticas_jogador_epoca
DROP VIEW IF EXISTS `vw_estatisticas_jogador_epoca`;
-- A criar tabela temporária para vencer erros de dependências VIEW
CREATE TABLE `vw_estatisticas_jogador_epoca` (
	`jogador_id` INT NOT NULL,
	`nome_jogador` VARCHAR(1) NULL COLLATE 'utf8mb4_general_ci',
	`epoca_id` INT NOT NULL,
	`metrica_id` INT NOT NULL,
	`metrica` VARCHAR(1) NOT NULL COLLATE 'utf8mb4_general_ci',
	`total_epoca` DECIMAL(42,6) NULL,
	`media_por_jogo` DECIMAL(24,10) NULL,
	`jogos` BIGINT NOT NULL,
	`sucessos_epoca` DECIMAL(42,6) NULL,
	`percentagem_sucesso` DECIMAL(47,1) NULL
);

-- A despejar estrutura para vista projeto_final.vw_estatisticas_submetricas_jogador_epoca
DROP VIEW IF EXISTS `vw_estatisticas_submetricas_jogador_epoca`;
-- A criar tabela temporária para vencer erros de dependências VIEW
CREATE TABLE `vw_estatisticas_submetricas_jogador_epoca` (
	`jogador_id` INT NOT NULL,
	`nome_jogador` VARCHAR(1) NULL COLLATE 'utf8mb4_general_ci',
	`epoca_id` INT NOT NULL,
	`metrica_id` INT NOT NULL,
	`metrica` VARCHAR(1) NOT NULL COLLATE 'utf8mb4_general_ci',
	`submetrica_id` INT NOT NULL,
	`submetrica` VARCHAR(1) NOT NULL COLLATE 'utf8mb4_general_ci',
	`total_epoca` DECIMAL(42,6) NULL,
	`jogos` BIGINT NOT NULL,
	`percentagem_da_metrica` DECIMAL(47,1) NULL
);

-- A despejar estrutura para tabela projeto_final.zona_lesao
DROP TABLE IF EXISTS `zona_lesao`;
CREATE TABLE IF NOT EXISTS `zona_lesao` (
  `id` int NOT NULL AUTO_INCREMENT,
  `descricao` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `segmento` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=27 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- A despejar dados para tabela projeto_final.zona_lesao: ~26 rows (aproximadamente)
INSERT INTO `zona_lesao` (`id`, `descricao`, `segmento`) VALUES
	(1, 'Cabeça / Crânio', 'Cabeça e Pescoço'),
	(2, 'Rosto / Face', 'Cabeça e Pescoço'),
	(3, 'Coluna Cervical / Pescoço', 'Cabeça e Pescoço'),
	(4, 'Ombro', 'Membros Superiores'),
	(5, 'Clavícula', 'Membros Superiores'),
	(6, 'Braço / Bíceps / Tríceps', 'Membros Superiores'),
	(7, 'Cotovelo', 'Membros Superiores'),
	(8, 'Antebraço', 'Membros Superiores'),
	(9, 'Punho / Pulso', 'Membros Superiores'),
	(10, 'Mão / Dedos', 'Membros Superiores'),
	(11, 'Peito / Tórax / Costelas', 'Tronco'),
	(12, 'Abdómen', 'Tronco'),
	(13, 'Coluna Lombar / Costas', 'Tronco'),
	(14, 'Anca / Pélvis', 'Anca e Virilha'),
	(15, 'Virilha / Adutores', 'Anca e Virilha'),
	(16, 'Glúteo', 'Anca e Virilha'),
	(17, 'Coxa Anterior (Quadríceps)', 'Membros Inferiores'),
	(18, 'Coxa Posterior (Isquiotibiais)', 'Membros Inferiores'),
	(19, 'Joelho (Ligamentos / Menisco)', 'Membros Inferiores'),
	(20, 'Rótula / Tendão Rotuliano', 'Membros Inferiores'),
	(21, 'Perna / Tíbia / Perónio', 'Membros Inferiores'),
	(22, 'Gémeos / Panturrilha', 'Membros Inferiores'),
	(23, 'Tendão de Aquiles', 'Membros Inferiores'),
	(24, 'Tornozelo', 'Membros Inferiores'),
	(25, 'Pé / Dedos do Pé', 'Membros Inferiores'),
	(26, 'Planta do Pé / Fascia Plantar', 'Membros Inferiores');

-- A despejar estrutura para disparador projeto_final.trg_inserir_gestor_automatico
DROP TRIGGER IF EXISTS `trg_inserir_gestor_automatico`;
SET @OLDTMP_SQL_MODE=@@SQL_MODE, SQL_MODE='ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION';
DELIMITER //
CREATE TRIGGER `trg_inserir_gestor_automatico` AFTER INSERT ON `utilizadores` FOR EACH ROW BEGIN
	if NEW.tipo = 2 then
		INSERT INTO gestor(primeiro_nome, apelido, equipa_id, utilizador_id) VALUES(NEW.primeiro_nome, NEW.apelido, NULL, NEW.id);
	END if;
END//
DELIMITER ;
SET SQL_MODE=@OLDTMP_SQL_MODE;

-- A remover tabela temporária e a criar estrutura VIEW final
DROP TABLE IF EXISTS `vw_estatisticas_jogador_epoca`;
CREATE ALGORITHM=UNDEFINED SQL SECURITY DEFINER VIEW `vw_estatisticas_jogador_epoca` AS select `jogador`.`id` AS `jogador_id`,trim(concat_ws(' ',`jogador`.`primeiro_nome`,`jogador`.`apelido`)) AS `nome_jogador`,`jogo`.`epoca_id` AS `epoca_id`,`metricas`.`id` AS `metrica_id`,`metricas`.`descricao` AS `metrica`,sum(`metricas_jogo`.`valor`) AS `total_epoca`,avg(`metricas_jogo`.`valor`) AS `media_por_jogo`,count(distinct `metricas_jogo`.`jogo_id`) AS `jogos`,sum(`metricas_jogo`.`sucessos`) AS `sucessos_epoca`,if((`metricas`.`tem_sucesso` = 1),round(((100 * sum(`metricas_jogo`.`sucessos`)) / nullif(sum(`metricas_jogo`.`valor`),0)),1),NULL) AS `percentagem_sucesso` from (((`metricas_jogo` join `jogador` on((`jogador`.`id` = `metricas_jogo`.`jogador_id`))) join `jogo` on((`jogo`.`id` = `metricas_jogo`.`jogo_id`))) join `metricas` on((`metricas`.`id` = `metricas_jogo`.`metrica_id`))) group by `jogador`.`id`,`jogador`.`primeiro_nome`,`jogador`.`apelido`,`jogo`.`epoca_id`,`metricas`.`id`,`metricas`.`descricao`,`metricas`.`tem_sucesso`
;

-- A remover tabela temporária e a criar estrutura VIEW final
DROP TABLE IF EXISTS `vw_estatisticas_submetricas_jogador_epoca`;
CREATE ALGORITHM=UNDEFINED SQL SECURITY DEFINER VIEW `vw_estatisticas_submetricas_jogador_epoca` AS select `t`.`jogador_id` AS `jogador_id`,`t`.`nome_jogador` AS `nome_jogador`,`t`.`epoca_id` AS `epoca_id`,`t`.`metrica_id` AS `metrica_id`,`t`.`metrica` AS `metrica`,`t`.`submetrica_id` AS `submetrica_id`,`t`.`submetrica` AS `submetrica`,`t`.`total_epoca` AS `total_epoca`,`t`.`jogos` AS `jogos`,round(((100 * `t`.`total_epoca`) / nullif(`e`.`total_epoca`,0)),1) AS `percentagem_da_metrica` from ((select `j`.`id` AS `jogador_id`,trim(concat_ws(' ',`j`.`primeiro_nome`,`j`.`apelido`)) AS `nome_jogador`,`g`.`epoca_id` AS `epoca_id`,`m`.`id` AS `metrica_id`,`m`.`descricao` AS `metrica`,`s`.`id` AS `submetrica_id`,`s`.`descricao` AS `submetrica`,sum(`sj`.`valor`) AS `total_epoca`,count(distinct `sj`.`jogo_id`) AS `jogos` from ((((`submetricas_jogo` `sj` join `submetricas` `s` on((`s`.`id` = `sj`.`submetrica_id`))) join `metricas` `m` on((`m`.`id` = `s`.`metrica_id`))) join `jogador` `j` on((`j`.`id` = `sj`.`jogador_id`))) join `jogo` `g` on((`g`.`id` = `sj`.`jogo_id`))) group by `j`.`id`,`j`.`primeiro_nome`,`j`.`apelido`,`g`.`epoca_id`,`m`.`id`,`m`.`descricao`,`s`.`id`,`s`.`descricao`) `t` left join `vw_estatisticas_jogador_epoca` `e` on(((`e`.`jogador_id` = `t`.`jogador_id`) and (`e`.`epoca_id` = `t`.`epoca_id`) and (`e`.`metrica_id` = `t`.`metrica_id`))))
;

/*!40103 SET TIME_ZONE=IFNULL(@OLD_TIME_ZONE, 'system') */;
/*!40101 SET SQL_MODE=IFNULL(@OLD_SQL_MODE, '') */;
/*!40014 SET FOREIGN_KEY_CHECKS=IFNULL(@OLD_FOREIGN_KEY_CHECKS, 1) */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40111 SET SQL_NOTES=IFNULL(@OLD_SQL_NOTES, 1) */;
