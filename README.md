# Venus MAHE — Catálogo Web

Sitio web de catálogo para **Venus MAHE**, enfocado en presentar arreglos florales y detalles por categoría y variedad, con consulta directa por WhatsApp o llamada.

## Estado actual del proyecto
- Catálogo interactivo en desarrollo con datos en `app.js` (`CATALOGO_MAHE`).
- Filtros por categoría (empaques, cajas, floreros, canastas y canasticas, baúles, copa y corazón) y variedad (rosas, gerberas, mixtas, Ferreros Rocher).
- Vista ampliada en modal con precio, contenido incluido y ajuste visual por imagen.
- Pendiente por integrar: enlace directo de consulta/pedido a WhatsApp y llamada, además de secciones complementarias.

## Estructura del proyecto
- `index.html`: estructura principal de la portada, catálogo y secciones.
- `app.js`: catálogo de productos, filtros, modal y lógica de interfaz.
- Estilos (`output.css` / hojas de estilo): diseño visual y cuadrícula del catálogo.
- `imagenes/`: fotografías de los arreglos referenciadas desde `app.js`.

## Cómo actualizar precios o arreglos
1. Abre `app.js` y localiza el objeto correspondiente dentro de `CATALOGO_MAHE`.
2. Modifica `precio` (en número limpio, sin puntos ni comas), `titulo`, `incluye` o el bloque `ajuste` (`x`, `y`, `escala`) si necesitas reencuadrar la imagen.
3. Guarda el archivo y sube el cambio al repositorio / servidor.

## Notas técnicas
- Operación como sitio estático (sin base de datos ni pasarela de pagos en esta etapa).
- Reemplazar referencias locales de prueba (`127.0.0.1:8000` / `/health`) antes del despliegue definitivo.