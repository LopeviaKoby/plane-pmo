# Runbook de Despliegue Corporativo — Plane for Tivit Digital Business (Linux Docker)

> **Estado del documento:** Candidato de release validado en Windows nativo (`REAL-WIN`) y revisado estáticamente para Docker/Linux (`ESTÁTICA-DOCKER`). **No equivale a certificación de producción ni prueba de construcción/arranque de contenedores Linux.**

## 1. Prerrequisitos de infraestructura (`PENDIENTE-LINUX/INFRA`)

Antes de ejecutar el despliegue, el equipo de infraestructura debe confirmar:

| Prerrequisito | Estado / Acción requerida |
|---|---|
| Host Linux + Docker Engine + Compose v2 | Servidor reportado con 250 GB RAM / 1 TB SSD; confirmar cuota asignada exclusivamente a esta app. |
| Red / VPN corporativa | Acceso de usuarios a través de VPN; no publicar puertos internos (`5432`, `6379`, `5672`, `9000`, `9001`, `15672`). |
| Dominio DNS administrable | Reemplazar la URL provisional `http://db-plane-portal.10.249.27.210.nip.io` por un dominio bajo control DNS de la empresa. |
| Terminación TLS / HTTPS | Requerida para cookies seguras (`SESSION_COOKIE_SECURE=True`, `CSRF_COOKIE_SECURE=True`) y flujos autenticados. |
| Proxy / Ingress compartido | Definir si se usa el servicio `proxy` (Caddy) incluido o el ingress corporativo (en ese caso, enrutar `/spaces/*`, `/god-mode/*`, `/live/*`, `/api/*`, `/auth/*`, `/static/*`, `/uploads/*` y `/*`). |
| Salida a Internet hacia Brevo | Necesaria para envío SMTP (`smtp-relay.brevo.com:587`). |
| Ingress público (opcional según alcance) | **Requerido** si se habilita Brevo Inbound Webhook o formularios públicos de Intake para usuarios fuera de VPN. |
| Dominio DNS para Brevo | Registros SPF/DKIM/DMARC y MX del subdominio inbound bajo zona corporativa. |
| Volúmenes y backups | Política de respaldo automatizado para `pgdata`, `uploads`, `rabbitmq_data` y `redisdata`. |
| Secretos independientes | Generar credenciales nuevas (DB, RabbitMQ, `SECRET_KEY`, `LIVE_SERVER_SECRET_KEY`, RustFS, Brevo, `INTAKE_EMAIL_WEBHOOK_SECRET`). **No reutilizar secretos personales.** |

> [!WARNING]
> **Riesgo de versión fuera de soporte — RabbitMQ 3.13.6:**
> `docker-compose.yml` conserva paridad con `rabbitmq:3.13.6-management-alpine` (misma versión validada en el Compose original de Plane y en Windows local). RabbitMQ 3.13 está fuera de soporte comunitario. Infraestructura debe aceptar explícitamente este riesgo o planificar la actualización a una rama soportada (ej. RabbitMQ 4.x + Erlang compatible) tras validar compatibilidad con Celery 5.5 / Kombu.

> [!IMPORTANT]
> **Seguridad de `rustfs/rustfs:1.0.7`:**
> La imagen oficial multi-arch (`linux/amd64` y `linux/arm64`) se ejecuta como usuario no-root **`10001:10001`**. La consola administrativa (`9001`) permanece deshabilitada (`RUSTFS_CONSOLE_ENABLE=false`) y sin puertos publicados en el host. Si usa un *bind mount* en lugar de un volumen nombrado, ejecute `chown -R 10001:10001 <ruta_host>` antes de iniciar.

## 2. Matriz de variables de entorno (sin secretos)

Sincronizar `.env` (raíz, consumido por `plane-db`, `plane-mq` y Compose) y `apps/api/.env` (consumido por `api`, `worker`, `beat-worker`, `migrator`).

