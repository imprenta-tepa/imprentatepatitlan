# Plan de Rediseño Editorial y Comercial — Quad Print · Imprenta Tepa

**Carpeta:** `01-QUAD-PRINT-imprenta/03-NUEVA-WEB-MODERNA_2026-12/`  
**Dominio:** `https://imprentatepa.com/`  
**Alojamiento:** GitHub Pages (`.github/workflows/pages.yml` publicando únicamente `public/`).  
**Estrategia de marcas:** Ver también `PLAN-MARCAS-QUAD-PRINT-Y-IT-IMPRENTA.md` (**Quad Print** local físico + **IT Imprenta** ventas web).

---

## 1. Datos confirmados (NO modificar domicilios ni contacto)

- **Marca principal:** Quad Print · Imprenta Tepa (local físico)
- **Empresa hermana:** IT Imprenta (`public/LOGOS/it-imprenta.svg`, canal de ventas web del mismo taller)
- **Domicilio:** `21 de Marzo 603-B, Col. Del Carmen, C.P. 47690, Tepatitlán de Morelos, Jalisco`
- **WhatsApp (cotizaciones y archivos):** `378 101 1768` (`https://wa.me/5213781011768`)
- **Teléfono (llamadas):** `378 109 7423` (`tel:+523781097423`)
- **Correo:** `imprentatepa@gmail.com`
- **Horario:** Lunes a viernes 10:00–14:00 y 16:00–20:00 · Sábado 10:00–14:00 · Domingo solo con cita previa

---

## 2. Dirección de Arte (Editorial de Imprenta Real)

**Prohibido:** tarjetas idénticas en cuadrícula aburrida, sombras exageradas, estética de startup SaaS, relleno corporativo e íconos sin sentido.

- **Paleta papel y tinta:**
  - Papel principal: `#FAF8F4`
  - Papel alterno (pliegos): `#F1ECE4`
  - Tinta principal (K): `#121210`
  - Tinta secundaria: `#4D4A45`
  - Filetes/reglas finas: `1px solid rgba(18, 18, 16, 0.14)`
  - Acentos CMYK sobrios: Cian `#008CC9`, Magenta `#D4006E`, Amarillo `#E8B900` (solo en marcas de registro, numeración editorial y micro-etiquetas).
  - WhatsApp: `#16A34A` / `#15803D`.
- **Tipografía (local, sin dependencias externas):**
  - `Manrope` y `DM Sans` desde `public/fonts/`.
  - Titulares grandes con tracking cerrado (`-0.03em`), `tabular-nums` en teléfonos, códigos postales e índices (`01`–`06`), y micro-etiquetas estilo ficha técnica de imprenta.
- **Hero asimétrico editorial:**
  - Línea superior con ubicación real y marca de registro.
  - Titular directo que comunica en 3 segundos qué hacemos, dónde estamos y cómo cotizar por WhatsApp.
  - Composición fotográfica con imágenes reales del taller (`public/img/02-gran-formato-1200.webp` y detalle secundario).
  - Ficha técnica horizontal con filetes (sin burbujas flotantes).
- **Ritmo de portada:**
  1. Topbar + filete CMYK (3px) + Header limpio.
  2. Hero asimétrico editorial.
  3. **Banner del mes** (`public/banner-mes/`) — se oculta limpiamente si está vacío.
  4. **Carrusel 1:1 de promociones del mes** (`public/promos-mes/`) en bloque contrastado con scroll táctil y flechas.
  5. **Índice editorial de especialidades** (no cuadrícula idéntica 3×2): bloques destacados horizontales (`01`, `02`) + listado editorial con fotografía y filetes (`03`–`06`).
  6. **Bloque "Ven al taller"** con foto real de la fachada (`img/foto-local-960.webp`), horarios y mapa.
  7. **Módulo unificado de Empresas Hermanas** (**Quad Print** + **IT Imprenta**).
  8. **Footer en tinta negra (`#121210`)** con datos completos y navegación clara.

---

## 3. Assets rescatados de `PAGINA-GEMINI_marzo-2026/`

Se copian únicamente imágenes ligeras y útiles (se **ignoran** `desuso/`, los PNG gigantes sin optimizar de 2–3 MB, y los registros de prueba o precios viejos de `base_datos.js`). **No se altera ningún domicilio ni dato de contacto.**

