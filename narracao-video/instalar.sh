#!/usr/bin/env bash
# Instala o que falta para transcrever narrações e gerar vídeos (Linux).
# Pode ser rodado de novo sem problema: só baixa o que ainda não existe.
set -euo pipefail
cd "$(dirname "$(realpath "$0")")"
base=/opt/narracao
export HF_HUB_DISABLE_XET=1 HF_HUB_DISABLE_TELEMETRY=1

mkdir -p "$base"
[ -x "$base/venv/bin/python" ] || python3 -m venv "$base/venv"
"$base/venv/bin/pip" install -q --disable-pip-version-check -r requirements.txt
[ -f "$base/model/model.bin" ] || "$base/venv/bin/hf" download \
  mobiuslabsgmbh/faster-whisper-large-v3-turbo --local-dir "$base/model" >/dev/null
npm ci --no-audit --no-fund
echo "Instalação concluída."
