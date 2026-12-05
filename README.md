# SENA Java API — Gestión de Programas y Aprendices

API REST desarrollada en **Java** con **Spring Boot** bajo una **arquitectura por capas** basada en el patrón **MVC** (adaptado a APIs REST), conectada a **PostgreSQL** en Docker e integrada con un **cliente web** (`front-end/`) en HTML, CSS y JavaScript.

El proyecto migra el ejercicio práctico original basado en `json-server` (`db.json`) hacia un backend real en Spring Boot con persistencia relacional, manteniendo la estructura de datos de `programas` y `aprendices`.

---

## Arquitectura por capas

El sistema se organiza en tres capas independientes:

1. **Capa de Presentación (`front-end/`)**:
   - Interfaz web en HTML, CSS y JavaScript (`index.html`, `styles.css`, `app.js`).
   - Se comunica con la API REST mediante `fetch` sin acceder directamente a la base de datos.
2. **Capa de Lógica y API REST (Backend — Spring Boot MVC)**:
   - `controller/`: controladores `@RestController` que exponen los endpoints HTTP, habilitan CORS para el cliente web y devuelven respuestas JSON con códigos de estado estándar (`ResponseEntity`).
   - `service/`: clases `@Service` que encapsulan la lógica de negocio y desacoplan los controladores de los repositorios.
   - `repository/`: interfaces `@Repository` que extienden `JpaRepository` e incluyen consultas personalizadas con `@Query`.
   - `model/`: entidades JPA (`@Entity`, `@Table`) con validaciones mediante `jakarta.validation.constraints`.
3. **Capa de Datos (PostgreSQL en Docker)**:
   - Contenedor **PostgreSQL 16** gestionado con `docker-compose.yml` y volumen persistente para las tablas `programas` y `aprendices`.

### Estructura esperada del proyecto

```text
sena-java-api/
├── docker-compose.yml
├── .env.example
├── .gitignore
├── pom.xml
├── mvnw / mvnw.cmd
├── src/
│   └── main/
│       ├── java/com/sena/api/
│       │   ├── SenaJavaApiApplication.java
│       │   ├── controller/
│       │   ├── service/
│       │   ├── repository/
│       │   └── model/
│       └── resources/
│           └── application.properties
├── front-end/
│   ├── index.html
│   ├── styles.css
│   └── app.js
└── docs/
    ├── COMMITS.md
    └── evidencias/
```

---

## Modelo de datos

Basado en el archivo de referencia `db.json` de la práctica de peticiones HTTP:

### `programas` (`Programa`)

| Campo | Tipo | Descripción |
|---|---|---|
| `id` | `Long` | Identificador autogenerado (`IDENTITY`). |
| `nombre` | `String` | Nombre del programa de formación (obligatorio). |
| `codigo` | `String` | Código del programa, ej. `ADSO`, `DSI` (obligatorio). |
| `nivel` | `String` | Nivel de formación (`Técnico` / `Tecnólogo`). |
| `duracion` | `Integer` | Duración en meses (mayor a cero). |
| `estado` | `Boolean` | Estado del programa (`true` activo / `false` inactivo). |

### `aprendices` (`Aprendiz`)

| Campo | Tipo | Descripción |
|---|---|---|
| `id` | `Long` | Identificador autogenerado (`IDENTITY`). |
| `documento` | `String` | Número de documento de identidad (obligatorio). |
| `nombres` | `String` | Nombres del aprendiz (obligatorio). |
| `apellidos` | `String` | Apellidos del aprendiz (obligatorio). |
| `correo` | `String` | Correo electrónico (obligatorio). |
| `telefono` | `String` | Teléfono de contacto. |
| `fechaNacimiento` | `String` / `LocalDate` | Fecha de nacimiento (`YYYY-MM-DD`). |
| `ciudad` | `String` | Ciudad de residencia. |
| `estado` | `String` | Estado del aprendiz (`Activo` / `Inactivo`). |

---

## Requerimientos del proyecto

### Requerimientos Funcionales (RF)

