# Informe de Auditoría y Validación de Candidato a Release — Plane for Tivit Digital Business

**Rama base:** `preview` (`9bf16d2b7`) | **Remoto corporativo:** `tivit` (`https://git.tivit.lat/pedro.lopez/db-plane-portal.git`) | **Fecha:** 2026-12-30

> Ningún secreto, contraseña, token Bearer, token de recuperación ni contenido real de correos fue incluido en este informe.

## 1. Taxonomía de estados de verificación

- **`REAL-WIN`**: Ejecución real y evidencia observada sobre Windows 11 nativo.
- **`ESTÁTICA-DOCKER`**: Inspección y validación sintáctica sin ejecutar Docker, WSL ni VMs.
- **`SIMULADA`**: Prueba unitaria, mock o fixture aislada.
- **`PENDIENTE-LINUX/INFRA`**: Requiere ejecución por el responsable de infraestructura en Linux Docker o autorización externa.

## 2. Matriz de reconciliación de infraestructura (Fase 1)

| Recurso | Decisión | Divergencia / Hallazgo | Cambio aplicado | Verificación |
|---|---|---|---|---|
| `docker-compose.yml` | Extensión | Usaba `pgsty/silo`; sin `healthcheck` ni `service_healthy`/`service_completed_successfully` | Actualizado a `rustfs/rustfs:1.0.7` (`10001:10001`, consola deshabilitada, sin puertos host), healthchecks en DB/Redis/MQ/RustFS y `depends_on` condicionales | `ESTÁTICA-DOCKER` (`yaml.safe_load` OK; `docker compose config` pendiente) |
| `docker-compose-local.yml` | Reutilización | Propósito dev local preservado | Sin cambios | `ESTÁTICA-DOCKER` (`yaml.safe_load` OK) |
| `docker-compose-test.yml` | Reutilización | Propósito test aislado preservado | Sin cambios | `ESTÁTICA-DOCKER` (`yaml.safe_load` OK) |
| `apps/proxy/Caddyfile.ce` | Extensión | Upstream hardcodeado a `plane-minio:9000`; sin `no-store` explícito en API/Auth/S3 | Upstream parametrizado `{$STORAGE_UPSTREAM:rustfs:9000}`, `header_down Cache-Control "no-store"` en `/api/*` y `/auth/*`, `private, no-store` en `/{$BUCKET_NAME}/*`, `?X-Frame-Options` / `?X-Content-Type-Options` | `ESTÁTICA-DOCKER` (`caddy validate` OK) |
| `apps/proxy/Caddyfile.local` | Corrección (solo Windows) | Host no coincidente devolvía `200 OK` vacío (`0 B`); headers duplicados en API; missing asset caía a `index.html` | Matcher explícito con `bind 127.0.0.1`, fallback `421 Misdirected Request`, `@exists` con `404` para assets hashed ausentes, `header_down Cache-Control "no-store"` y `?` para evitar duplicados | `REAL-WIN` (`caddy validate` + `curl`) |
| `apps/api/bin/docker-entrypoint-api.sh` | Corrección | Shebang duplicado `#!/bin/bash` en línea 8; `GUNICORN_WORKERS` sin fallback | Shebang duplicado eliminado; default `${GUNICORN_WORKERS:-2}` (finales `LF` confirmados en todos los `*.sh`) | `ESTÁTICA-DOCKER` |
| `apps/api/plane/settings/common.py` | Corrección | `CELERY_BROKER_URL` no codificaba usuario/contraseña/vhost con `quote()` | Aplicado `urllib.parse.quote(..., safe="")` preservando `/` para vhost raíz | `REAL-WIN` (AMQP auth OK) |
| `apps/api/plane/celery.py` | Corrección | Clave duplicada `check-every-day-to-delete-exporter-history` | Eliminada entrada duplicada (preservada la programación `03:45 UTC` efectiva) | `REAL-WIN` (`beat_schedule=12`, `DatabaseScheduler=13`) |
| `apps/api/plane/db/management/commands/create_bucket.py` | Corrección | No respetaba `AWS_S3_ADDRESSING_STYLE`, `region_name or None` ni códigos S3 no numéricos | Alineado con `S3Storage` (`addressing_style`, `MINIO_ENDPOINT_URL` fallback, códigos string) | `SIMULADA` / `ESTÁTICA-DOCKER` (`ruff` OK) |
| `apps/api/.env` (no rastreado) | Corrección local | `RABBITMQ_HOST` y `RABBITMQ_VHOST` estaban intercambiados | Corregidos a `127.0.0.1` y `db-plane-portal` conservando contraseña real; `CELERY_TASK_ALWAYS_EAGER=0` | `REAL-WIN` |
| `apps/api/.env.example` | Extensión | Faltaba `STORAGE_UPSTREAM` y nota de `CELERY_TASK_ALWAYS_EAGER` | Documentadas sin secretos | `ESTÁTICA-DOCKER` |
| `packages/i18n/locales` | Preservar Linux | Symlink `120000` en Git; junction NTFS en Windows local | **No commitear** el cambio local de Windows; preservar symlink `120000` para Linux Docker | `ESTÁTICA-DOCKER` |
| `scripts/*.ps1` | Aislado Windows | Directorio `scripts/` excluido por `.gitignore` | Documentados en runbook Windows | `REAL-WIN` |

