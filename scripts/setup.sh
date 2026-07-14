#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

echo "==> NovaShop setup"
cd "$ROOT_DIR"

if [ ! -f backend/.env ]; then
  cp backend/.env.example backend/.env
  echo "Created backend/.env from example"
fi

if [ ! -f frontend/.env ]; then
  cp frontend/.env.example frontend/.env
  echo "Created frontend/.env from example"
fi

npm install
npm run build -w @novashop/shared

echo "==> Infra (Postgres + Redis)"
docker compose -f docker/docker-compose.dev.yml up -d

echo "==> Prisma generate"
npm run prisma:generate -w @novashop/backend

echo "Setup complete. Run: npm run dev:backend / npm run dev:frontend"