- **RF1 — Verificación de estado (Health Check):** `GET /health` confirma que el servidor está activo.
- **RF2 — Gestión de Aprendices (CRUD completo):**
  - `GET /api/aprendices` — Listar todos los aprendices.
  - `GET /api/aprendices/{id}` — Consultar un aprendiz por ID.
  - `POST /api/aprendices` — Crear un nuevo aprendiz.
  - `PUT /api/aprendices/{id}` — Actualizar un aprendiz existente.
  - `DELETE /api/aprendices/{id}` — Eliminar un aprendiz.
- **RF3 — Gestión de Programas (CRUD completo):**
  - `GET /api/programas` — Listar todos los programas.
  - `GET /api/programas/{id}` — Consultar un programa por ID.
  - `POST /api/programas` — Crear un nuevo programa.
  - `PUT /api/programas/{id}` — Actualizar un programa existente.
  - `DELETE /api/programas/{id}` — Eliminar un programa.
- **RF4 — Búsqueda personalizada con `@Query`:**
  - `GET /api/aprendices/buscar?texto=...` — Buscar aprendices por nombre, apellido o documento mediante una consulta personalizada en el repositorio.
- **RF5 — Integración con Cliente Web:**
  - `front-end/` consume los endpoints de Spring Boot (`http://localhost:8080/api/aprendices`) para listar, crear, buscar, editar y eliminar aprendices sin errores de CORS.

### Requerimientos No Funcionales (RNF)

- **RNF1 — Base de datos en contenedor:** PostgreSQL 16 levantado con `docker-compose.yml` y volumen persistente.
- **RNF2 — Seguridad y variables de entorno:** Credenciales gestionadas en `.env` (excluido de Git) a partir de la plantilla `.env.example`.
- **RNF3 — Control de versiones:** `.gitignore` configurado para excluir `.env`, `node_modules/`, `target/` y temporales del IDE.
- **RNF4 — Manejo de errores y respuestas HTTP:** Códigos estándar (`200 OK`, `201 Created`, `204 No Content`, `400 Bad Request`, `404 Not Found`, `500 Internal Server Error`) y mensajes claros en el cliente web.
- **RNF5 — Documentación y evidencias:** Guías actualizadas (`README.md`, `CONTRIBUTING.md`, `docs/COMMITS.md`, `CHANGELOG.md`) y capturas de funcionamiento en `docs/evidencias/`.

---

## Requisitos previos

- **Java JDK 17 o superior** (`java -version`).
- **Maven** o el wrapper incluido (`.\mvnw.cmd` en Windows / `./mvnw` en Linux).
- **Docker** y **Docker Compose** (`docker --version`, `docker compose version`).
- **Navegador web** y cliente HTTP opcional (`curl`, Postman o Insomnia).

### Dependencias de Spring Boot (alcance del proyecto)

- `Spring Web` (`spring-boot-starter-web`)
- `Spring Data JPA` (`spring-boot-starter-data-jpa`)
- `Validation` (`spring-boot-starter-validation`)
- `PostgreSQL Driver` (`org.postgresql:postgresql`)

---

## Configuración y ejecución

### 1. Configurar variables de entorno

Copia `.env.example` a `.env` en la raíz del proyecto (nunca confirmes `.env` en Git):

**Windows (PowerShell):**
```powershell
Copy-Item .env.example .env
```

**Linux / macOS / Git Bash:**
```bash
cp .env.example .env
```

Variables esperadas en `.env`:

```env
DB_HOST=localhost
DB_PORT=5433
DB_NAME=sena_api_db
DB_USER=api_user
DB_PASSWORD=tu_password_segura

POSTGRES_DB=sena_api_db
POSTGRES_USER=api_user
POSTGRES_PASSWORD=tu_password_segura
```

Spring Boot carga estas variables en `src/main/resources/application.properties` mediante:

```properties
spring.config.import=optional:file:.env[.properties]
spring.datasource.url=jdbc:postgresql://${DB_HOST:localhost}:${DB_PORT:5433}/${DB_NAME:sena_api_db}
spring.datasource.username=${DB_USER:api_user}
spring.datasource.password=${DB_PASSWORD:tu_password_segura}
```

### 2. Levantar PostgreSQL en Docker