## 3. Evidencia consolidada de validación

### `REAL-WIN` (Windows 11 nativo)
- **RustFS 1.0.7 (`https://assets.chonker.lat/uploads`, `path-style`):**
  - Presigned POST: **`HTTP 204`** (`url_host=assets.chonker.lat`)
  - HEAD metadata: **`True`**, `33` bytes, `text/plain`
  - Presigned GET: **`HTTP 200`**, `byte_exact=True`
  - GET sin firma: **`HTTP 403`** | PUT sin firma: **`HTTP 403`**
  - CORS preflight `https://digital.chonker.lat`: **`200`**, `ACAO=https://digital.chonker.lat`
  - CORS preflight `https://evil.example`: **`200`**, `ACAO=None`
  - DELETE + HEAD posterior: **`True`** / **`None`** (objeto sintético limpiado)
- **RabbitMQ 3.13.6 + Celery worker real (`win-worker@local`, `--pool=solo --concurrency=1`):**
  - Autenticación AMQP real (`kombu`): **`connected=True`** (`CELERY_TASK_ALWAYS_EAGER=False`)
  - `app.control.inspect().ping()`: **`{'win-worker@local': {'ok': 'pong'}}`**
  - Tareas registradas en worker: **`50`** (incluyendo `forgot_password`, las 4 tareas de `intake_email_tasks` y `unsnooze_expired_intake_issues`)
  - Latencia de encolado real `send_task`: `[132.01, 1.02, 0.73] ms` (mediana **`1.02 ms`**)
  - Ejecución fuera del proceso HTTP confirmada en log del worker (`delete_api_logs`: **`3` ejecutadas y completadas**)
  - `DatabaseScheduler`: cargado OK (`13` entradas en BD, `12` claves únicas en `beat_schedule`)
- **Idempotencia concurrente de webhook Brevo (sobre stack asíncrono real):**
  - `3` peticiones HTTP simultáneas vía `https://digital.chonker.lat/api/public/intake-email/webhook/` con `Authorization: Bearer` → **`3x HTTP 200`**, **`1` fila `IntakeIssue` creada en PostgreSQL**, limpieza sintética completada.
- **Anti-enumeración `ForgotPasswordEndpoint` (con `CELERY_TASK_ALWAYS_EAGER=False`):**
  - `3` corridas para correo inexistente: `[6130.0 (cold), 15.7, 6.8] ms`, mediana **`15.7 ms`**, `HTTP 200`, `body_keys=['message']`.
