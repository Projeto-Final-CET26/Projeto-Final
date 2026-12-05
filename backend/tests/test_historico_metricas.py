import importlib.util
import sys
import types
import unittest
from pathlib import Path
from unittest.mock import patch

from fastapi import FastAPI, HTTPException
from fastapi.testclient import TestClient
from sqlalchemy import Float, ForeignKey, Integer, String, create_engine, event, select
from sqlalchemy.orm import DeclarativeBase, Mapped, Session, mapped_column
from sqlalchemy.pool import StaticPool

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))


class Base(DeclarativeBase):
    pass


class Jogadores(Base):
    __tablename__ = "jogador"
    id: Mapped[int] = mapped_column(primary_key=True)
    primeiro_nome: Mapped[str] = mapped_column(String)
    apelido: Mapped[str | None] = mapped_column(String, nullable=True)
    numero_camisola: Mapped[int] = mapped_column(Integer)


class Metricas(Base):
    __tablename__ = "metricas"
    id: Mapped[int] = mapped_column(primary_key=True)
    descricao: Mapped[str] = mapped_column(String)
    unidade: Mapped[str] = mapped_column(String)
    desporto_id: Mapped[int] = mapped_column(Integer)
    categoria: Mapped[int] = mapped_column(Integer)


class SubMetricas(Base):
    __tablename__ = "submetricas"
    id: Mapped[int] = mapped_column(primary_key=True)
    metrica_id: Mapped[int] = mapped_column(ForeignKey("metricas.id"))
    descricao: Mapped[str] = mapped_column(String)


class RegistoMetricas(Base):
    __tablename__ = "registo_metrica"
    id: Mapped[int] = mapped_column(primary_key=True)
    jogador_id: Mapped[int] = mapped_column(ForeignKey("jogador.id"))
    equipa_id: Mapped[int] = mapped_column(Integer)
    jogo_id: Mapped[int] = mapped_column(Integer)
    metrica_id: Mapped[int] = mapped_column(ForeignKey("metricas.id"))
    periodo: Mapped[int] = mapped_column(Integer)
    tempo_segundos: Mapped[float] = mapped_column(Float)
    sucesso: Mapped[str] = mapped_column(String)
    tem_posicao: Mapped[str] = mapped_column(String)
    obs: Mapped[str | None] = mapped_column(String, nullable=True)


class RegistoSubMetricas(Base):
    __tablename__ = "registo_submetricas"
    registo_metrica_id: Mapped[int] = mapped_column(ForeignKey("registo_metrica.id"), primary_key=True)
    submetrica_id: Mapped[int] = mapped_column(ForeignKey("submetricas.id"), primary_key=True)


class CoordernadasMetricas(Base):
    __tablename__ = "coordenadas_metrica"
    id: Mapped[int] = mapped_column(primary_key=True)
    registo_metrica_id: Mapped[int] = mapped_column(ForeignKey("registo_metrica.id"))
    posicao_X: Mapped[float] = mapped_column(Float)
    posicao_Y: Mapped[float] = mapped_column(Float)


models = types.ModuleType("models")
for model in (Jogadores, Metricas, SubMetricas, RegistoMetricas, RegistoSubMetricas, CoordernadasMetricas):
    setattr(models, model.__name__, model)
database = types.ModuleType("database")
database.get_db = lambda: None
spec = importlib.util.spec_from_file_location("metricas_teste", Path(__file__).resolve().parents[1] / "routers" / "metricas.py")
router = importlib.util.module_from_spec(spec)
with patch.dict(sys.modules, {"database": database, "models": models}):
    spec.loader.exec_module(router)

from schemas.metricas import RegistoMetricasDetalhadoOut, RegistoMetricasEdicaoIn


