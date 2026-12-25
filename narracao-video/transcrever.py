"""Transcreve uma narração em português, com o tempo de cada palavra.

Uso: transcrever.py <audio> <legendas.json>
"""
import json
import os
import sys

import numpy as np
from faster_whisper import WhisperModel, decode_audio

MODELO = os.environ.get("NARRACAO_MODELO", "/opt/narracao/model")
MAX_PALAVRAS = 6
MAX_LETRAS = 34
# Palavras que não devem ficar sozinhas no fim de uma tela.
LIGACAO = set(
    "a o e as os um uma uns umas de da do das dos em na no nas nos que com por "
    "para pra ou se ao à aos às é".split()
)


def acertar_inicios(palavras, som, taxa=16000):
    """Depois de uma pausa o Whisper marca a palavra cedo demais; avança o
    início até onde o som realmente começa."""
    passo = taxa // 100
    n = len(som) // passo
    volume = np.sqrt((som[: n * passo].reshape(n, passo) ** 2).mean(axis=1))
    limite = np.percentile(volume, 95) * 0.04
    for p in palavras:
        i, ultimo = int(p["inicio"] * 100), int(p["fim"] * 100) - 5
        while i < min(ultimo, n) and volume[i] < limite:
            i += 1
        p["inicio"] = max(p["inicio"], i / 100)


def dividir(palavras):
    """Agrupa as palavras em telas curtas, quebrando na pontuação e nas pausas."""
    telas, atual = [], []
    for i, p in enumerate(palavras):
        atual.append(p)
        prox = palavras[i + 1] if i + 1 < len(palavras) else None
        letras = sum(len(x["texto"]) + 1 for x in atual)
        cheia = prox and (
            len(atual) >= MAX_PALAVRAS or letras + len(prox["texto"]) > MAX_LETRAS
        )
        if cheia and prox["texto"][-1] in ".!?…" and letras + len(prox["texto"]) <= MAX_LETRAS + 8:
            cheia = False  # não deixa a última palavra da frase sozinha
        fim_de_frase = p["texto"][-1] in ".!?…"
        virgula = p["texto"][-1] in ",;:" and len(atual) >= 3
        pausa = prox and prox["inicio"] - p["fim"] > 0.6
        if not prox or cheia or fim_de_frase or virgula or pausa:
            sobra = []
            if cheia and not (fim_de_frase or virgula or pausa):
                while len(atual) > 2 and atual[-1]["texto"].lower() in LIGACAO:
                    sobra.insert(0, atual.pop())
            telas.append({"palavras": atual, "fimDeFrase": fim_de_frase})
            atual = sobra
    return telas


def main():
    audio, saida = sys.argv[1:3]
    modelo = WhisperModel(
        MODELO, device="cpu", compute_type="int8", cpu_threads=os.cpu_count() or 4
    )
    som = decode_audio(audio)
    segmentos, info = modelo.transcribe(
        som, language="pt", word_timestamps=True, vad_filter=True, beam_size=5
    )
    palavras = [
        {"texto": w.word.strip(), "inicio": round(w.start, 3), "fim": round(w.end, 3)}
        for s in segmentos
        for w in s.words
        if w.word.strip()
    ]
    if not palavras:
        sys.exit("Nenhuma fala encontrada no áudio.")
    acertar_inicios(palavras, som)
    dados = {"duracao": round(info.duration, 3), "telas": dividir(palavras)}
    with open(saida, "w", encoding="utf-8") as f:
        json.dump(dados, f, ensure_ascii=False, indent=1)
    print(" ".join(p["texto"] for p in palavras))


if __name__ == "__main__":
    main()
