# NovaShop Mobile

Estructura preparada para **React Native + Expo**.

En esta etapa del proyecto **no se implementa** la aplicación móvil.
Los directorios existen para garantizar alineación de arquitectura con web y un camino claro de adopción.

## Estructura prevista

```
mobile/
├── assets/
├── src/
│   ├── screens/
│   ├── components/
│   ├── navigation/
│   ├── services/
│   ├── hooks/
│   ├── store/
│   ├── types/
│   └── utils/
├── package.json
└── tsconfig.json
```

## Próximo paso (futuro)

```bash
npx create-expo-app@latest . --template blank-typescript
```

Reutilizará tipos y contratos desde `@novashop/shared`.
