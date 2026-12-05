# Guía de colaboración

Para consultar la arquitectura por capas, el modelo de datos, los endpoints y los pasos de preparación del entorno, revisa el [README](README.md).

## Ramas

| Rama | Propósito |
|---|---|
| `dev` | Integración del trabajo de desarrollo. |
| `qa` | Verificación de los cambios integrados antes de promoverlos a la rama estable. |
| `main` | Estado estable aprobado de la API. |

1. Crea la rama de trabajo a partir de `dev` y abre un Pull Request hacia `dev`.
2. Promueve los cambios de `dev` a `qa` mediante un Pull Request. Comprueba en `qa` el levantamiento de PostgreSQL en Docker, la conexión con `.env`, `GET /health`, los flujos CRUD (`/api/programas`, `/api/aprendices`), la búsqueda con `@Query` (`/api/aprendices/buscar?texto=...`) y la integración con `front-end/` sin errores de CORS.
3. Promueve de `qa` a `main` mediante un Pull Request una vez aprobada la verificación. Si encuentras un problema, corrígelo en `dev` y repite la promoción.

El propietario puede autorizar publicaciones directas en `dev`. Consulta las [reglas de autoría y publicación](docs/COMMITS.md).

## Trabajo en copias aisladas

Trabaja siempre en copias aisladas para no alterar la copia principal ni los datos de desarrollo:

1. **Código:** crea cada rama de trabajo desde `dev` en una copia aislada con `git worktree`, y elimínala al integrar el cambio:

   ```bash
   git worktree add ../sena-java-api-<rama> -b <rama> origin/dev
   git worktree remove ../sena-java-api-<rama>
   ```

2. **Datos y evidencias:** usa solo datos ficticios en ejemplos, validaciones manuales y capturas de [docs/evidencias/](docs/evidencias/). Al tomar capturas de pruebas, ejecuta cada verificación en una **pestaña o ventana aislada**, muestra visiblemente **el comando ejecutado y su resultado**, y captura **únicamente esa pestaña o ventana** (nunca todo el escritorio).

## Issues

- Usa un título específico e indica el módulo o capa afectada (`programas`, `aprendices`, `health`, `controller`, `service`, `repository`, `model`, `front-end`, `config`, `docker` o `docs`).
- Para un error, describe los pasos para reproducirlo, el código HTTP (`200`, `201`, `204`, `400`, `404`, `500`) o mensaje mostrado y el resultado esperado.
- Para una mejora, explica la necesidad, el alcance y el resultado esperado.
- Usa datos ficticios en ejemplos, variables de plantilla y capturas; nunca expongas credenciales reales ni archivos `.env`.

## Verificación local en entorno controlado

Antes de abrir un Pull Request o promover cambios a `qa`:

1. Verifica tener instalado **Java JDK 17+** y usar el archivo `.env` local derivado de `.env.example` (nunca confirmes `.env` en Git).
2. Comprueba que PostgreSQL esté activo en Docker (`docker compose ps` o `docker ps`) y que el volumen mantenga la persistencia de los datos.
3. Ejecuta el backend (`.\mvnw.cmd spring-boot:run` en Windows o `./mvnw spring-boot:run` en Linux) y valida que las tablas `programas` y `aprendices` se creen correctamente en PostgreSQL.
4. Verifica que la API responda en `GET /health`, prueba los endpoints CRUD (`/api/programas`, `/api/aprendices`), la búsqueda `GET /api/aprendices/buscar?texto=...` y el cliente web `front-end/` sin errores de CORS, guardando las evidencias actualizadas en `docs/evidencias/`.
5. Confirma que `git status` no incluya `.env`, `target/`, `node_modules/` ni temporales del IDE.

## Pull Requests

- Usa en la descripción dos secciones: **Objetivo**, con una frase sobre qué se integra y en qué rama, y **Cambios incorporados**, con un punto breve por cambio. No incluyas verificaciones ni pendientes. Referencia el Issue si existe.
- Comprueba que los archivos incluidos correspondan al alcance y que la rama de destino sea la correcta.
- Atiende las observaciones de revisión antes de integrar el cambio.
