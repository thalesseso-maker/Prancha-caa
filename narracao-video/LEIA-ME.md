# Narração → vídeo curto

Transforma uma narração em português em vídeo vertical (1080×1920) com texto animado e a palavra falada em destaque. Independente do app da prancha.

```
./instalar.sh                              # uma vez por máquina
./fazer-video.sh entrada/minha-fala.m4a    # gera saida/minha-fala.mp4
```

A transcrição pode errar palavras. Para corrigir, edite `saida/minha-fala.json` (só os campos `texto`) e gere de novo, sem transcrever:

```
./fazer-video.sh entrada/minha-fala.m4a saida/minha-fala.json
```

- `transcrever.py`: áudio → palavras com tempo (faster-whisper, Whisper large-v3-turbo)
- `src/Narracao.tsx`: cores, formas, letra e animação (Remotion)
- `entrada/` e `saida/` ficam fora do Git, para gravações não irem para o GitHub.

O Remotion é gratuito para pessoas e empresas de até 3 funcionários; acima disso exige licença.
