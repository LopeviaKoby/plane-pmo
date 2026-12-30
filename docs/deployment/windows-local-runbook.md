# Runbook Local Nativo — Windows 11 (Sin Docker)

> **Propósito:** Ejecutar, verificar y restaurar Plane (`web`, `admin`, `space`, `api`, `worker`, `beat`) sobre Windows 11 nativo sin Docker ni WSL.

## 1. Servicios base instalados nativamente

| Servicio | Endpoint local | Notas |
|---|---|---|
| PostgreSQL 18.6 | `127.0.0.1:5432` | Base y rol `plane` (sin permiso `CREATEDB` en dev; ver nota de pytest). |
| Memurai (Redis) | `127.0.0.1:6379` | Compatible con Redis. |
| RabbitMQ 3.13.6 + Erlang/OTP 26.2.5.16 | `127.0.0.1:5672` (Management `15672`) | Vhost `db-plane-portal`, usuario `db-plane-portal-user` sin tags admin. |
| RustFS 1.0.7 | `127.0.0.1:9000` (público `https://assets.chonker.lat`) | Datos en `C:\rustfs\data`, bucket privado `uploads`, usuario `digital-api`. |
| Caddy v2.11.9 | `127.0.0.1:8080` (túnel `https://digital.chonker.lat`) | Config en `apps/proxy/Caddyfile.local`. |

## 2. Variables clave en `apps/api/.env` (sin secretos)

- `RABBITMQ_HOST="127.0.0.1"`
- `RABBITMQ_PORT="5672"`
- `RABBITMQ_USER="db-plane-portal-user"`
- `RABBITMQ_VHOST="db-plane-portal"`
- `RABBITMQ_PASSWORD="<configurada localmente>"`
- `CELERY_TASK_ALWAYS_EAGER="0"` (procesamiento asíncrono real vía RabbitMQ).
- `USE_MINIO=0`, `AWS_S3_ENDPOINT_URL="https://assets.chonker.lat"`, `AWS_S3_ADDRESSING_STYLE="path"`.

## 3. Arranque de servicios de aplicación

### Modo Integración compilada (recomendado para `https://digital.chonker.lat`)
```powershell
# Recompilar frontends si hubo cambios en web/space/admin
pnpm --filter=admin build
pnpm --filter=space build
pnpm --filter=web build

# 1. API Django (en terminal dedicada)
Set-Location apps/api
& "$env:USERPROFILE\.local\bin\uv.exe" run --env-file .env python manage.py runserver 8000 --settings=plane.settings.local

# 2. Celery Worker (en terminal dedicada — --pool=solo es obligatorio en Windows)
$env:DJANGO_SETTINGS_MODULE = "plane.settings.local"
Set-Location apps/api
& "$env:USERPROFILE\.local\bin\uv.exe" run --env-file .env celery -A plane worker --pool=solo --concurrency=1 -l info -n win-worker@local

# 3. Space SSR runtime (en terminal dedicada)
$env:PORT = "3002"
$env:HOST = "127.0.0.1"
Set-Location apps/space
pnpm exec react-router-serve ./build/server/index.js

# 4. Reverse proxy Caddy (en terminal dedicada desde la raíz del repo)
$env:LOCAL_TUNNEL_HOST = "digital.chonker.lat"
caddy run --config apps\proxy\Caddyfile.local --adapter caddyfile
```

> **Limitación oficial de Celery en Windows:** Celery no soporta oficialmente Windows con pool `prefork`. El flag `--pool=solo --concurrency=1` se utiliza **exclusivamente** en el comando local de Windows y **no** se propaga a la configuración Linux/Docker.

### Celery Beat (opcional, evitar duplicar schedulers)
```powershell
$env:DJANGO_SETTINGS_MODULE = "plane.settings.local"
Set-Location apps/api
& "$env:USERPROFILE\.local\bin\uv.exe" run --env-file .env celery -A plane beat -l info
```
> No iniciar más de una instancia de `beat` sobre la misma base de datos para evitar ejecuciones programadas duplicadas.

### Modo Desarrollo interactivo (Vite HMR)
Si dispones de los scripts locales en `scripts/` (ignorados por `.gitignore`):
```powershell
./scripts/integration-mode.ps1 -Action stop
./scripts/dev-mode.ps1 -Action start
```

## 4. Verificaciones rápidas (sin revelar secretos)

```powershell
# Caddy rechazo de Host no autorizado (debe devolver 421)
curl.exe -s -o NUL -w "HTTP=%{http_code}`n" -H "Host: evil.example" "http://127.0.0.1:8080/"

# Asset hashed inexistente (debe devolver 404)
curl.exe -s -o NUL -w "HTTP=%{http_code}`n" "http://127.0.0.1:8080/assets/missing.js"

# Seguridad API y almacenamiento
curl.exe -s -o NUL -w "HTTP=%{http_code}`n" "https://digital.chonker.lat/api/instances/configurations/"
curl.exe -s -o NUL -w "HTTP=%{http_code}`n" -X POST -H "Content-Type: application/json" -d "{}" "https://digital.chonker.lat/api/public/intake-email/webhook/"
curl.exe -s -o NUL -w "HTTP=%{http_code}`n" "https://assets.chonker.lat/uploads/nonexistent"
```

## 5. Rollback local
- **De Integración a Vite Dev:** detener Caddy y `react-router-serve`, iniciar Vite (`pnpm --filter=web dev`, etc.) y cambiar el origen del túnel a `http://localhost:3000`.
- **De Async a Eager (solo emergencia temporal):** establecer `CELERY_TASK_ALWAYS_EAGER=1` en `apps/api/.env` y reiniciar Django API. Nota: esto desactiva la validación real broker-worker.