class HistoricoMetricasTest(unittest.TestCase):
    def setUp(self):
        self.engine = create_engine("sqlite://", connect_args={"check_same_thread": False}, poolclass=StaticPool)
        @event.listens_for(self.engine, "connect")
        def ativar_chaves_estrangeiras(connection, _):
            connection.execute("PRAGMA foreign_keys=ON")
        Base.metadata.create_all(self.engine)
        self.db = Session(self.engine)
        self.db.add_all([
            Jogadores(id=3, primeiro_nome="Tiago", apelido="Ferreira", numero_camisola=1),
            Metricas(id=10, descricao="Passe", unidade="qtd", desporto_id=2, categoria=1),
            Metricas(id=20, descricao="Remate", unidade="qtd", desporto_id=2, categoria=2),
        ])
        self.db.flush()
        self.db.add_all([
            SubMetricas(id=11, metrica_id=10, descricao="Curto"),
            SubMetricas(id=21, metrica_id=20, descricao="À baliza"),
            RegistoMetricas(id=44, jogador_id=3, equipa_id=2, jogo_id=4, metrica_id=10,
                           periodo=1, tempo_segundos=23.5, sucesso="S", tem_posicao="S", obs="nota"),
        ])
        self.db.flush()
        self.db.add_all([
            RegistoSubMetricas(registo_metrica_id=44, submetrica_id=11),
            CoordernadasMetricas(registo_metrica_id=44, posicao_X=20, posicao_Y=30),
            CoordernadasMetricas(registo_metrica_id=44, posicao_X=90, posicao_Y=10),
        ])
        self.db.commit()

    def tearDown(self):
        self.db.close()
        self.engine.dispose()

    def dados(self, **alteracoes):
        valores = dict(jogador_id=3, equipa_id=2, jogo_id=4, metrica_id=10, periodo=1,
                       tempo_segundos=23.5, sucesso="S", tem_posicao="S", obs="nota")
        valores.update(alteracoes)
        return RegistoMetricasEdicaoIn(**valores)

    def test_api_metricas_usa_campos_da_tabela(self):
        app = FastAPI()
        app.include_router(router.router)
        app.dependency_overrides[database.get_db] = lambda: self.db
        with TestClient(app) as client:
            resposta = client.get("/metricas")
            self.assertEqual(resposta.status_code, 200)
            self.assertEqual(resposta.json()[0], {
                "id": 10, "descricao": "Passe", "unidade": "qtd", "desporto_id": 2, "categoria": 1
            })
            dados = {"descricao": "Cruzamento", "unidade": "qtd", "desporto_id": 2, "categoria": 3}
            resposta = client.post("/metricas", json=dados)
            self.assertEqual(resposta.status_code, 201)
            dados["categoria"] = 4
            resposta = client.put(f"/metricas/{resposta.json()['id']}", json=dados)
            self.assertEqual(resposta.status_code, 200)
            self.assertEqual(resposta.json()["categoria"], 4)

    def test_historico_inclui_detalhes_e_todas_as_associacoes(self):
        dados = router.listar_registos_jogo(4, self.db)
        registo = RegistoMetricasDetalhadoOut.model_validate(dados[0])
        self.assertEqual((registo.jogador_nome, registo.metrica_descricao), ("Tiago Ferreira", "Passe"))
        self.assertEqual([s.id for s in registo.submetricas], [11])
        self.assertEqual([(c.posicao_X, c.posicao_Y) for c in registo.coordenadas], [(20, 30), (90, 10)])

    def test_editar_metrica_e_remover_posicao_atualiza_associacoes(self):
        dados = self.dados(metrica_id=20, periodo=2, tempo_segundos=55.5, sucesso="N",
                           tem_posicao="N", obs="corrigido", submetrica_ids=[21], coordenadas=[])
        router.atualizar_registo(44, dados, self.db)
        registo = self.db.get(RegistoMetricas, 44)
        self.assertEqual((registo.metrica_id, registo.periodo, registo.tempo_segundos, registo.sucesso, registo.obs),
                         (20, 2, 55.5, "N", "corrigido"))
        self.assertEqual([s.submetrica_id for s in self.db.scalars(select(RegistoSubMetricas))], [21])
        self.assertEqual(self.db.scalars(select(CoordernadasMetricas)).all(), [])

    def test_rejeita_associacoes_incompativeis_sem_alterar_registo(self):
        with self.assertRaises(HTTPException):
            router.atualizar_registo(44, self.dados(metrica_id=20, submetrica_ids=[11]), self.db)
        with self.assertRaises(HTTPException):
            router.atualizar_registo(44, self.dados(tem_posicao="N", coordenadas=[{"posicao_X": 1, "posicao_Y": 2}]), self.db)
        self.assertEqual(self.db.get(RegistoMetricas, 44).metrica_id, 10)
        self.assertEqual(len(self.db.scalars(select(CoordernadasMetricas)).all()), 2)

    def test_edicao_sem_listas_preserva_associacoes(self):
        router.atualizar_registo(44, self.dados(obs="atualizado"), self.db)
        self.assertEqual([s.submetrica_id for s in self.db.scalars(select(RegistoSubMetricas))], [11])
        self.assertEqual(len(self.db.scalars(select(CoordernadasMetricas)).all()), 2)

    def test_edicao_com_listas_mantem_todas_as_associacoes(self):
        dados = self.dados(submetrica_ids=[11], coordenadas=[
            {"posicao_X": 20, "posicao_Y": 30}, {"posicao_X": 90, "posicao_Y": 10}
        ])
        router.atualizar_registo(44, dados, self.db)
        self.assertEqual([s.submetrica_id for s in self.db.scalars(select(RegistoSubMetricas))], [11])
        self.assertEqual([(c.posicao_X, c.posicao_Y) for c in self.db.scalars(select(CoordernadasMetricas))],
                         [(20, 30), (90, 10)])

    def test_id_invalido_reverte_tambem_as_associacoes(self):
        dados = self.dados(jogador_id=999, tem_posicao="N", coordenadas=[], submetrica_ids=[])
        with self.assertRaises(HTTPException) as erro:
            router.atualizar_registo(44, dados, self.db)
        self.assertEqual(erro.exception.status_code, 422)
        self.assertEqual(self.db.get(RegistoMetricas, 44).jogador_id, 3)
        self.assertEqual([s.submetrica_id for s in self.db.scalars(select(RegistoSubMetricas))], [11])
        self.assertEqual(len(self.db.scalars(select(CoordernadasMetricas)).all()), 2)


if __name__ == "__main__":
    unittest.main()
