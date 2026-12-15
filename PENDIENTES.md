# Pendientes — ItOne

## Alcance confirmado

ItOne es un visor de solo lectura. Toda operación administrativa se realiza en la app de gestión externa. No se deben incorporar formularios de entradas, salidas, transferencias, edición o reinicio de inventario en este visor.

La versión actual presenta una fuente demo automática, escena 3D, búsquedas, mapas de calor, inspector, inventario consultable e historial con filtros y CSV. La conexión a datos reales aún no existe.

## Continuación

- Conectar lecturas REST con la app de gestión y sustituir la simulación por sus datos y eventos.
- Definir contratos de ubicaciones, existencias, lotes y movimientos; gestionar sincronización, pérdida de conexión, última actualización y errores.
- Mantener la integración de solo lectura, con autorización de consulta en el servidor y sin endpoints de escritura desde ItOne.
- Visualizar pedidos y órdenes de producción procedentes de la app, sin crearlos ni ejecutarlos aquí.
- Reportes y gráficas conectados a los datos consultados.
- Alertas y recomendaciones ampliadas, basadas en reglas e identificadas como tales.
- Recorrido comercial de 90 segundos con subtítulos y controles que solo afecten la presentación.
- Mejorar las animaciones para representar movimientos recibidos: tareas de montacargas, carga y descarga, puertas y operadores caminando.
- Mejorar materiales, señalización, envolturas y cajas abiertas.
- Medir rendimiento y revisar visualmente en equipos de gama media y MacBook Air; optimizar sombras, instancias y nivel de detalle según resultados.
- Selección de racks y productos como entidades independientes; actualmente la selección principal es por ubicación.
- Lectura de varios almacenes, accesibilidad y adaptación móvil.

Las antiguas tareas de construir módulos administrativos, gestionar pedidos o editar inventario quedan fuera de este proyecto: corresponden a la app externa.
