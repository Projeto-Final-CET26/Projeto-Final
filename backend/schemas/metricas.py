from datetime import date, datetime
from typing import Literal

from pydantic import BaseModel, Field


class CoordenadaMetricasIn(BaseModel):
    registo_metrica_id: int
    posicao_X: float
    posicao_Y: float


class CoordenadaMetricasOut(CoordenadaMetricasIn):
    id: int

    model_config = {"from_attributes": True}


class MetricasIn(BaseModel):
    descricao: str
    unidade: str
    desporto_id: int
    categoria: int


class MetricasOut(MetricasIn):
    id: int

    model_config = {"from_attributes": True}


class RegistoMetricasIn(BaseModel):
    jogador_id: int
    equipa_id: int
    jogo_id: int
    metrica_id: int
    periodo: int
    tempo_segundos: float
    sucesso: str  # 'S', 'N', 'N/A'
    tem_posicao: str  # 'S', 'N'
    obs: str | None = None
    submetrica_id: int | None = None


class RegistoMetricasOut(RegistoMetricasIn):
    id: int

    model_config = {"from_attributes": True}


class PosicaoRegistoIn(BaseModel):
    posicao_X: float = Field(ge=0, le=100)
    posicao_Y: float = Field(ge=0, le=100)


class RegistoMetricasComCoordenadasIn(RegistoMetricasIn):
    coordenadas: PosicaoRegistoIn | None = None


class SubmetricaRegistoOut(BaseModel):
    id: int
    descricao: str


class PosicaoRegistoOut(BaseModel):
    posicao_X: float
    posicao_Y: float


class RegistoMetricasDetalhadoOut(RegistoMetricasOut):
    jogador_nome: str
    numero_camisola: int | None
    metrica_descricao: str
    submetricas: list[SubmetricaRegistoOut]
    coordenadas: list[PosicaoRegistoOut]


class RegistoMetricasEdicaoIn(RegistoMetricasIn):
    jogador_id: int = Field(gt=0)
    equipa_id: int = Field(gt=0)
    jogo_id: int = Field(gt=0)
    metrica_id: int = Field(gt=0)
    periodo: int = Field(gt=0)
    tempo_segundos: float = Field(ge=0, allow_inf_nan=False)
    sucesso: Literal['S', 'N', 'N/A']
    tem_posicao: Literal['S', 'N']
    obs: str | None = Field(default=None, max_length=255)
    submetrica_ids: list[int] | None = None
    coordenadas: list[PosicaoRegistoIn] | None = None


class MetricasJogoIn(BaseModel):
    gestor_id: int
    jogador_id: int
    jogo_id: int
    equipa_id: int
    metrica_id: int
    valor: float 


class MetricasJogoOut(MetricasJogoIn):
    id: int

    model_config = {"from_attributes": True}


class SubMetricaIn(BaseModel):
    metrica_id: int
    descricao: str
    equipa_id: int | None


class SubMetricaOut(SubMetricaIn):
    id: int

    model_config = {"from_attributes": True}


class RegistoSubMetricaIn(BaseModel):
    submetrica_id: int
    registo_metrica_id: int


class RegistoSubMetricaOut(RegistoSubMetricaIn):

    model_config = {"from_attributes": True}


class SubmetricasJogoIn(BaseModel):
    jogo_id: int
    jogador_id: int
    submetrica_id: int
    valor: float


class SubmetricasJogoOut(SubmetricasJogoIn):
    id: int

    model_config = {"from_attributes": True}


class PosicaoMetricaIn(BaseModel):
    posicao_id: int
    metrica_id: int
    equipa_id: int


class PosicaoMetricaOut(PosicaoMetricaIn):
    id: int

    model_config = {"from_attributes": True}

class MetricasByPosicao(BaseModel):
    id: int
    descricao: str

class CategoriaByDesporto(BaseModel):
    id: int
    desc: str

class MetricasByCategoria(BaseModel):
    id: int
    descricao: str
    categoria_desc: str

    model_config = {"from_attributes": True}

class SubmetricasByMetrica(BaseModel):
    id: int
    descricao: str
