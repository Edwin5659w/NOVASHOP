# Requires: PowerShell 7+ recommended
$ErrorActionPreference = 'Stop'
$Root = Split-Path -Parent $PSScriptRoot

Write-Host '==> NovaShop setup'
Set-Location $Root

if (-not (Test-Path 'backend\.env')) {
  Copy-Item 'backend\.env.example' 'backend\.env'
  Write-Host 'Created backend/.env from example'
}

if (-not (Test-Path 'frontend\.env')) {
  Copy-Item 'frontend\.env.example' 'frontend\.env'
  Write-Host 'Created frontend/.env from example'
}

npm install
npm run build -w @novashop/shared

Write-Host '==> Infra (Postgres + Redis)'
docker compose -f docker/docker-compose.dev.yml up -d

Write-Host '==> Prisma generate'
npm run prisma:generate -w @novashop/backend

Write-Host 'Setup complete. Run: npm run dev:backend / npm run dev:frontend'