| Variable | Consumidor | Valor corporativo esperado |
|---|---|---|
| `SITE_ADDRESS` | `proxy` | Dominio HTTPS o `:80` detrás de ingress externo |
| `TRUSTED_PROXIES` | `proxy` | CIDRs del ingress corporativo (default `private_ranges`) |
| `WEB_URL`, `APP_BASE_URL`, `ADMIN_BASE_URL`, `SPACE_BASE_URL` | `api`, `worker`, `beat-worker` | URL pública canónica HTTPS (sin barra final innecesaria) |
| `ALLOWED_HOSTS` | `api` | Hostname público y aliases internos (sin `*` en producción) |
| `CORS_ALLOWED_ORIGINS` | `api` | Origen público HTTPS |
| `DATABASE_URL` / `POSTGRES_*` | `plane-db`, `api`, `worker`, `beat-worker`, `migrator` | `POSTGRES_HOST=plane-db` |
| `REDIS_URL` / `REDIS_HOST` | `api`, `worker`, `beat-worker`, `live` | `REDIS_HOST=plane-redis` |
| `RABBITMQ_HOST`, `RABBITMQ_PORT`, `RABBITMQ_USER`, `RABBITMQ_PASSWORD`, `RABBITMQ_VHOST` | `plane-mq`, `api`, `worker`, `beat-worker` | `RABBITMQ_HOST=plane-mq`, `PORT=5672` (credenciales codificadas automáticamente en `CELERY_BROKER_URL`) |
| `CELERY_TASK_ALWAYS_EAGER` | `api` | `0` (obligatorio en producción) |
| `USE_MINIO` | `api`, `worker` | `1` (habilita separación `s3_client` interno vs `presign_client` same-origin del navegador) |
| `MINIO_ENDPOINT_SSL` | `api`, `worker` | `1` cuando el proxy termina TLS/HTTPS |
| `AWS_S3_ENDPOINT_URL` | `api`, `worker`, `create_bucket` | `http://rustfs:9000` (DNS interno Docker) |
| `AWS_S3_ADDRESSING_STYLE` | `api`, `worker`, `create_bucket` | `path` |
| `AWS_S3_BUCKET_NAME` | `api`, `proxy`, `create_bucket` | `uploads` |
| `STORAGE_UPSTREAM` | `proxy` | `rustfs:9000` |
| `AWS_ACCESS_KEY_ID` / `AWS_SECRET_ACCESS_KEY` | `rustfs`, `api`, `worker` | Identidad propia del entorno corporativo |
| `RUSTFS_CONSOLE_ENABLE` | `rustfs` | `false` (default seguro) |
| `GUNICORN_WORKERS` | `api` | Ajustar según CPU asignada (default en entrypoint: `2`) |
| `INTAKE_EMAIL_DOMAIN` | `api`, `worker` | Subdominio inbound corporativo (ej. `intake.<dominio>`) |
| `INTAKE_EMAIL_WEBHOOK_SECRET` | `api` | Token CSPRNG independiente para `Authorization: Bearer` |
| `BREVO_API_KEY` | `api`, `worker` | Solo permisos mínimos de lectura Inbound (`GET /v3/inbound/attachments/{token}`) |

> **Nota de almacenamiento:** `S3Storage` utiliza `USE_MINIO=1` para que las operaciones servidor-a-servidor usen `http://rustfs:9000` mientras las URLs prefirmadas entregadas al navegador usan el host HTTPS público same-origin (proxied por Caddy bajo `/uploads/*` con `Cache-Control: private, no-store`, sin reescribir la firma después de firmarla). Para privilegios mínimos en RustFS, opcionalmente cree un usuario dedicado con política limitada al bucket `uploads`.

## 3. Preflight (antes de levantar)

```bash
# 1. Confirmar versión de Docker y Compose
docker version
docker compose version

# 2. Confirmar que el archivo .env no contiene placeholders inseguros y no está en git
git status --short

# 3. Validación semántica completa de Compose (no ejecutada en Windows)
docker compose -f docker-compose.yml config --quiet

# 4. Verificar sintaxis del Caddyfile con la imagen de proxy o Caddy local
docker compose -f docker-compose.yml run --rm --no-deps proxy caddy validate --config /etc/caddy/Caddyfile

# 5. Confirmar puertos disponibles (80/443 o los configurados en LISTEN_HTTP_PORT / LISTEN_HTTPS_PORT)
ss -tlnp | grep -E ':(80|443|8080)\b' || true
```

**Criterio de bloqueo:** detener si `config --quiet` reporta errores, falta cualquier secreto obligatorio o hay conflicto en puertos del proxy.

## 4. Escenario A — Inicialización limpia

