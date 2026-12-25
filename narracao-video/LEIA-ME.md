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

## Roteiros com cenas desenhadas

```
./fazer-video.sh --roteiro roteiros/o-grito.json entrada/minha-fala.m4a
```

A série "Já vou" (Thales e Claudia) fica em `roteiros/ja-vou-N.json` e `src/javou/`.

A legenda usa o texto do roteiro e as cenas seguem o ritmo da fala. Diferenças entre o roteiro e o que foi ouvido aparecem na tela, para conferir. "O grito" (TDAH, personagem Téo) está em `src/ogrito/`.

## Arquivos

- `transcrever.py`: áudio → palavras com tempo (faster-whisper, Whisper large-v3-turbo)
- `src/Narracao.tsx`: cores, formas, letra e animação (Remotion)
- `entrada/` e `saida/` ficam fora do Git, para gravações não irem para o GitHub.

O Remotion é gratuito para pessoas e empresas de até 3 funcionários; acima disso exige licença.
