# ItOne — Warehouse Digital Twin

Visor 3D de almacén de **solo lectura**. Las entradas, salidas y transferencias se realizan en la app de gestión externa. ItOne permite observar distribución, existencias, ocupación e historial sin modificar inventario.

La demo usa datos locales y una fuente automática simulada cada 8–15 segundos. Todavía no está conectada a la app externa. Incluye 240 posiciones de rack, 100 productos, búsqueda, mapas de calor, inspector e historial exportable a CSV.

## Ejecutar

Node.js 20.19+ o 22.12+ y npm.

```sh
npm install
npm run dev
npm test
npm run build
```

En PowerShell con scripts restringidos, usar `npm.cmd` en lugar de `npm`.

## Publicar en Vercel

Importar el repositorio desde Vercel y seleccionar el framework Vite. El comando de compilación es `npm run build` y la carpeta de salida es `dist`; ambos están definidos en `vercel.json`. La configuración también permite abrir directamente `/inventario`, `/movimientos` y `/configuracion`.

La demo funciona sin variables de entorno ni servicios externos.

## Uso

Arrastrar para rotar, rueda para zoom y clic derecho para desplazar. Seleccionar mercancía o zona abre el inspector. Buscar por producto, descripción, código de barras, lote o ubicación. Los controles cambian cámara, etiquetas y mapas de calor; la configuración ajusta calidad y animaciones. Ocultar interfaz muestra únicamente la nave; Escape restaura la interfaz.

No existen formularios de movimientos ni acciones para alterar existencias o restaurar inventario. Las actualizaciones automáticas provienen de la fuente demo. Datos y preferencias se guardan en localStorage (`itone-phase1-v1`), conservando los guardados de la marca anterior.

## Arquitectura e integración

- `src/store`: estado compartido del visor con Zustand.
- `src/simulation`: fuente de eventos ficticios para la demo; no es una conexión real.
- `src/services/inventory.ts`: reglas usadas por la fuente demo para producir datos coherentes.
- `src/mocks` y `src/types`: escenario y contratos del dominio.
- `src/three`: edificio, racks instanciados, mercancía, vehículos, personal y cámara.
- `src/components` y `src/pages`: consultas, búsqueda, inspector y preferencias visuales.

Para conectar la app de gestión, sustituir la fuente demo por lecturas REST y eventos o sondeo. La app externa será la autoridad sobre inventario y movimientos; el visor no debe enviar operaciones de escritura. `.env.example` contiene la URL prevista. El proveedor HTTP está pendiente. No incluir credenciales en variables Vite públicas.

Los modelos y fuentes son locales. Existe una vista alternativa 2D si WebGL no está disponible. Próximos pasos en [PENDIENTES.md](./PENDIENTES.md).
