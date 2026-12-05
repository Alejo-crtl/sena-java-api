# Historial de cambios

Registro de los commits del repositorio, agrupados por la integración (Pull Requests) que los llevó de `dev` a `main`. Cada commit enlaza a su detalle en GitHub e indica el requerimiento funcional (RF) o no funcional (RNF) del proyecto que atiende.

## Cobertura de requerimientos del proyecto

| Requerimiento | Descripción | Commits |
|---|---|---|
| **RF1** | Health check `GET /health` y base del proyecto Spring Boot (MVC) | _Pendiente de implementación_ |
| **RF2** | Gestión de aprendices (`/api/aprendices`: listar, consultar, crear, actualizar y eliminar) | _Pendiente de implementación_ |
| **RF3** | Gestión de programas (`/api/programas`: listar, consultar, crear, actualizar y eliminar) | _Pendiente de implementación_ |
| **RF4** | Búsqueda personalizada de aprendices con `@Query` (`GET /api/aprendices/buscar?texto=...`) | _Pendiente de implementación_ |
| **RF5** | Integración con cliente web (`front-end/`) sin errores de CORS | _Pendiente de implementación_ |
| **RNF1** | Persistencia en PostgreSQL 16 mediante `docker-compose.yml` con volumen persistente | _Pendiente de implementación_ |
| **RNF2** | Configuración por variables de entorno en `.env` y plantilla `.env.example` | _Pendiente de implementación_ |
| **RNF3** | `.gitignore` para `.env`, `target/`, `node_modules/` y temporales del IDE | _Pendiente de implementación_ |
| **RNF4** | Manejo de errores, códigos HTTP estándar (`200`, `201`, `204`, `400`, `404`, `500`) y respuestas claras | _Pendiente de implementación_ |
| **RNF5** | Documentación del repositorio (`README.md`, `CONTRIBUTING.md`, `docs/COMMITS.md`, `CHANGELOG.md`) y evidencias en `docs/evidencias/` | [`a88b765`](https://github.com/Alejo-crtl/sena-java-api/commit/a88b765), [`f6f5c3f`](https://github.com/Alejo-crtl/sena-java-api/commit/f6f5c3f) |

## [0.1.0] — Base del repositorio y documentación inicial

Adaptación del repositorio para la migración de `practica_peticiones` (`json-server`) hacia una arquitectura por capas con **Cliente Web (`front-end/`) + Spring Boot MVC (Java) + PostgreSQL en Docker**.

### Commit inicial

- [`d117936`](https://github.com/Alejo-crtl/sena-java-api/commit/d117936) Initial commit — **—**

### Documentación del repositorio (`dev` → `qa` → `main`)

- [`a88b765`](https://github.com/Alejo-crtl/sena-java-api/commit/a88b765) docs: definir arquitectura, alcance y ejecucion de la api en spring boot — **RNF5**
- [`f6f5c3f`](https://github.com/Alejo-crtl/sena-java-api/commit/f6f5c3f) docs: adaptar guia de colaboracion y convenciones de commits — **RNF5**
- docs: adaptar historial de cambios y cobertura de requerimientos (`CHANGELOG.md`) — **RNF5**
