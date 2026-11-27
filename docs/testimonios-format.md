# Formato de trabajos y testimonios

**Archivo que se edita:** `public/data/confianza.js`  
**Carpeta publicada:** `public/`  
**No se toca:** `index.html`, `css/estilos.css` ni `js/sitio.js`

## Activación automática

Las secciones son independientes:

- **Trabajos realizados** (`#trabajos`) aparece con `mostrar: true` y al menos **6 trabajos** reales.
- **Lo que dicen nuestros clientes** (`#testimonios`) aparece con `mostrar: true` y al menos **3 testimonios** reales.
- El enlace a Google solo se muestra si `googleUrl` tiene una URL `https://`.
- Mientras un elemento tenga `activo: false` o `placeholder: true`, no se muestra. Así nunca se publican reseñas ni fotos inventadas.

## Testimonios

| Campo | Obligatorio | Qué es |
|---|---|---|
| `nombre` | Sí | Nombre real de la persona. |
| `negocio` | Sí | Nombre del negocio. |
| `texto` | Sí | Reseña real, copiada con autorización. |
| `foto` | No | Ruta a un retrato cuadrado en `public/galeria/`. |
| `activo` | Sí | `true` para mostrarlo. |
| `placeholder` | Sí | `false` cuando ya es contenido real. |

## Trabajos

| Campo | Obligatorio | Qué es |
|---|---|---|
| `imagen` | Sí | Ruta a la foto en `public/galeria/`. |
| `alt` | Sí | Descripción real de la pieza. |
| `pie` | No | Texto breve bajo la foto. |
| `activo` | Sí | `true` para mostrarlo. |
| `placeholder` | Sí | `false` cuando ya es contenido real. |

## Pasos para activar

1. Copia las fotos a `public/galeria/` (ideal 800 × 600 px, WebP ligero).
2. Reemplaza los `TODO:` por datos reales y autorizados.
3. Cambia `activo` a `true` y `placeholder` a `false` en cada elemento.
4. Pega el enlace del perfil de Google en `googleUrl` y cambia `mostrar` a `true`.
5. Haz commit en `main`; GitHub Actions publica `public/` sin ejecutar nada.

No se inventan reseñas, nombres, clientes ni fotos.
