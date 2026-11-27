# Quad Print · Imprenta Tepa — sitio estático

**Publicado en:** https://imprenta-tepa.github.io/imprentatepatitlan/  
**Repositorio:** `imprenta-tepa/imprentatepatitlan`  
**Carpeta publicada:** `public/`  
**Sin build:** el sitio se sube tal cual. No usa Node, Sharp ni npm.

## Números del negocio

- **WhatsApp del sitio:** 378 101 1768. Todos los botones de WhatsApp, el formulario y el botón flotante apuntan a este número.
- **Llamadas y WhatsApp:** 378 109 7423. Es el teléfono principal para llamadas; también recibe WhatsApp.

## Regla de oro

Solo se publica lo que está dentro de **`public/`**.  
`docs/`, `README.md` y los archivos de trabajo quedan fuera y no se suben a GitHub Pages.

## Qué hay dentro de `public/`

- `index.html` y `404.html`.
- `css/estilos.css` y `js/sitio.js`.
- `data/`: categorías, servicios y confianza.
- `promos.json`: fuente única de las 18 promociones.
- `promociones/`: imágenes originales.
- `derivados/`: versiones 800/1600 px en WebP y JPG, ya generadas.
- `fonts/`, `LOGOS/`, `galeria/`, `sitemap.xml`, `robots.txt`, `.nojekyll`.
- `og-image.jpg`, `ubicacion.png`, `WhatsApp_icon.png`.

No borres `derivados/`: las tarjetas y el visor lo usan para cargar rápido. Si falta un derivado, el JavaScript muestra la imagen original como respaldo.

## Receta de 5 pasos para agregar o cambiar una promoción

1. Entra a GitHub y abre **`public/promos.json`**.
2. Para cambiar una promoción, edita su objeto: `titulo`, `categoria`, `descripcion`, `precio`, `vigencia`, `imagen`, `etiqueta` o `destacada`.
3. Para agregar una nueva, copia un objeto completo (de `{` a `}`), pégalo antes del último `]` y usa un `id` nuevo en minúsculas.
4. Guarda la imagen en **`public/promociones/`** con el mismo nombre que escribiste en `imagen` (por ejemplo `public/promociones/lona-2x1.webp`).
5. Haz commit en `main`. GitHub Actions publica `public/` sola; no ejecutes comandos.

Categorías válidas: `papeleria`, `gran-formato`, `textiles`, `laser`, `toldos`, `diseno`.

- `"precio": "TODO: confirmar precio"` se muestra como **“Precio por WhatsApp”**; nunca aparece el TODO.
- `"activa": false` oculta la promoción sin borrarla.
- `"destacada": true` la pone en la vitrina (máximo 4).
- Si no tienes precio confirmado, no inventes: deja el TODO.

## Receta para preparar una imagen nueva

