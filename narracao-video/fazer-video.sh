#!/usr/bin/env bash
# Transforma uma narração em vídeo vertical animado (1080x1920).
#
#   ./fazer-video.sh narracao.m4a                  transcreve e gera o vídeo
#   ./fazer-video.sh narracao.m4a legendas.json    usa uma transcrição já corrigida
#   ./fazer-video.sh --roteiro roteiros/o-grito.json narracao.m4a
#                                                  usa as cenas desenhadas do roteiro
set -euo pipefail

roteiro=
if [ "${1:-}" = "--roteiro" ]; then roteiro=$(realpath "$2"); shift 2; fi
[ $# -ge 1 ] || { echo "Uso: $0 <audio> [legendas.json]" >&2; exit 1; }
[ -f "$1" ] || { echo "Áudio não encontrado: $1" >&2; exit 1; }
audio=$(realpath "$1")
legendas=${2:+$(realpath "$2")}

cd "$(dirname "$(realpath "$0")")"
nome=$(basename "${audio%.*}")
mkdir -p saida
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

echo "1/3 Ajustando o volume"
ffmpeg -v error -y -i "$audio" -vn -af loudnorm=I=-14:TP=-1.5:LRA=11 \
  -ar 48000 -ac 2 "$tmp/narracao.wav"

json="$PWD/saida/$nome.json"
if [ -n "$legendas" ]; then
  echo "2/3 Usando as legendas de $legendas"
  [ "$legendas" = "$json" ] || cp "$legendas" "$json"
else
  echo "2/3 Transcrevendo"
  "${NARRACAO_PYTHON:-/opt/narracao/venv/bin/python}" transcrever.py "$tmp/narracao.wav" "$json"
fi

composicao=Narracao
if [ -n "$roteiro" ]; then
  composicao=$(python3 -c 'import json,sys; print(json.load(open(sys.argv[1]))["composicao"])' "$roteiro")
  [ -n "$legendas" ] || "${NARRACAO_PYTHON:-/opt/narracao/venv/bin/python}" alinhar.py "$roteiro" "$json"
fi

echo "3/3 Gerando o vídeo"
navegador=${NARRACAO_NAVEGADOR:-/opt/pw-browsers/chromium_headless_shell}
opcoes=()
[ -x "$navegador" ] && opcoes+=("--browser-executable=$navegador")
npx remotion render src/index.ts "$composicao" "saida/$nome.mp4" \
  --props="$json" --public-dir="$tmp" --codec=h264 --pixel-format=yuv420p --color-space=bt709 \
  --crf=20 --concurrency="$(nproc)" --log=error "${opcoes[@]}"
echo "Pronto: $PWD/saida/$nome.mp4"
