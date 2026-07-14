# API NovaShop

Base URL (local): `http://localhost:4000/api/v1`

Documentación interactiva: `http://localhost:4000/api/docs`

## Formato de respuesta

```json
{
  "success": true,
  "message": "string",
  "data": {},
  "errors": null,
  "timestamp": "ISO-8601"
}
```

## Paginación (listas)

Query params: `page`, `limit`, `sort`, `order`, `search`, `filters`.

## Endpoints iniciales

| Método | Ruta      | Descripción                     |
| ------ | --------- | ------------------------------- |
| GET    | `/health` | Health check API + dependencias |