1. Recorta la foto a **1080 × 1350 px** (proporción 4:5).
2. Ábrela en **Squoosh** (https://squoosh.app/).
3. Elige **WebP**, calidad aproximada **75–80** y comprueba que pese **menos de 200 KB**.
4. Descarga el archivo y guárdalo en **`public/promociones/`** con un nombre sin espacios raros; usa guiones y minúsculas.
5. Escribe ese nombre exacto en el campo `"imagen"` de `public/promos.json`, por ejemplo `"promociones/lona-2x1.webp"`.

La imagen nueva funciona sin generar derivados: si no existe `derivados/promociones/lona-2x1.webp-800.webp`, la tarjeta usa la original de `public/promociones/`. Para máxima velocidad puedes crear también las versiones 800 y 1600 px, pero no es obligatorio para publicar.

## Cómo se publica

El workflow `.github/workflows/pages.yml` solo hace:

1. Descarga el repositorio.
2. Configura GitHub Pages.
3. Sube la carpeta `public/` como artefacto.
4. Despliega con `actions/deploy-pages`.

No hay `npm`, `node`, `sharp` ni minificación en la publicación. La fuente de Pages debe estar en **GitHub Actions**, no en “Deploy from a branch”.

### Primera publicación: incluye el workflow y las eliminaciones

La primera vez **no basta con subir `public/`**. El workflow vive fuera de `public/` y hay que reemplazarlo; además hay que borrar del repositorio los archivos viejos. En un solo commit sube:

- Todo el contenido nuevo de `public/`.
- El nuevo `.github/workflows/pages.yml`.
- Las eliminaciones de `scripts/`, `package.json`, `package-lock.json` y de los archivos viejos de la raíz que ahora viven en `public/`.
- `_site/` no está versionado; si aparece, no lo subas.

El `.nojekyll` correcto está escondido dentro de `public/.nojekyll`; no lo pierdas al arrastrar carpetas. Para esta primera vez, GitHub Desktop es la opción más segura porque detecta altas, bajas y renombrados. Por la web, crea el workflow con **Add file → Create new file** y el nombre `.github/workflows/pages.yml`.

El workflow exacto es:

```yaml
name: Publicar sitio

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: github-pages
  cancel-in-progress: false

jobs:
  deploy:
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - uses: actions/checkout@v6
      - uses: actions/configure-pages@v5
      - uses: actions/upload-pages-artifact@v4
        with:
          path: public
      - name: Publicar
        id: deployment
        uses: actions/deploy-pages@v4
```

Después de esa primera publicación, el flujo diario sí es solo `public/promos.json` y las imágenes nuevas.

### Confirmar que salió bien

1. Abre el repositorio en GitHub.
2. Entra a **Actions**.
3. Abre el run más reciente de **Publicar sitio**.
4. Debe tener el check verde en `deploy` y en `deploy-pages`.
5. Abre la URL pública y recarga con **Ctrl+F5**.

## Archivos exactos que se suben

- **Primera publicación:** todo `public/` + `.github/workflows/pages.yml` + las eliminaciones de `scripts/`, `package.json`, `package-lock.json` y los archivos viejos de la raíz.
- **Día a día:** todo el contenido de `public/` que cambie. Nada de la raíz.
- Para un cambio de precio: solo `public/promos.json`.
- Para una promoción nueva: `public/promos.json` + la imagen en `public/promociones/`.
- No subas `docs/`, `README.md`, `banner.jpg`, `foto real del local.jpg`, `servicios/`, `hero/` ni `imagenes faltantes/`.

## Analítica sin cookies (desactivada)

En `public/index.html`, antes de los scripts, hay dos bloques comentados:

- **GoatCounter:** crea la cuenta, cambia `TU-CODIGO` y descomenta el bloque A.
- **Cloudflare Web Analytics:** pega el token en `data-cf-beacon` y descomenta el bloque B.

Mientras estén comentados no se carga nada. Los clics de WhatsApp se registran como evento `WhatsApp: <origen>` si GoatCounter está activo.

## Secciones de confianza

En `public/data/confianza.js` están los placeholders de testimonios y trabajos. Las secciones siguen ocultas mientras `mostrar` sea `false` o no haya al menos 3 testimonios y 6 trabajos reales. No se inventan reseñas ni fotos.

## Pendientes (TODO)

- **Precios confirmados el 2026-11-27** en `public/promos.json`; solo **Termos 30 oz** y **Sellos varios** siguen como “Precio por WhatsApp”.
- Reemplazar las imágenes que todavía traen precio dentro por versiones limpias, aunque el precio ya esté en el JSON.
- Confirmar vigencias y etiquetas.
- Confirmar o reemplazar las 6 fotos de servicios.
- Entregar una foto real para el hero.
- Llenar `public/data/confianza.js` con 3 reseñas reales y 6–9 fotos propias.
- Pegar el enlace del perfil de Google en `googleUrl`.
- Entregar el SVG definitivo del logo.
- Medir PageSpeed en vivo después de publicar.
