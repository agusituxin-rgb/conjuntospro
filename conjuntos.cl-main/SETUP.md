# Configuracion local

## Requisitos

- Node.js 18 o superior.
- No se requieren dependencias npm externas.

## Inicio rapido

```bash
npm run dev
```

Si PowerShell bloquea `npm`, ejecuta:

```powershell
node server-local.js
```

O en Windows:

```bat
start-local.bat
```

## Puerto

Por defecto usa `5173`.

```powershell
$env:PORT=3000
node server-local.js
```

Tambien puedes pasar el puerto como argumento:

```powershell
node server-local.js 3000
```

## Admin local

Abre:

```text
http://localhost:5173/admin/panel?access_token=local-dev-token
```

El servidor devuelve un usuario admin simulado solo para pruebas locales.

## Datos locales

Los datos viven en:

```text
data/local-db.json
```

Puedes editar ese archivo para ajustar productos, precios, stock y contenido de contacto. Si borras el archivo, `server-local.js` lo vuelve a crear con datos semilla.

## Endpoints simulados

- `GET /api/apps/public/prod/public-settings/by-id/:appId`
- `GET/POST/PUT/DELETE /api/apps/:appId/entities/:entity`
- `POST /api/apps/:appId/auth/login`
- `GET /api/apps/:appId/entities/User/me`
- `POST /api/apps/:appId/integration-endpoints/Core/SendEmail`
- `POST /api/app-logs/...`

Estos endpoints son suficientes para que el sitio compilado funcione en localhost.
