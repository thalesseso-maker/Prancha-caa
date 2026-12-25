"""Ajusta a transcrição a um roteiro conhecido: usa as palavras do roteiro com
os tempos da fala e marca onde cada cena começa.

Uso: alinhar.py <roteiro.json> <legendas.json>   (atualiza legendas.json)
"""
import json
import re
import sys
from difflib import SequenceMatcher

from transcrever import dividir


def chave(texto):
    return re.sub(r"\W", "", texto.lower())


def main():
    with open(sys.argv[1], encoding="utf-8") as f:
        roteiro = json.load(f)
    with open(sys.argv[2], encoding="utf-8") as f:
        dados = json.load(f)
    ouvidas = [p for t in dados["telas"] for p in t["palavras"]]
    certas = [(i, w) for i, cena in enumerate(roteiro["cenas"]) for w in cena.split()]

    comparador = SequenceMatcher(
        None, [chave(w) for _, w in certas], [chave(p["texto"]) for p in ouvidas], False
    )
    if comparador.ratio() < 0.6:
        sys.exit("A narração está muito diferente do roteiro; confira o áudio.")

    palavras = []
    for tipo, a, b, c, d in comparador.get_opcodes():
        if tipo == "equal":
            tempos = [(p["inicio"], p["fim"]) for p in ouvidas[c:d]]
        else:
            falado = " ".join(p["texto"] for p in ouvidas[c:d])
            print(f'  diferença: roteiro "{" ".join(w for _, w in certas[a:b])}"'
                  f' / ouvido "{falado}"')
            if a == b:
                continue
            if c < d:
                ini, fim = ouvidas[c]["inicio"], ouvidas[d - 1]["fim"]
            else:
                ini = ouvidas[c - 1]["fim"] if c else 0
                fim = ouvidas[c]["inicio"] if c < len(ouvidas) else dados["duracao"]
            passo = (fim - ini) / (b - a)
            tempos = [(ini + k * passo, ini + (k + 1) * passo) for k in range(b - a)]
        for (cena, texto), (ini, fim) in zip(certas[a:b], tempos):
            palavras.append(
                {"texto": texto, "inicio": round(ini, 3), "fim": round(fim, 3), "cena": cena}
            )

    dados["telas"], dados["cenas"] = [], []
    for i in range(len(roteiro["cenas"])):
        da_cena = [p for p in palavras if p["cena"] == i]
        dados["cenas"].append(0 if i == 0 else da_cena[0]["inicio"])
        dados["telas"] += dividir(da_cena)
    with open(sys.argv[2], "w", encoding="utf-8") as f:
        json.dump(dados, f, ensure_ascii=False, indent=1)


if __name__ == "__main__":
    main()
