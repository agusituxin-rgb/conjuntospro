# Changelog

## 1.1.0 - Localhost funcional

- Agregado `server-local.js`, un servidor Node sin dependencias para servir la copia estatica.
- Agregado `package.json` con scripts `npm run dev` y `npm start`.
- Agregado `data/local-db.json` con datos semilla para productos, contenido de contacto, pedidos y formularios.
- Simuladas las APIs necesarias del bundle Base44:
  - public settings
  - entidades CRUD
  - login local
  - usuario admin local
  - envio de email simulado
  - tracking local
- Corregido `start-local.bat`; ya no depende de `npm install` ni de un proyecto Vite inexistente.
- Actualizado el manifest PWA para usar `start_url` y `scope` locales.
- Limpiada documentacion principal con codificacion corrupta.

## 1.0.0 - Copia estatica inicial

- Copia descargada desde `conjuntos.base44.app`.
- Incluye HTML, bundle JS/CSS compilado, manifest e imagenes disponibles localmente.
- No incluye el codigo fuente React original ni backend Base44.
