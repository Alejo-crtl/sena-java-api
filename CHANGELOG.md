# Historial de cambios

Registro de los commits del repositorio, agrupados por la integración (Pull Requests) que los llevó de `dev` a `main`. Cada commit enlaza a su detalle en GitHub e indica el requerimiento funcional (RF) o no funcional (RNF) del proyecto que atiende.

## Cobertura de requerimientos del proyecto

| Requerimiento | Descripción | Commits |
|---|---|---|
| **RF1** | Health check `GET /health` y base del proyecto Spring Boot (MVC) | [`744c8f2`](https://github.com/Alejo-crtl/sena-java-api/commit/744c8f2) |
| **RF2** | Gestión de aprendices (`/api/aprendices`: listar, consultar, crear, actualizar y eliminar) | [`1209118`](https://github.com/Alejo-crtl/sena-java-api/commit/1209118), [`ff85330`](https://github.com/Alejo-crtl/sena-java-api/commit/ff85330) |
| **RF3** | Gestión de programas (`/api/programas`: listar, consultar, crear, actualizar y eliminar) | [`1209118`](https://github.com/Alejo-crtl/sena-java-api/commit/1209118), [`ff85330`](https://github.com/Alejo-crtl/sena-java-api/commit/ff85330) |
| **RF4** | Búsqueda personalizada de aprendices con `@Query` (`GET /api/aprendices/buscar?texto=...`) | [`1209118`](https://github.com/Alejo-crtl/sena-java-api/commit/1209118), [`ff85330`](https://github.com/Alejo-crtl/sena-java-api/commit/ff85330) |
| **RF5** | Integración con cliente web (`front-end/`) sin errores de CORS | [`ff85330`](https://github.com/Alejo-crtl/sena-java-api/commit/ff85330), [`4459637`](https://github.com/Alejo-crtl/sena-java-api/commit/4459637) |
| **RNF1** | Persistencia en PostgreSQL 16 mediante `docker-compose.yml` con volumen persistente | [`234a1bf`](https://github.com/Alejo-crtl/sena-java-api/commit/234a1bf) |
| **RNF2** | Configuración por variables de entorno en `.env` y plantilla `.env.example` | [`234a1bf`](https://github.com/Alejo-crtl/sena-java-api/commit/234a1bf), [`744c8f2`](https://github.com/Alejo-crtl/sena-java-api/commit/744c8f2) |
| **RNF3** | `.gitignore` para `.env`, `target/`, `node_modules/` y temporales del IDE | [`234a1bf`](https://github.com/Alejo-crtl/sena-java-api/commit/234a1bf) |
| **RNF4** | Manejo de errores, códigos HTTP estándar (`200`, `201`, `204`, `400`, `404`, `500`) y respuestas claras | [`744c8f2`](https://github.com/Alejo-crtl/sena-java-api/commit/744c8f2), [`ff85330`](https://github.com/Alejo-crtl/sena-java-api/commit/ff85330) |
| **RNF5** | Documentación del repositorio (`README.md`, `CONTRIBUTING.md`, `docs/COMMITS.md`, `CHANGELOG.md`) y evidencias en `docs/evidencias/` | [`a88b765`](https://github.com/Alejo-crtl/sena-java-api/commit/a88b765), [`f6f5c3f`](https://github.com/Alejo-crtl/sena-java-api/commit/f6f5c3f), [`8d29c53`](https://github.com/Alejo-crtl/sena-java-api/commit/8d29c53), [`b867a5d`](https://github.com/Alejo-crtl/sena-java-api/commit/b867a5d), [`229ea85`](https://github.com/Alejo-crtl/sena-java-api/commit/229ea85), [`1decaa1`](https://github.com/Alejo-crtl/sena-java-api/commit/1decaa1) |

## [1.0.0] — Aplicación por Capas (Cliente Web + Spring Boot MVC + PostgreSQL)

Migración de `practica_peticiones` (`json-server`) hacia una arquitectura por capas con **Cliente Web (`front-end/`) + Spring Boot MVC (Java) + PostgreSQL 16 en Docker**.

### Fase 1 — Base del repositorio y documentación inicial ([#1](https://github.com/Alejo-crtl/sena-java-api/pull/1), [#2](https://github.com/Alejo-crtl/sena-java-api/pull/2), [#3](https://github.com/Alejo-crtl/sena-java-api/pull/3))

- [`d117936`](https://github.com/Alejo-crtl/sena-java-api/commit/d117936) Initial commit — **—**
- [`a88b765`](https://github.com/Alejo-crtl/sena-java-api/commit/a88b765) docs: definir arquitectura, alcance y ejecucion de la api en spring boot — **RNF5**
- [`f6f5c3f`](https://github.com/Alejo-crtl/sena-java-api/commit/f6f5c3f) docs: adaptar guia de colaboracion y convenciones de commits — **RNF5**
- [`8d29c53`](https://github.com/Alejo-crtl/sena-java-api/commit/8d29c53) docs: adaptar historial de cambios y cobertura de requerimientos — **RNF5**

### Fase 2 — Base Spring Boot, PostgreSQL en Docker y `/health` ([#4](https://github.com/Alejo-crtl/sena-java-api/pull/4), [#5](https://github.com/Alejo-crtl/sena-java-api/pull/5), [#6](https://github.com/Alejo-crtl/sena-java-api/pull/6))

- [`234a1bf`](https://github.com/Alejo-crtl/sena-java-api/commit/234a1bf) build(docker): configurar postgresql con docker compose, env y gitignore — **RNF1, RNF2, RNF3**
- [`744c8f2`](https://github.com/Alejo-crtl/sena-java-api/commit/744c8f2) feat(health): inicializar proyecto spring boot mvc y endpoint health — **RF1, RNF2, RNF4**
- [`b867a5d`](https://github.com/Alejo-crtl/sena-java-api/commit/b867a5d) docs: agregar evidencia de postgresql en docker y endpoint health — **RNF5**

### Fase 3 — CRUD de Programas, Aprendices y búsqueda `@Query` ([#7](https://github.com/Alejo-crtl/sena-java-api/pull/7), [#8](https://github.com/Alejo-crtl/sena-java-api/pull/8))

- [`1209118`](https://github.com/Alejo-crtl/sena-java-api/commit/1209118) feat(model): crear entidades jpa y repositorios de programas y aprendices — **RF2, RF3, RF4**
- [`ff85330`](https://github.com/Alejo-crtl/sena-java-api/commit/ff85330) feat(controller): implementar servicios y endpoints crud con cors — **RF2, RF3, RF4, RF5, RNF4**
- [`229ea85`](https://github.com/Alejo-crtl/sena-java-api/commit/229ea85) docs: agregar evidencia de crud y busqueda personalizada con query — **RNF5**

### Fase 4 — Integración del Cliente Web (`front-end/`), evidencias y cierre ([#9](https://github.com/Alejo-crtl/sena-java-api/pull/9), [#10](https://github.com/Alejo-crtl/sena-java-api/pull/10), [#11](https://github.com/Alejo-crtl/sena-java-api/pull/11))

- [`4459637`](https://github.com/Alejo-crtl/sena-java-api/commit/4459637) feat(front-end): conectar cliente web a endpoints de spring boot y busqueda query — **RF5, RNF4**
- [`1decaa1`](https://github.com/Alejo-crtl/sena-java-api/commit/1decaa1) docs: agregar evidencias de front-end, persistencia postgresql y cierre de changelog — **RNF5**

### Validación de rendimiento — Pruebas de estrés concurrentes

- `docs: agregar evidencia de pruebas de estres y enlaces de cierre` (`docs/evidencias/05-pruebas-estres.png`) — **RNF4, RNF5**
