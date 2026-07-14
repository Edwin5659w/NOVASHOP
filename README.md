# NovaShop

Plataforma de comercio electrónico empresarial — monorepo con Clean Architecture.

**Repositorio:** [https://github.com/Edwin5659w/NOVASHOP](https://github.com/Edwin5659w/NOVASHOP.git)

> Estado actual: **arquitectura y scaffolding de producción**. La lógica de negocio se implementará por etapas.

---

## Stack

| Capa     | Tecnología                                                                      |
| -------- | ------------------------------------------------------------------------------- |
| Backend  | Node.js LTS, Express, TypeScript, Prisma, PostgreSQL, Redis, JWT, Swagger, Pino |
| Frontend | React, Vite, TypeScript, TailwindCSS, TanStack Query, React Router              |
| Shared   | Zod schemas, tipos API, constantes                                              |
| Mobile   | Estructura Expo (sin implementar)                                               |
| Calidad  | ESLint, Prettier, Husky, Commitlint, Vitest, GitHub Actions                     |
| Ops      | Docker, Docker Compose                                                          |

---

## Estructura del monorepo

```
novashop/
├── backend/          # API Clean Architecture
├── frontend/         # Cliente web React
├── mobile/           # Stub React Native Expo
├── shared/           # Contratos compartidos
├── docs/             # Arquitectura, API, deployment
├── docker/           # Dockerfiles + compose
├── scripts/          # Setup y utilidades
├── .github/workflows # CI (lint, test, build)
└── package.json      # Workspaces npm
```

### Backend (`backend/src`)

```
config/         controllers/    services/
repositories/   middlewares/    routes/
validators/     dto/            entities/
interfaces/     mappers/        factories/
builders/       strategies/     container/
errors/         docs/           utils/ types/
```

### Frontend (`frontend/src`)

```
assets/   components/   layouts/   pages/
hooks/    services/     store/     routes/
types/    utils/        contexts/  providers/
styles/
```

---

## Requisitos

- Node.js >= 20 LTS
- npm >= 10
- Docker Desktop (PostgreSQL + Redis)

---

## Inicio rápido

### Windows (PowerShell)

```powershell
cd NOVASHOP
.\scripts\setup.ps1
npm run dev:backend
npm run dev:frontend
```

### Unix / macOS

```bash
cd NOVASHOP
chmod +x scripts/setup.sh
./scripts/setup.sh
npm run dev:backend
npm run dev:frontend
```

### Manual

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
npm install
docker compose -f docker/docker-compose.dev.yml up -d
npm run build -w @novashop/shared
npm run prisma:generate -w @novashop/backend
npm run prisma:migrate -w @novashop/backend
npm run dev:backend
npm run dev:frontend
```

| Servicio | URL                                 |
| -------- | ----------------------------------- |
| Frontend | http://localhost:5173               |
| API      | http://localhost:4000/api/v1        |
| Swagger  | http://localhost:4000/api/docs      |
| Health   | http://localhost:4000/api/v1/health |

---

## Scripts principales

| Script                 | Descripción                       |
| ---------------------- | --------------------------------- |
| `npm run dev:backend`  | API en modo watch                 |
| `npm run dev:frontend` | Vite dev server                   |
| `npm run dev:infra`    | Postgres + Redis                  |
| `npm run build`        | Build shared → backend → frontend |
| `npm run lint`         | ESLint en workspaces              |
| `npm run test`         | Vitest                            |
| `npm run typecheck`    | TypeScript strict                 |
| `npm run docker:up`    | Stack completo                    |

---

## Convención de commits

Semantic Commits vía Commitlint:

```
feat: add product catalog module
fix: correct refresh token rotation
docs: update architecture overview
chore: update dependencies
```

Tipos permitidos: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`.

---

## Seguridad (base)

- Helmet, CORS, Compression, Rate Limit
- JWT Access + Refresh Tokens (configuración lista)
- Bcrypt para contraseñas
- Sanitización de input + validación Zod
- Prisma (consultas parametrizadas → mitigación SQL Injection)
- Secretos solo en `.env` (nunca en git)

---

## Respuesta API estándar

```json
{
  "success": true,
  "message": "Service health status",
  "data": {},
  "errors": null,
  "timestamp": "2026-07-13T21:00:00.000Z"
}
```

---

## CI/CD

GitHub Actions (`.github/workflows/ci.yml`):

1. **Lint** — ESLint shared / backend / frontend
2. **Test** — Vitest
3. **Build** — TypeScript + Vite

---

## Próximas etapas

La arquitectura está lista. Siguiente fase (bajo instrucción explícita):

1. Dominio Auth (registro, login, refresh, logout)
2. Usuarios y roles
3. Catálogo de productos
4. Carrito y checkout
5. Órdenes y pagos
6. Admin dashboard

---

## Licencia

UNLICENSED — uso privado del proyecto NovaShop.
