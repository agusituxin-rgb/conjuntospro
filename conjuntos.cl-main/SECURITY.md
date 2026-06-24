# Seguridad

## Alcance

Esta copia local es para desarrollo y revision. El servidor `server-local.js` simula APIs para que el frontend compilado funcione en localhost, pero no reemplaza un backend seguro de produccion.

## Puntos importantes

- El token `local-dev-token` y el usuario admin local son solo ayudas de desarrollo.
- No publiques `server-local.js` como backend productivo.
- `data/local-db.json` no cifra datos y no tiene controles de acceso.
- Los formularios locales guardan datos en disco; evita ingresar datos personales reales durante pruebas.
- El flujo Webpay incluido en el bundle apunta a una URL externa de Transbank; no se implemento una integracion real de pagos.

## Requisitos para produccion

- Autenticacion real para administradores.
- Autorizacion por rol en cada endpoint sensible.
- Validacion de entrada en servidor.
- Proteccion CSRF si se usan cookies de sesion.
- Rate limiting para login, formularios y endpoints publicos.
- Logs de auditoria para cambios de productos, pedidos y stock.
- Backups de base de datos.
- Variables de entorno para secretos y credenciales.
- Headers recomendados:
  - `Content-Security-Policy`
  - `X-Content-Type-Options: nosniff`
  - `X-Frame-Options: SAMEORIGIN`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Strict-Transport-Security` en HTTPS productivo

## Reporte de problemas

Para reportar vulnerabilidades o errores de seguridad, contactar al responsable del proyecto antes de divulgar detalles publicamente.
