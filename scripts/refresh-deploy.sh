#!/usr/bin/env bash
# ---------------------------------------------------------------------------
# refresh-deploy.sh — sinkronkan data dari GitHub + cek host, lalu deploy.
#
# Urutan:
#   1. tarik snapshot GitHub (kontribusi, repo, bahasa) lewat `gh` CLI
#   2. probe ulang 9 host (status, judul, latency)
#   3. kalau ada perubahan: tsc + privacy-audit, commit, push
#   4. build & jalankan ulang container di server lewat SSH key (tanpa password)
#
# Keluar tanpa melakukan apa pun kalau data tidak berubah — supaya jadwal
# harian tidak menumpuk commit kosong.
#
# Pemakaian:  scripts/refresh-deploy.sh [--dry-run]
# ---------------------------------------------------------------------------
set -euo pipefail

REPO="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$REPO"

SSH_KEY="${ZAN_SSH_KEY:-$HOME/.ssh/id_ed25519_zan_porto}"
SSH_HOST="${ZAN_SSH_HOST:-ubuntu@43.173.40.121}"
REMOTE_DIR="${ZAN_REMOTE_DIR:-/home/ubuntu/zan-porto}"
DRY=0
[ "${1:-}" = "--dry-run" ] && DRY=1

log() { printf '[%s] %s\n' "$(date +%H:%M:%S)" "$*"; }

log "1/4 snapshot github"
npm run --silent data:github

log "2/4 probe host"
npm run --silent data:domains

if git diff --quiet -- data/; then
  log "tidak ada perubahan data — selesai"
  exit 0
fi

log "perubahan terdeteksi:"
git --no-pager diff --stat -- data/ | sed 's/^/    /'

if [ "$DRY" = "1" ]; then
  log "dry-run: berhenti sebelum commit"
  exit 0
fi

log "3/4 verifikasi"
npm run --silent typecheck
node scripts/privacy-audit.mjs

STAMP="$(date +%Y-%m-%d)"
git add data/
git commit -q -m "data: sinkron snapshot $STAMP

Dijalankan otomatis oleh scripts/refresh-deploy.sh:
- snapshot GitHub (kontribusi 12 bulan, repo, bahasa, byte)
- probe 9 host (status, judul, latency)"
git push -q origin main
log "commit + push selesai"

log "4/4 deploy ke $SSH_HOST"
ssh -i "$SSH_KEY" -o BatchMode=yes -o StrictHostKeyChecking=accept-new "$SSH_HOST" "
  set -e
  cd $REMOTE_DIR
  git pull -q origin main
  docker compose build -q
  docker compose up -d
  sleep 6
  docker inspect portofolio --format 'health={{.State.Health.Status}}'
"
log "selesai"
