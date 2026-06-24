# Conjuntos.cl

Copia estatica funcional de la aplicacion Conjuntos.cl, originalmente publicada en Base44.

## Ejecutar en localhost

Requisito: Node.js 18 o superior.

```bash
npm run dev
```

En Windows tambien puedes usar:

```bat
start-local.bat
```

URLs utiles:

- Sitio publico: http://localhost:5173/
- Productos: http://localhost:5173/productos
- Carrito: http://localhost:5173/carrito
- Contacto: http://localhost:5173/contacto
- Admin local: http://localhost:5173/admin/panel?access_token=local-dev-token

El admin local usa un usuario simulado para desarrollo. No usar ese flujo como autenticacion real en produccion.

## Estructura

```text
conjuntos.base44.app/       Sitio estatico descargado
conjuntos.base44.app/assets Bundle JS/CSS compilado
conjuntos.base44.app/api    Manifest PWA local
data/local-db.json          Datos locales para productos, pedidos y formularios
server-local.js             Servidor localhost sin dependencias
start-local.bat             Arranque local para Windows
```

## Que se corrigio para localhost

- Se agrego `server-local.js` para servir archivos estaticos y rutas limpias como `/productos` o `/admin/panel`.
- Se agrego una API local minima compatible con el bundle Base44 compilado.
- Se agregaron datos semilla para que el catalogo no cargue vacio.
- Los formularios y acciones de admin guardan datos en `data/local-db.json`.
- El endpoint de tracking local responde sin error.
- Se reemplazo el flujo roto de `npm run dev` inexistente por scripts reales.
- Se limpio la documentacion principal que estaba con caracteres corruptos.

## Limitaciones

Esta carpeta no contiene el codigo fuente React original, solo el bundle compilado. Por eso los cambios visuales profundos deben hacerse en Base44 o recuperando el proyecto fuente. El servidor local simula las APIs necesarias para desarrollo, pero no reemplaza un backend productivo.

## Sugerencias

- Recuperar el codigo fuente original para mantener componentes, rutas y estilos sin editar bundles minificados.
- Migrar los datos reales a un backend propio antes de publicar fuera de Base44.
- Configurar autenticacion real para el panel admin.
- Reemplazar los datos de ejemplo de `data/local-db.json` por catalogo, precios y contacto reales.