```powershell
docker compose up -d
docker compose ps
```

### 3. Ejecutar el backend (Spring Boot)

**Windows (PowerShell):**
```powershell
.\mvnw.cmd spring-boot:run
```

**Linux / macOS:**
```bash
./mvnw spring-boot:run
```

La API quedará disponible en `http://localhost:8080`.

### 4. Abrir el cliente web (`front-end/`)

Abre `front-end/index.html` directamente en el navegador o sírvelo con un servidor local (por ejemplo Live Server o `npx serve front-end`).

---

## Pruebas rápidas de los endpoints

### Health Check (`GET /health`)
```powershell
curl.exe http://localhost:8080/health
```

### Crear un aprendiz (`POST /api/aprendices`)
```powershell
curl.exe -X POST http://localhost:8080/api/aprendices `
  -H "Content-Type: application/json" `
  -d '{"documento":"1001234567","nombres":"Juan David","apellidos":"Pérez López","correo":"juan.perez@example.com","telefono":"3001234567","fechaNacimiento":"2003-05-15","ciudad":"Neiva","estado":"Activo"}'
```

### Listar aprendices (`GET /api/aprendices`)
```powershell
curl.exe http://localhost:8080/api/aprendices
```

### Buscar aprendices (`GET /api/aprendices/buscar?texto=...`)
```powershell
curl.exe "http://localhost:8080/api/aprendices/buscar?texto=Juan"
```

### Actualizar un aprendiz (`PUT /api/aprendices/{id}`)
```powershell
curl.exe -X PUT http://localhost:8080/api/aprendices/1 `
  -H "Content-Type: application/json" `
  -d '{"documento":"1001234567","nombres":"Juan David","apellidos":"Pérez López","correo":"juan.nuevo@example.com","telefono":"3001234567","fechaNacimiento":"2003-05-15","ciudad":"Bogotá","estado":"Activo"}'
```

### Eliminar un aprendiz (`DELETE /api/aprendices/{id}`)
```powershell
curl.exe -X DELETE http://localhost:8080/api/aprendices/1
```

### Crear y listar programas (`/api/programas`)
```powershell
curl.exe -X POST http://localhost:8080/api/programas `
  -H "Content-Type: application/json" `
  -d '{"nombre":"Análisis y Desarrollo de Software","codigo":"ADSO","nivel":"Tecnólogo","duracion":24,"estado":true}'

curl.exe http://localhost:8080/api/programas
```

---

## Evidencias y documentación complementaria

- Evidencias de funcionamiento en [docs/evidencias/](docs/evidencias/):
  - [01-docker-y-health.png](docs/evidencias/01-docker-y-health.png) — Contenedor PostgreSQL 16 activo y respuesta `200 OK` de `GET /health`.
  - [02-crud-programas-aprendices-query.png](docs/evidencias/02-crud-programas-aprendices-query.png) — Creación de programas y aprendices, listado y búsqueda personalizada `@Query` (`GET /api/aprendices/buscar?texto=...`).
  - [03-frontend-crud-busqueda.png](docs/evidencias/03-frontend-crud-busqueda.png) — Cliente web `front-end/` conectado a `http://localhost:8080/api/aprendices` sin errores de CORS, creación y búsqueda en vivo.
  - [04-postgresql-persistencia.png](docs/evidencias/04-postgresql-persistencia.png) — Consulta directa en PostgreSQL confirmando la persistencia de `aprendices` y `programas`.
  - [05-pruebas-estres.png](docs/evidencias/05-pruebas-estres.png) — Pruebas de estrés concurrentes (20 hilos, 700 escenarios / 800 peticiones HTTP, 0 errores) sobre `/health`, `/api/aprendices`, `/api/aprendices/buscar` y ciclos `POST+DELETE`.
- Flujo de ramas (`dev` → `qa` → `main`) y guía de colaboración: [CONTRIBUTING.md](CONTRIBUTING.md)
- Convenciones de commits y publicación: [docs/COMMITS.md](docs/COMMITS.md)
- Historial de cambios y cobertura de requerimientos: [CHANGELOG.md](CHANGELOG.md)