```bash
# 1. Construir imágenes locales (o pull si se publican en registro interno)
docker compose -f docker-compose.yml build

# 2. Levantar servicios base y esperar healthchecks
docker compose -f docker-compose.yml up -d plane-db plane-redis plane-mq rustfs
docker compose -f docker-compose.yml ps

# 3. Ejecutar migraciones (incluye db.0130_intake_issue_unique_external)
docker compose -f docker-compose.yml run --rm migrator

# 4. Levantar aplicación, workers y proxy
docker compose -f docker-compose.yml up -d api worker beat-worker live web admin space proxy

# 5. Verificar estado y salud
docker compose -f docker-compose.yml ps
docker compose -f docker-compose.yml logs --tail=100 api migrator worker beat-worker rustfs
```

> **Advertencia sobre `create_bucket`:** si el usuario `AWS_ACCESS_KEY_ID` no tiene permiso `s3:CreateBucket` (política de mínimo privilegio), cree previamente el bucket privado `uploads` antes del paso 4.

## 5. Escenario B — Actualización conservando volúmenes

> **NUNCA ejecute `docker compose down -v` sobre un entorno persistente.**

```bash
# 1. Respaldo previo (obligatorio antes de migraciones)
mkdir -p backups/$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="backups/$(date +%Y%m%d_%H%M%S)"
docker compose -f docker-compose.yml exec -T plane-db pg_dump -U "$POSTGRES_USER" -Fc "$POSTGRES_DB" > "$BACKUP_DIR/plane.dump"

# 2. Actualizar código al SHA/tag aprobado
git fetch tivit --tags
git checkout <TAG_O_SHA_APROBADO>

# 3. Reconstruir imágenes y aplicar migraciones
docker compose -f docker-compose.yml build
docker compose -f docker-compose.yml up -d plane-db plane-redis plane-mq rustfs
docker compose -f docker-compose.yml run --rm migrator

# 4. Recrear servicios de aplicación sin borrar volúmenes
docker compose -f docker-compose.yml up -d --remove-orphans
docker compose -f docker-compose.yml ps
```

## 6. Smoke tests y criterios de aceptación en Linux (`PENDIENTE-LINUX/INFRA`)

1. **API / Auth:** `curl -fsS https://<dominio>/api/instances/` → `HTTP 200` con `Cache-Control: no-store`.
2. **Admin protegido:** `curl -s -o /dev/null -w "%{http_code}\n" https://<dominio>/api/instances/configurations/` → **`401`**.
3. **Webhook protegido:** `curl -s -o /dev/null -w "%{http_code}\n" -X POST -H "Content-Type: application/json" -d '{}' https://<dominio>/api/public/intake-email/webhook/` → **`403`**.
4. **RustFS privado:** `curl -s -o /dev/null -w "%{http_code}\n" https://<dominio>/uploads/nonexistent` → **`403`**.
5. **Worker/Beat Linux:** comprobar en `logs worker` y `logs beat-worker` que ambos conectan a `amqp://<user>:**@plane-mq:5672/<vhost>` y ejecutan tareas en modo multiproceso (sin `--pool=solo`).
6. **Navegador por VPN:** validar login en `/`, acceso a `/god-mode/`, creación de proyecto con portada, formulario público `/spaces/intake/<anchor>` (sin errores CORS/MIME/5xx), subida y descarga de adjunto.
7. **Persistencia tras recreación:** recrear `rustfs` y `plane-db` (`docker compose up -d --force-recreate rustfs plane-db`) y comprobar que los datos y objetos siguen íntegros.

## 7. Backup, restore y rollback

### Backup consistente
- **PostgreSQL:** `docker compose exec -T plane-db pg_dump -U "$POSTGRES_USER" -Fc "$POSTGRES_DB" > "$BACKUP_DIR/plane.dump"`
- **RustFS (`uploads`):** respaldar el volumen `uploads` (snapshot de storage o `docker run --rm -v <project>_uploads:/from:ro -v "$PWD/$BACKUP_DIR":/to alpine tar czf /to/uploads.tar.gz -C /from .`).
- **RabbitMQ / Config:** guardar metadatos/env cifrados fuera de Git.

### Restore (probar en entorno aislado primero)
```bash
docker compose exec -T plane-db pg_restore -U "$POSTGRES_USER" -d "$POSTGRES_DB" --clean --if-exists < "$BACKUP_DIR/plane.dump"
```

### Rollback a release anterior
1. Volver al tag/SHA anterior en Git.
2. Si la nueva versión incluyó migraciones irreversibles o destructivas, **restaurar el dump de PostgreSQL** antes de iniciar el contenedor anterior.
3. Reconstruir y levantar: `docker compose up -d --build`.
4. Verificar healthchecks y smoke tests de la sección 6.
