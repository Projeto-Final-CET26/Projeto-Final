# Plano do gestor: o que falta

Dec 14, 2026 · @Guilherme

## Como ler e por onde começar

O gestor precisa de oito fases de funcionalidades antes da análise estatística. Cada item tem a origem: **(G)** é ideia tua, **(S)** é sugestão minha a partir da base de dados atual.

Ordem de trabalho sugerida, cada fase assenta na anterior:

1. **Fundações:** login, token e contexto da equipa em todos os endpoints.
2. **Clube:** campo, época, competições e equipas adversárias.
3. **Plantel:** jogadores, posições, posições secundárias e lesões.
4. **Catálogo:** categorias, métricas, submétricas e métricas por posição.
5. **Táticas e jogos:** CRUD de táticas, agendar jogo, convocatória e estado.
6. **Ao vivo:** registar, anular, substituições e finalizar partida.
7. **Resumo e histórico:** tabela de somas, consulta e edição de jogos.
8. **Visão geral:** o ecrã inicial, que só junta dados que já existem.

## Lista completa por bloco

### 1. Login e segurança

- [ ] **Login** (G): `POST /login` com password guardada em hash e token JWT.
- [ ] **Registo de gestor** (S): cria o utilizador do tipo 5; o trigger cria o gestor.
- [ ] **`GET /me`** (S): devolve utilizador, gestor e equipa para o frontend.
- [ ] **Filtro por equipa** (S): todos os endpoints usam a equipa do token, nunca um id vindo do URL.
- [ ] **CORS** (S): o frontend abre a partir de `file://`, o FastAPI tem de o permitir.

### 2. Clube

- [ ] **Associar campo** (G): CRUD de campo e ligação em `equipa.campo_id`.
- [ ] **Época** (G): CRUD e época ativa, para os ecrãs abrirem na época certa (S).
- [ ] **Perfil da equipa** (S): nome, logo, escalão e cidade editáveis.
- [ ] **Competições** (S): CRUD e ligação ao jogo.
- [ ] **Equipas adversárias** (S): criar adversários, que o jogo precisa em `equipa_fora`. ???

### 3. Plantel

- [ ] **Criar jogadores** (G): dados pessoais, número de camisola e foto.
- [ ] **Posições e posições secundárias** (G): por desporto da equipa.
- [ ] **Plantel por época** (S): `jogador_equipas` como única fonte de verdade.
- [ ] **Lesões, CRUD** (G): zona, estado e datas; aviso na convocatória quando o jogador está lesionado (S).
- [ ] **Jogador sem utilizador** (S): `utilizador_id` vazio até o jogador reclamar o perfil.

### 4. Catálogo de métricas

- [ ] **Categorias de métricas** (G): da plataforma e do clube (S).
- [ ] **Métricas** (G): do catálogo e criadas pelo gestor (S), com `tem_sucesso`.
- [ ] **Submétricas** (G): gerais e do clube.
- [ ] **Associar posição a métricas** (G): regra de o clube substituir os valores por defeito.
- [ ] **`GET /jogos/{id}/catalogo`** (S): categorias, métricas e submétricas num só pedido.

### 5. Táticas //Falta tabelas para isto

- [ ] **Criação de tática** (G): nome, formação e descrição.
- [ ] **Posições da formação no campo** (S, opcional): para desenhar a tática.

### 6. Jogos

- [ ] **CRUD do jogo** (S): agendar, editar e cancelar.
- [ ] **Convocatória** (S): titulares e suplentes em `jogo_jogadores`.
- [ ] **Tática do jogo** (S): é o que permite cruzar tática com resultado.
- [ ] **Estado do jogo** (S): agendado, ao vivo e finalizado.

### 7. Registo ao vivo

- [ ] **Registar métrica** (S): com submétricas, resultado e posição opcional.
- [ ] **Golo** (S): atalho que regista Remate com sucesso.
- [ ] **Substituições** (S): endpoint para `jogo_substituicoes`.
- [ ] **Anular registo** (S): marcar como anulado, sem apagar.
- [ ] **Finalizar partida** (S): recalcula os resumos e preenche o resultado.

### 8. Resumo e histórico

- [ ] **Resumo do jogo** (G): tabela da soma de métricas e submétricas.
- [ ] **Histórico de jogos** (G): lista com filtros por época e competição.
- [ ] **Edição do jogo** (G): corrigir registos e recalcular o resumo (S).

### 9. Visão geral e plantel

- [ ] **Visão geral** (S): próximos jogos, últimos resultados, lesionados e contagens simples.
- [ ] **Página Plantel** (S): lista com filtros por posição e estado.

## Alterações à base de dados

As alterações partem da versão mais recente do dump (`bd_projeto_final.sql`). Todas são sugestões (S), exceto onde indicado.

| Tabela | Alteração | Para quê |
| --- | --- | --- |
| `jogo` | Coluna `estado` (agendado, ao vivo, finalizado) | Bloquear registos num jogo fechado |
| `jogo` | Coluna `competicao_id` | Ligar o jogo à competição |
| `tatica` (nova) | `id`, `equipa_id`, `desporto_id`, `nome`, `formacao`, `descricao` (G) | Criação de táticas |
| `jogo_taticas` (nova) | `jogo_id`, `equipa_id`, `tatica_id` | Tática usada em cada jogo |
| `tatica_posicoes` (nova, opcional) | `tatica_id`, `posicao_id`, `x`, `y` | Desenhar a formação no campo |
| `registo_metrica` | Coluna `anulado` | Anular em vez de apagar |
| `metricas` | Colunas `equipa_id` (NULL = plataforma), `tem_sucesso`, `ativo` | Métricas criadas pelo gestor |
| `categoria_metricas` | Coluna `equipa_id` (NULL = plataforma) | Categorias criadas pelo gestor |
| `epoca` | Colunas `data_inicio`, `data_fim`, `ativa` | Época ativa por defeito |
| `equipa` | Coluna que distingue adversário de equipa com gestor | Adversários em `equipa_fora` |
| `jogo_jogadores` | UNIQUE (`jogo_id`, `jogador_id`) | Evitar convocar duas vezes |
| `jogador` | Deixar de usar `equipa_id` e `posicao`; `utilizador_id` pode ser vazio | Uma só fonte de verdade no plantel |
| `utilizadores` | `password` com tamanho para hash; `email` UNIQUE | Login seguro |
| `lesao` | Confirmar se `zona` é chave para `zona_lesao` ou texto | CRUD das lesões |

## Decisões em aberto e próximos passos

Decisões que só tu e o Filipe podem tomar:

- [ ] **Lesões:** a tabela `zona_lesao` não aparece no dump mais recente. A zona é uma chave ou texto livre?
- [ ] **Tática do adversário:** guardamos só a tática da nossa equipa ou das duas?
- [ ] **Adversários:** equipas normais com uma marca de adversário, ou uma tabela à parte?
- [ ] **Métricas do clube:** as linhas do clube substituem as da plataforma numa posição, ou juntam-se a elas? A regra que usei até agora é substituir.
- [ ] **Vários gestores por equipa:** permitimos treinador adjunto e que permissões tem?

O que posso preparar a seguir:

- [ ] Script SQL com todas as alterações da tabela acima.
- [ ] Esqueleto FastAPI com estrutura de pastas e login por token.