- **Caddy local (`apps/proxy/Caddyfile.local`):**
  - `Host: evil.example` → **`HTTP 421`** (sin `200` vacío)
  - `/assets/does-not-exist-12345.js` → **`HTTP 404`**
  - `/god-mode/assets/does-not-exist-12345.js` → **`HTTP 404`**
  - `/api/instances/` → **`HTTP 200`**, `Cache-Control: no-store`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY` (sin headers duplicados)
- **Seguridad vía túnel público (`https://digital.chonker.lat`):**
  - `GET /api/instances/configurations/` sin sesión → **`HTTP 401`**
  - `POST /api/public/intake-email/webhook/` sin Bearer → **`HTTP 403`**
  - `GET https://assets.chonker.lat/uploads/nonexistent` sin firma → **`HTTP 403`**
- **UI compilada en navegador real (verificado previamente tras Caddy + build `space`/`web`):**
  - `/`, `/god-mode/` y `/spaces/intake/...` renderizan UI completa sin pantalla blanca ni errores 5xx/CORS/MIME.
  - Desplegable **Prioridad sugerida** y controles de Intake actualizados a `@plane/blocks/property-select` (`PrioritySelect`), `@plane/blocks/select`, `@makeplane/propel/components/checkbox` y `switch` (`selectCount = 0`).
  - Aviso no bloqueante observado en `/`: `Minified React error #418` (la UI hidrata y renderiza normalmente; originado en la plantilla/hidratación base de `apps/web`).

### `SIMULADA` (Pruebas automatizadas / lint)
- `ruff check` sobre todos los archivos Python modificados: **`All checks passed!`**
- `pnpm --filter=@plane/i18n sync:check`: **`21` locales, `1,614` keys (`100.0%`)**
- `pytest plane/tests/unit/test_brevo_inbound_webhook.py plane/tests/unit/test_storage_endpoint_host.py`: **`8 passed`**
- `pytest -m unit`: **`709 passed`**, `1 failed` (`test_guard_rejected_routes_match_the_reviewed_manifest` → **corregido** quitando `IntakeViewSet.partial_update` tras verificar `@allow_permission([ROLE.ADMIN])`; re-ejecución: **`7 passed`** en `test_routed_action_authorization.py`), `109 errors` por falta de privilegio `CREATEDB` en el rol PostgreSQL local `plane`.
- Builds nativos `pnpm --filter=space build` y `pnpm --filter=web build`: **`exit code 0`**.

### `ESTÁTICA-DOCKER`
- Parseo YAML (`yaml.safe_load`) de `docker-compose.yml`, `docker-compose-local.yml` y `docker-compose-test.yml`: **OK**.
- `caddy validate` en `Caddyfile.ce` y `Caddyfile.local`: **`Valid configuration`**.
- Sin archivos `.env`, `.pem` ni `.key` reales rastreados en Git.
- `.dockerignore` y `apps/api/.dockerignore` excluyen `**/.env`, `.venv`, `*.key`, `*.pem`, `.secrets`.
- Finales de línea `LF` confirmados en los 5 scripts de `apps/api/bin/*.sh`.

### `PENDIENTE-LINUX/INFRA` (no ejecutado en este encargo)
- `docker compose -f docker-compose.yml config --quiet` (validación semántica completa).
- Build real de imágenes Docker y arranque de contenedores Linux (`rustfs/rustfs:1.0.7`, `api`, `worker`, `beat-worker`, `migrator`, `web`, `admin`, `space`, `live`, `proxy`).
- Concurrencia multiproceso real de Celery (`prefork`) y Beat en Linux.
- Persistencia tras recreación de contenedores y backup/restore en servidor corporativo.
- Pruebas en navegador por VPN corporativa, dominio DNS definitivo y HTTPS.
- Decisión de infraestructura sobre actualización de **RabbitMQ 3.13.6** (fuera de soporte comunitario).
- `test_forgot_password_recipient_limit_app.py` y los `109` tests unitarios que requieren `CREATEDB` (ejecutar en CI / Docker test stack).
- Pruebas reales de **Brevo SMTP / Inbound** corporativos y autorización de ingress público.
