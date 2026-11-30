from datetime import date, datetime

from pydantic import BaseModel


class UtilizadorIn(BaseModel):
    primeiro_nome: str
    apelido: str | None
    tipo: int
    password: str
    email: str
    foto_url: str


class UtilizadorOut(UtilizadorIn):
    id: int

    model_config = {"from_attributes": True}