# Gerardo Cruz — Página CV

Página personal tipo CV de Gerardo Cruz Hernandez: soporte de TI y desarrollador de aplicaciones.

**En vivo:** https://gerardo-cruz.amplify.app

## Qué trae

- Menú fijo interactivo con sección activa y menú hamburguesa en móvil
- Nombre con roles en efecto máquina de escribir
- Contadores animados
- Experiencia en pestañas (Grupo Lapi, Totalplay, Unisys / Axa-Tech)
- Tarjetas de proyectos con inclinación 3D al pasar el mouse, con ligas en vivo
- Habilidades con filtro por categoría y barras animadas
- Modo oscuro y aparición de secciones al bajar
- Botón para imprimir o guardar el CV en PDF

## Tecnología

- React 19 + Vite 7
- Desplegada en AWS Amplify (Gen 3)

## Desarrollo local

```bash
pnpm install
pnpm dev
```

## Build y despliegue

```bash
pnpm build
aws amplifygen3 deploy --prebuilt dist --profile gerardo --region us-east-2
```

> Nota: `src/foto.jpg` es la foto de perfil. No se sube por el conector de GitHub (solo acepta texto UTF-8); si clonas el repo, coloca tu foto en esa ruta antes de compilar. La página no incluye teléfono ni dirección personal, solo el correo `gerardo.cruzhz@linux.com` y el GitHub `gcruzhz`.
