# Formato de promociones

**Archivo único:** `public/promos.json`  
**Carpeta publicada:** `public/`  
**Sin build:** no hace falta ejecutar comandos.

`public/promos.json` alimenta:

- La sección **Promociones destacadas** (`destacada: true`, máximo 4).
- El **catálogo** completo, el buscador y los filtros por categoría.
- La **tarjeta** y el **visor de imagen**.
- Los enlaces **“Ver más”** de las tarjetas de servicio, que abren el catálogo ya filtrado.

No se toca `index.html`, `css/estilos.css` ni `js/sitio.js` para cambiar una promoción.

## Estructura

```json
[
  {
    "id": "tarjetas-1000-2-lados-mate",
    "titulo": "Tarjetas 1000 · 2 lados mate",
    "categoria": "papeleria",
    "descripcion": "Millar de tarjetas de presentación con acabado mate.",
    "precio": "TODO: confirmar precio",
    "vigencia": "",
    "imagen": "promociones/tarjetas 1000 2 lados mate.jpg",
    "etiqueta": "",
    "destacada": true,
    "activa": true,
    "alt": "Promoción de tarjetas de presentación a dos lados con acabado mate.",
    "etiquetas": ["tarjetas", "presentación", "mate", "millar"]
  }
]
```

## Campos

| Campo | Obligatorio | Qué es |
|---|---|---|
| `id` | Sí | Identificador único, minúsculas y guiones. |
| `titulo` | Sí | Nombre visible de la promoción. |
| `categoria` | Sí | `papeleria`, `gran-formato`, `textiles`, `laser`, `toldos` o `diseno`. |
| `descripcion` | Sí | Texto corto; no repetir el precio. |
| `precio` | Sí | Texto libre: `"Desde $180"`, `"$250 el millar"` o `"TODO: confirmar precio"`. |
| `vigencia` | No | Texto libre: `"Hasta el 15 de diciembre"`. Vacío si no aplica. |
| `imagen` | Sí | Ruta relativa dentro de `promociones/`. |
| `etiqueta` | No | Texto corto para el distintivo de color: `"Urgente"`, `"Oferta"`. |
| `destacada` | Sí | `true` para la vitrina; máximo 4. |
| `activa` | No | `false` para ocultarla sin borrarla. |
| `alt` | Sí | Descripción real de la imagen para accesibilidad. |
| `etiquetas` | No | Palabras para el buscador. |

## Reglas

- Los textos `TODO:` son notas internas. La web muestra “Precio por WhatsApp” si el precio empieza con TODO y no publica descripciones, vigencias, etiquetas ni alts marcados como TODO.
- El precio, la vigencia y la etiqueta se muestran como HTML fuera de la imagen.
- La tarjeta reserva 4:5 con `width="800" height="1000"`; las imágenes cuadradas se muestran completas con `object-fit: contain`.
- El mensaje de WhatsApp incluye el título: `Hola, me interesa la promoción: <título>. ¿Sigue vigente?`
- Si `promos.json` falla, la sección muestra un mensaje amable y un botón de WhatsApp; nunca queda vacía.
- Si falta un derivado en `public/derivados/`, la tarjeta usa la imagen original como respaldo.

## Para agregar o editar

1. Guarda la imagen en `public/promociones/` (1080 × 1350 px, WebP, menos de 200 KB).
2. Copia un objeto completo en `public/promos.json`.
3. Cambia los campos y usa un `id` nuevo.
4. Haz commit en `main`; GitHub Actions publica `public/` sin ejecutar nada.
5. Revisa la URL con Ctrl+F5.

No edites `public/derivados/` a mano.
