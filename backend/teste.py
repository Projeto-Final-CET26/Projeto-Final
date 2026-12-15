
import requests
from bs4 import BeautifulSoup
import re
from urllib.parse import urljoin


def obter_plantel(url):

    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36",
        "Accept-Language": "pt-PT,pt;q=0.9"
    }

    resposta = requests.get(url, headers=headers, timeout=15)
    resposta.raise_for_status()

    soup = BeautifulSoup(resposta.text, "html.parser")

    jogadores = []
    ids_encontrados = set()

    # Procurar ligações para os perfis dos jogadores
    for link in soup.find_all("a", href=True):

        href = link["href"]

        if "/jogador/" not in href:
            continue

        nome = link.get_text(" ", strip=True)

        if not nome:
            continue

        # Evitar jogadores repetidos
        if href in ids_encontrados:
            continue

        ids_encontrados.add(href)

        # Procurar informações próximas do jogador
        elemento = link

        for _ in range(4):
            if elemento.parent:
                elemento = elemento.parent

        texto = elemento.get_text(" ", strip=True)

        # Número da camisola
        numero = None
        numero_match = re.search(r"(?<!\d)(\d{1,2})(?!\d)", texto)

        if numero_match:
            numero = int(numero_match.group(1))

        # Idade
        idade = None
        idade_match = re.search(r"(\d{1,2})\s+anos", texto)

        if idade_match:
            idade = int(idade_match.group(1))

        # Fotografia
        imagem = elemento.find("img")

        fotografia = None

        if imagem:
            fotografia = (
                imagem.get("src")
                or imagem.get("data-src")
                or imagem.get("data-lazy-src")
            )

            if fotografia:
                fotografia = urljoin(url, fotografia)

        jogadores.append({
            "nome": nome,
            "numero": numero,
            "idade": idade,
            "fotografia": fotografia,
            "perfil": urljoin(url, href)
        })

    return jogadores


# Testar
url = "https://www.zerozero.pt/equipa/vitoria-fc/35?search=1"

plantel = obter_plantel(url)

for jogador in plantel:
    print(jogador)

print("Total de jogadores:", len(plantel))
