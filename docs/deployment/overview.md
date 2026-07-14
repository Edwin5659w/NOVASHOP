# Despliegue

## Desarrollo local (infra)

```bash
docker compose -f docker/docker-compose.dev.yml up -d
```

Levanta PostgreSQL y Redis.

## Stack completo

```bash
# Requiere backend/.env
docker compose -f docker/docker-compose.yml up -d --build
```

## Variables críticas

Ver `backend/.env.example` y `frontend/.env.example`.
