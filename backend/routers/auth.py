from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from database import get_db
from models import *
from schemas import *
from pwdlib import PasswordHash

router = APIRouter(tags=["Utilizadores, Login e Registo"])

password_hash = PasswordHash.recommended()

def hash_password(plain_password: str) -> str:
    return password_hash.hash(plain_password)

def verify_password(plain_password: str, hashed_password: str) -> bool:
    return password_hash.verify(plain_password, hashed_password)


@router.get("/utilizadores", response_model=list[UtilizadorOut])
def listar(db: Session = Depends(get_db)):
    return db.query(Utilizadores).all()

@router.get("/utilizadores/{utilizador_id}", response_model=UtilizadorOut)
def obter(utilizador_id: int, db: Session = Depends(get_db)):
    utilizador = db.query(Utilizadores).filter(Utilizadores.id == utilizador_id).first()
    if not utilizador:
        raise HTTPException(status_code=404, detail="Utilizador não encontrado.")
    return utilizador


@router.post("/utilizadores", response_model=UtilizadorOut, status_code=201)
def criar(dados: UtilizadorIn, db: Session = Depends(get_db)):
    utilizador = Utilizadores(**dados.model_dump())
    db.add(utilizador)
    db.commit()
    db.refresh(utilizador)
    return utilizador 


@router.put("/utilizadores/{utilizador_id}", response_model=EpocaOut)
def actualizar(epoca_id: int, dados: EpocaIn, db: Session = Depends(get_db)):
    epoca = db.query(Epocas).filter(Epocas.id == epoca_id).first()
    if not epoca:
        raise HTTPException(status_code=404, detail="Epoca não encontrada.")
    epoca.epoca = dados.epoca
    db.commit()
    db.refresh(epoca)
    return epoca 


@router.delete("/utilizadores/{utilizador_id}", status_code=204)
def apagar(utilizador_id: int, db: Session = Depends(get_db)):
    utilizador = db.query(Utilizadores).filter(Utilizadores.id == utilizador_id).first()
    if not utilizador:
        raise HTTPException(status_code=404, detail="Utilizador não encontrado.")
    db.delete(utilizador)
    db.commit()


#LOGIN E REGISTO