| Subpágina | Imágenes actuales que se conservan | Imágenes rescatadas de `PAGINA-GEMINI_marzo-2026/img/` |
| :--- | :--- | :--- |
| **`gran-formato.html`** | `lona_pizzeria_v2.jpg`, `toldo_publicitario_v2.jpg`, `banners_rollerup_itprint_1773983715203_mockup.jpg`, `vinil_microperforado_mockup.png` | `bandera_publicitaria_v2.jpg`, `base_arana_x_v2.jpg`, `caballete_publicitario.jpg`, `rotulacion_vehiculo_mockup.png`, `iman_vehiculo_v4.png`, `letrero_coroplast_v2.png`, `trovicel_pvc_v2.png`, `letras_3d_mockup.png`, `letrero_circular_mockup.png`, `senaletica_evacuacion_v2.jpg`, `vinil_recorte_1773987103595_mockup.jpg` |
| **`offset-papeleria.html`** | `tarjetas_presentacion_1773986975509_mockup.jpg`, `volantes_mediacarta_v2.png`, `notas_venta_v3.jpg`, `folders_corporativos_mockup.png` | `volantes_basicos.png`, `tarjetas_frente.png`, `notas_medicas_v3.jpg`, `sellos_goma_1773987022869_mockup.jpg`, `sellos_madera.jpg`, `etiquetas_rollo_1773987037349_mockup.jpg`, `stickers_troquelados.png`, `cajas_carton_1773987052092_mockup.jpg`, `menu_restaurante.jpg`, `tarjeta_lealtad.png`, `tarjetas_rasca_mockup.png` |
| **`invitaciones.html`** | `invitaciones_sociales.jpg`, `invitacion_laser_v2.png`, `boletos_rifa_v2.jpg`, `reconocimiento_opalina_v2.jpg` | `reconocimiento_madera_v3.jpg`, `dulces_personalizados_v2.jpg`, `liston_impreso_v2.png` |
| **`promocionales.html`** | `playera_personalizada_1773987085955_mockup.jpg`, `serigrafia_textil_mockup.png`, `bolsa_ecologica_v3.png`, `termo_laser_1773987504419_mockup.jpg`, `boligrafo_laser_v3.png` | `bordado_corporativo_1773987517065_mockup.jpg`, `bata_medica_v2.png`, `mandil_personalizado_v2.png`, `lanyard_mockup.png`, `credenciales_pvc_mockup.png`, `bolsa_boutique_mockup.png`, `bolsa_kraft_v2.png`, `vasos_cafeteros.png`, `vasos_tumbler.png`, `fotoboton_pines_v2.png`, `iman_refrigerador_v2.png`, `calendarios_2026_mockup.png` |
| **`regalos-personalizados.html`** | `tazas_personalizadas_v2.png`, `cojin_personalizado_v2.jpg`, `tequilero_v2.jpg`, `cuadros_canvas_1773987115630_mockup.jpg` | `taza_magica_mockup.png`, `mouse_pad_v2.jpg`, `rompecabezas.jpg`, `manta_afelpada_v2.png` |
| **`ubicacion.html`** | `img/foto-local-960.webp` | Sin cambios de domicilio ni fotos de local |

De `base_datos.js` únicamente se toman nombres claros y descripciones breves para mejorar el texto editorial de cada producto (sin precios viejos; los precios vigentes permanecen en las imágenes de `public/promos-mes/`).

---

## 4. Fases de ejecución

1. **Fase 1 — Rescate de assets**
   - Copiar las imágenes seleccionadas de `PAGINA-GEMINI_marzo-2026/img/` hacia `public/img/servicios/`.
2. **Fase 2 — Sistema visual y lógica base**
   - Reescribir `public/css/estilos.css` (paleta papel/tinta/CMYK sobrio, filetes, numeración editorial, responsive).
   - Refinar `public/js/app.js` manteniendo intacta la lectura automática de `public/data/media-mes.json` (`banner-mes/` y `promos-mes/`).
3. **Fase 3 — Portada, 6 subpáginas y `404.html`**
   - Rediseñar `index.html`, `gran-formato.html`, `offset-papeleria.html`, `invitaciones.html`, `promocionales.html`, `regalos-personalizados.html`, `ubicacion.html` y `404.html`.
   - Mantener HTML semántico real (sin "Cargando..."), `canonical`, Open Graph y `JSON-LD` (`LocalBusiness` / `BreadcrumbList`) apuntando a `https://imprentatepa.com/`.
4. **Fase 4 — Verificación técnica y visual**
   - Ejecutar `node scripts/listar-media.mjs` para comprobar que `public/data/media-mes.json` se genera correctamente.
   - Revisar `sitemap.xml`, `robots.txt` y `.github/workflows/pages.yml` (sin romper el despliegue).
   - Probar en servidor local (`servidor-local.mjs`) en **escritorio (1280px+)** y **móvil (390px)** verificando imágenes, menú móvil, carrusel 1:1, banner del mes y enlaces de WhatsApp.
