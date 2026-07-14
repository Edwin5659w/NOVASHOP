# Arquitectura NovaShop

## Visión

NovaShop es una plataforma de comercio electrónico empresarial construida como monorepo con Clean Architecture, SOLID y patrones de diseño explícitos.

## Capas Backend

```
Presentation   → routes, controllers, middlewares, validators, dto
Application    → services, strategies, builders, factories
Domain         → entities, interfaces, errors
Infrastructure → repositories (Prisma), redis, cloudinary, mail, config
```

## Flujo de una petición

1. Route registra endpoint y documentación Swagger.
2. Middleware valida (Zod) y sanitiza.
3. Controller recibe HTTP y delega al Service.
4. Service orquesta reglas de negocio y repositorios.
5. Repository accede a PostgreSQL vía Prisma.
6. Mapper transforma entidad ↔ DTO.
7. Respuesta estandarizada: `success`, `message`, `data`, `errors`, `timestamp`.

## Paquetes del monorepo

| Paquete              | Responsabilidad                 |
| -------------------- | ------------------------------- |
| `@novashop/backend`  | API HTTP Express                |
| `@novashop/frontend` | Cliente web React               |
| `@novashop/shared`   | Contratos y schemas compartidos |
| `@novashop/mobile`   | Stub Expo (futuro)              |

## Dependencias de infraestructura

- PostgreSQL 16 — persistencia
- Redis 7 — cache / refresh tokens / rate data
- Cloudinary — medios
- SMTP (Nodemailer) — correo transaccional
