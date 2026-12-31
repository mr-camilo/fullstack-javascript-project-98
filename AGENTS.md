# AGENTS.md

## Resumen del proyecto

- Proyecto CLI pequeño en Node.js ESM ("Brain Games", Hexlet/Códica). Sin paso de build, sin TypeScript y sin tests automatizados (`npm test` es solo un placeholder).
- Requiere Node.js (el README indica 18.18.2) + npm. Instalar con lockfile: `make install` (ejecuta `npm ci`).

## Comandos (según Makefile/package.json)

- `make install` — instala dependencias (`npm ci`).
- `make lint` — ejecuta ESLint (`npx eslint .`) usando `eslint.config.js` (`@eslint/js` recomendado + globals de Node).
- `make publish` — publicación en seco (`npm publish --dry-run`).
- Ejecutar juegos: `make brain-games` / `make brain-even` / `make brain-calc` / `make brain-gcd` / `make brain-progression` / `make brain-prime` / `make brain-square` (cada uno ejecuta el `node bin/brain-*.js` correspondiente).

## Arquitectura / convenciones

- Paquete ESM (`"type": "module"`); mantener la extensión `.js` en los imports relativos.
- `bin/*.js`: puntos de entrada ejecutables (`#!/usr/bin/env node`) que conectan un juego con el motor compartido.
- `src/index.js` (`jugarPartida`): bucle compartido — saluda vía `src/cli.js`, muestra instrucciones, ejecuta 3 rondas, compara respuestas como string y termina en el primer error.
- `src/games/*.js`: un módulo por juego. Exporta `instruccion` (string) y `generarRonda()` que retorna `{ pregunta, respuestaCorrecta }`; `respuestaCorrecta` debe ser string (la comparación es igualdad estricta de strings contra la entrada del usuario).
- `bin/brain-games.js` es solo el entrypoint de saludo (sin bucle de juego).
- Los textos/prompts visibles al usuario están en español; preservar el español al modificar mensajes.
- Mostrar los cambios antes de ejecutarlos y pedir aprobación.

## Restricciones del repo

- `.github/workflows/hexlet-check.yml` lo gestiona automáticamente Hexlet — no borrarlo, editarlo ni renombrarlo (tampoco renombrar el repo). Ver `.github/workflows/README.md`.
- `.vscode/` y `node_modules/` están en `.gitignore`; los `*.cast` en la raíz son grabaciones de asciinema referenciadas por el README.
