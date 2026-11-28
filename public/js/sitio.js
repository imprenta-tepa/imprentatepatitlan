'use strict';

/* =========================================================
   Quad Print · Imprenta Tepa — interacciones
   Sin dependencias. Menú, catálogo JSON, visor y cotización.
   ========================================================= */

const WA_NUMBER = '5213781011768';
const WA_DEFAULT = 'Hola, quiero cotizar un proyecto con Quad Print · Imprenta Tepa.';
const waLink = mensaje => 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(mensaje);
const mensajePromo = titulo => 'Hola, me interesa la promoción: ' + titulo + '. ¿Sigue vigente?';

const $ = (selector, contexto = document) => contexto.querySelector(selector);
const $$ = (selector, contexto = document) => Array.from(contexto.querySelectorAll(selector));

/* Año del pie */
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

/* ---------- Analítica sin cookies (desactivada por defecto) ----------
   Si se activa GoatCounter en index.html, cada clic de WhatsApp se
   registra como evento. Si se usa Cloudflare Web Analytics, el beacon
   cuenta la visita; el evento queda disponible por si se conecta después.
   No se carga ninguna analítica mientras el bloque siga comentado. */
function registrarEvento(nombre) {
  try {
    if (window.goatcounter && typeof window.goatcounter.count === 'function') {
      window.goatcounter.count({ path: nombre, title: nombre, event: true });
    }
  } catch {
    /* La analítica nunca debe romper la página. */
  }
  try {
    document.dispatchEvent(new CustomEvent('analitica:evento', { detail: { nombre } }));
  } catch {
    /* Navegadores antiguos sin CustomEvent. */
  }
}

document.addEventListener('click', evento => {
  const enlace = evento.target.closest('[data-wa-track]');
  if (!enlace) return;
  registrarEvento('WhatsApp: ' + (enlace.dataset.waTrack || 'enlace'));
}, true);

/* Todos los enlaces de WhatsApp se construyen desde un solo número. */
$$('[data-wa]').forEach(enlace => {
  enlace.href = waLink(enlace.dataset.message || WA_DEFAULT);
  enlace.target = '_blank';
  enlace.rel = 'noopener noreferrer';
});

/* ---------- Estado del negocio: abierto / cerrado ---------- */
const estadoNegocio = document.getElementById('estado-negocio');
const estadoTexto = document.getElementById('estado-texto');

const HORARIO = {
  0: [],
  1: [[600, 840], [960, 1200]],
  2: [[600, 840], [960, 1200]],
  3: [[600, 840], [960, 1200]],
  4: [[600, 840], [960, 1200]],
  5: [[600, 840], [960, 1200]],
  6: [[600, 840]]
};
const NOMBRE_DIA = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];

const dosDigitos = numero => String(numero).padStart(2, '0');
const aHora = minutos => dosDigitos(Math.floor(minutos / 60)) + ':' + dosDigitos(minutos % 60);

function actualizarEstado() {
  if (!estadoNegocio || !estadoTexto) return;

  const partes = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Mexico_City',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23'
  }).formatToParts(new Date());

  const dato = tipo => (partes.find(parte => parte.type === tipo) || {}).value || '';
  const dias = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  const hoy = dias[dato('weekday')];
  if (hoy === undefined) return;

  const ahora = Number(dato('hour')) * 60 + Number(dato('minute'));
  const tramosHoy = HORARIO[hoy] || [];
  const tramoAbierto = tramosHoy.find(([inicio, fin]) => ahora >= inicio && ahora < fin);

  estadoNegocio.classList.toggle('is-open', Boolean(tramoAbierto));
  estadoNegocio.classList.toggle('is-closed', !tramoAbierto);

  if (tramoAbierto) {
    estadoTexto.textContent = 'Abierto ahora · cerramos a las ' + aHora(tramoAbierto[1]);
    return;
  }

  for (let salto = 0; salto <= 7; salto++) {
    const dia = (hoy + salto) % 7;
    const tramo = (HORARIO[dia] || []).find(([inicio]) => salto > 0 || inicio > ahora);
    if (!tramo) continue;
    const cuando = salto === 0 ? 'hoy' : salto === 1 ? 'mañana' : 'el ' + NOMBRE_DIA[dia];
    estadoTexto.textContent = 'Cerrado · abrimos ' + cuando + ' a las ' + aHora(tramo[0]);
    return;
  }
}

actualizarEstado();
setInterval(actualizarEstado, 60000);

/* ---------- Menú móvil ---------- */
const toggle = document.querySelector('.nav-toggle');
const menu = document.getElementById('menu');
const menuMovil = window.matchMedia('(max-width: 960px)');

const actualizarInert = abierto => {
  if (!menu) return;
  menu.toggleAttribute('inert', menuMovil.matches && !abierto);
};

function setMenu(abierto, devolverFoco = false) {
  if (!toggle || !menu) return;
  menu.classList.toggle('is-open', abierto);
  toggle.classList.toggle('is-open', abierto);
  document.body.classList.toggle('menu-open', abierto);
  toggle.setAttribute('aria-expanded', String(abierto));
  toggle.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
  actualizarInert(abierto);
  if (!abierto && devolverFoco) toggle.focus();
}

if (toggle && menu) {
  actualizarInert(false);
  toggle.addEventListener('click', () => setMenu(!menu.classList.contains('is-open')));
  menu.querySelectorAll('a').forEach(enlace => enlace.addEventListener('click', () => setMenu(false)));

  document.addEventListener('keydown', evento => {
    if (evento.key === 'Escape' && menu.classList.contains('is-open')) setMenu(false, true);
  });

  document.addEventListener('click', evento => {
    if (!menu.classList.contains('is-open')) return;
    if (menu.contains(evento.target) || toggle.contains(evento.target)) return;
    setMenu(false);
  });

  menuMovil.addEventListener('change', () => {
    actualizarInert(menu.classList.contains('is-open'));
  });

  const escritorio = window.matchMedia('(min-width: 961px)');
  escritorio.addEventListener('change', evento => {
    if (evento.matches) setMenu(false);
  });
}

/* Sombra del header al hacer scroll */
const header = document.querySelector('.site-header');
const actualizarHeader = () => {
  if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);
};
requestAnimationFrame(actualizarHeader);
window.addEventListener('scroll', actualizarHeader, { passive: true });

/* ---------- Catálogo ---------- */
const galeria = document.getElementById('galeria');
const destacadosGrid = document.getElementById('destacados-grid');
const buscador = document.getElementById('buscar');
const filtros = document.getElementById('filtros');
const estado = document.getElementById('estado');
const verMas = document.getElementById('ver-mas');

const categoriasBase = Array.isArray(window.CATEGORIAS) ? window.CATEGORIAS : [];
const categorias = [{ id: 'todas', nombre: 'Todas' }, ...categoriasBase];

const normalizar = valor => String(valor)
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .toLowerCase()
  .replace(/[_-]+/g, ' ')
  .replace(/\s+/g, ' ')
  .trim();

const variantes = palabra => {
  const formas = [palabra];
  if (palabra.length > 4 && palabra.endsWith('s')) {
    formas.push(palabra.slice(0, -1));
    if (palabra.endsWith('es')) formas.push(palabra.slice(0, -2));
  }
  return formas;
};

const nombreCategoria = id => {
  const encontrada = categoriasBase.find(categoria => categoria.id === id);
  return encontrada ? encontrada.nombre : 'Promociones';
};

const escapar = valor => String(valor).replace(/[&<>"']/g, caracter => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
}[caracter]));

const codificarRuta = ruta => String(ruta)
  .split('/')
  .map(segmento => encodeURIComponent(segmento))
  .join('/');

const archivoDe = imagen => String(imagen).split('/').pop();

/* Los textos "TODO:" son notas internas: nunca se publican. */
const esTodo = valor => /^\s*todo\b/i.test(String(valor == null ? '' : valor));
const textoUtil = valor => {
  const texto = String(valor == null ? '' : valor).trim();
  return texto && !esTodo(texto) ? texto : '';
};

const prepararProducto = (promocion, indice) => {
  if (!promocion || typeof promocion !== 'object') return null;
  if (promocion.activa === false) return null;
  const imagen = String(promocion.imagen || '').trim();
  if (!imagen) return null;

  const id = String(promocion.id || 'promo-' + (indice + 1)).trim();
  const categoria = String(promocion.categoria || '').trim();
  const titulo = textoUtil(promocion.titulo) || 'Promoción';

  return {
    id,
    titulo,
    categoria,
    categoriaNombre: nombreCategoria(categoria),
    descripcion: textoUtil(promocion.descripcion),
    precio: textoUtil(promocion.precio),
    vigencia: textoUtil(promocion.vigencia),
    etiqueta: textoUtil(promocion.etiqueta),
    imagen,
    archivo: archivoDe(imagen),
    alt: textoUtil(promocion.alt) || 'Promoción: ' + titulo,
    etiquetas: Array.isArray(promocion.etiquetas) ? promocion.etiquetas.map(String) : [],
    destacada: promocion.destacada === true || promocion.destacado === true,
    orden: indice
  };
};

let productos = [];
let estadoCarga = 'inicial';
let categoriaActiva = 'todas';
let consulta = '';
let expandido = false;
const VISIBLES_INICIALES = 9;

const precioHTML = producto => {
  if (!producto.precio) {
    return '<p class="promo-price promo-price--pending">Precio por WhatsApp</p>';
  }
  return '<p class="promo-price promo-price--text"><span class="promo-price__amount">'
    + escapar(producto.precio) + '</span></p>';
};

const vigenciaHTML = producto => {
  if (!producto.vigencia) return '';
  return '<p class="promo-validity"><span>Vigencia:</span> ' + escapar(producto.vigencia) + '</p>';
};

const etiquetaHTML = producto => {
  if (!producto.etiqueta) return '';
  return '<span class="promo-badge">' + escapar(producto.etiqueta) + '</span>';
};

const tarjeta = producto => {
  const archivo = encodeURIComponent(producto.archivo);
  const miniaturaWebp = 'derivados/promociones/' + archivo + '-800.webp';
  const miniaturaJpg = 'derivados/promociones/' + archivo + '-800.jpg';
  const original = codificarRuta(producto.imagen);
  const mensaje = waLink(mensajePromo(producto.titulo));
  const titulo = escapar(producto.titulo);
  const alt = escapar(producto.alt);
  const descripcion = producto.descripcion
    ? '<p class="promo-desc">' + escapar(producto.descripcion) + '</p>'
    : '';
  return `
    <article class="promo-card" data-id="${escapar(producto.id)}">
      <div class="promo-media">
        <button class="promo-open" type="button" aria-label="Ampliar imagen: ${titulo}">
          <picture>
            <source type="image/webp" srcset="${miniaturaWebp}">
            <img src="${miniaturaJpg}" alt="${alt}" width="800" height="1000" loading="lazy" decoding="async" data-original="${escapar(original)}">
          </picture>
        </button>
        ${etiquetaHTML(producto)}
      </div>
      <div class="promo-body">
        <span class="promo-kicker">${escapar(producto.categoriaNombre)}</span>
        <h3 class="promo-title">${titulo}</h3>
        ${descripcion}
        ${precioHTML(producto)}
        ${vigenciaHTML(producto)}
        <div class="promo-actions">
          <button class="promo-zoom" type="button" aria-label="Ver en grande: ${titulo}">Ver en grande</button>
          <a class="promo-cta" data-wa-track="promo:${escapar(producto.id)}" href="${escapar(mensaje)}" target="_blank" rel="noopener noreferrer">Consultar por WhatsApp <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </article>`;
};

const marcarMiniaturas = contenedor => {
  if (!contenedor) return;
  contenedor.querySelectorAll('.promo-open img').forEach(imagen => {
    const marcar = () => {
      if (!imagen.naturalWidth || !imagen.naturalHeight) return;
      const proporcion = imagen.naturalWidth / imagen.naturalHeight;
      const esCuadrada = proporcion > 0.9 && proporcion < 1.1;
      const marco = imagen.closest('.promo-open');
      if (marco) marco.classList.toggle('is-square', esCuadrada);
    };
    if (imagen.complete) marcar();
    else imagen.addEventListener('load', marcar, { once: true });
  });
};

const whatsappError = 'Hola, no pude ver las promociones en su página. ¿Me pueden compartir precios y disponibilidad?';

const errorHTML = (titulo, texto) => '<div class="promo-error" role="status">'
  + '<p><strong>' + escapar(titulo) + '</strong> ' + escapar(texto) + '</p>'
  + '<a class="btn btn--dark" href="' + escapar(waLink(whatsappError)) + '" target="_blank" rel="noopener noreferrer">Escribir por WhatsApp <span aria-hidden="true">↗</span></a>'
  + '</div>';

const pintarError = () => {
  const seccion = document.getElementById('promociones');
  if (seccion) seccion.hidden = false;
  if (destacadosGrid) {
    destacadosGrid.innerHTML = errorHTML(
      'No pudimos cargar las promociones.',
      'Escríbenos por WhatsApp y te compartimos precios, medidas y existencias al momento.'
    );
  }
  if (galeria) galeria.innerHTML = '';
  if (verMas) verMas.hidden = true;
  if (filtros) filtros.innerHTML = '';
  if (estado) {
    estado.classList.add('has-action');
    estado.innerHTML = '<span class="catalog__empty-text">No pudimos cargar el catálogo. Revisa tu conexión o escríbenos por WhatsApp: te atendemos igual.</span>'
      + '<a class="btn btn--dark catalog__empty-cta" href="' + escapar(waLink(whatsappError)) + '" target="_blank" rel="noopener noreferrer">Escribir por WhatsApp <span aria-hidden="true">↗</span></a>'
      + '<button class="btn btn--line catalog__empty-cta" type="button" data-reintentar>Reintentar</button>';
  }
};

const pintarDestacados = () => {
  if (!destacadosGrid) return;
  const seccion = document.getElementById('promociones');
  if (!productos.length) {
    if (seccion) seccion.hidden = false;
    destacadosGrid.innerHTML = errorHTML(
      'Estamos actualizando las promociones.',
      'Mientras tanto, escríbenos por WhatsApp y con gusto te cotizamos.'
    );
    return;
  }
  const seleccion = productos.filter(producto => producto.destacada).slice(0, 4);
  if (!seleccion.length) {
    destacadosGrid.innerHTML = '';
    if (seccion) seccion.hidden = true;
    return;
  }
  if (seccion) seccion.hidden = false;
  destacadosGrid.innerHTML = seleccion.map(tarjeta).join('');
  marcarMiniaturas(destacadosGrid);
};

const pintarFiltros = () => {
  if (!filtros) return;
  filtros.innerHTML = categorias.map(categoria => `
    <button class="filter${categoria.id === categoriaActiva ? ' is-active' : ''}" type="button"
      data-category="${escapar(categoria.id)}" aria-pressed="${categoria.id === categoriaActiva}">
      ${escapar(categoria.nombre)}
    </button>`).join('');
};

const pintarEstadoVacio = (textoHTML, mensaje) => {
  if (!estado) return;
  estado.classList.add('has-action');
  estado.innerHTML = '<span class="catalog__empty-text">' + textoHTML + '</span>'
    + '<a class="btn btn--dark catalog__empty-cta" href="' + escapar(waLink(mensaje)) + '" target="_blank" rel="noopener noreferrer">Cotizar por WhatsApp <span aria-hidden="true">↗</span></a>';
};

const coincidencias = () => {
  const terminos = normalizar(consulta).split(' ').filter(Boolean);
  return productos.filter(producto => {
    if (categoriaActiva !== 'todas' && producto.categoria !== categoriaActiva) return false;
    if (!terminos.length) return true;
    const texto = normalizar([
      producto.titulo,
      producto.descripcion,
      producto.categoriaNombre,
      producto.etiqueta,
      producto.precio,
      producto.vigencia,
      producto.etiquetas.join(' '),
      producto.archivo
    ].join(' '));
    return terminos.every(termino => variantes(termino).some(forma => texto.includes(forma)));
  });
};

const pintarCatalogo = () => {
  if (!galeria) return;
  const resultados = coincidencias();
  const mostrandoFiltro = Boolean(normalizar(consulta)) || categoriaActiva !== 'todas';
  const visibles = expandido || mostrandoFiltro ? resultados : resultados.slice(0, VISIBLES_INICIALES);

  galeria.innerHTML = visibles.map(tarjeta).join('');
  marcarMiniaturas(galeria);

  if (estado) {
    const nombreActivo = categoriaActiva === 'todas' ? '' : nombreCategoria(categoriaActiva);
    if (!resultados.length) {
      if (normalizar(consulta)) {
        const termino = consulta.trim();
        pintarEstadoVacio(
          'No encontramos promociones para “' + escapar(termino) + '”. Prueba otra palabra o pide una cotización.',
          'Hola, busco ' + termino + ' y no lo encontré en su catálogo. ¿Lo pueden hacer?'
        );
      } else {
        const mensaje = nombreActivo
          ? 'Hola, quiero cotizar ' + nombreActivo + '. No vi promociones en su página.'
          : WA_DEFAULT;
        pintarEstadoVacio(
          (nombreActivo ? escapar(nombreActivo) + ': ' : '') + 'Aún no hay promociones en esta categoría. Te cotizamos lo que necesites.',
          mensaje
        );
      }
    } else if (mostrandoFiltro) {
      estado.classList.remove('has-action');
      const prefijo = nombreActivo ? nombreActivo + ' · ' : '';
      estado.textContent = prefijo + resultados.length + (resultados.length === 1 ? ' promoción encontrada' : ' promociones encontradas');
    } else {
      estado.classList.remove('has-action');
      estado.textContent = visibles.length + ' de ' + resultados.length + ' promociones';
    }
  }

  if (verMas) {
    const puedeAlternar = !mostrandoFiltro && resultados.length > VISIBLES_INICIALES;
    verMas.hidden = !puedeAlternar;
    verMas.setAttribute('aria-expanded', String(expandido && puedeAlternar));
    verMas.textContent = expandido ? 'Ver menos' : 'Ver todas';
  }

  revisarCtaFlotante();
};

/* ---------- Hash del catálogo: #catalogo/papeleria ---------- */
const HASH_CATALOGO = /^#catalogo(?:\/([a-z0-9-]+))?$/i;

const categoriaDesdeHash = () => {
  const coincidencia = location.hash.match(HASH_CATALOGO);
  if (!coincidencia) return null;
  const id = (coincidencia[1] || '').toLowerCase();
  if (!id) return 'todas';
  return categorias.some(categoria => categoria.id === id) ? id : null;
};

const actualizarHash = (categoria, reemplazar) => {
  const hash = categoria === 'todas' ? '#catalogo' : '#catalogo/' + categoria;
  if (location.hash === hash) return;
  try {
    if (reemplazar) history.replaceState(null, '', hash);
    else history.pushState(null, '', hash);
  } catch {
    location.hash = hash;
  }
};

const desplazarCatalogo = (enfocar = false, suave = true) => {
  const catalogo = document.getElementById('catalogo');
  const tituloCatalogo = document.getElementById('catalogo-titulo');
  const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (catalogo) catalogo.scrollIntoView({ behavior: suave && !reducido ? 'smooth' : 'auto', block: 'start' });
  if (enfocar && tituloCatalogo) tituloCatalogo.focus({ preventScroll: true });
};

const aplicarHash = (desplazar = false) => {
  const categoria = categoriaDesdeHash();
  if (!categoria) return false;
  categoriaActiva = categoria;
  consulta = '';
  expandido = false;
  if (buscador) buscador.value = '';
  pintarFiltros();
  pintarCatalogo();
  if (desplazar) desplazarCatalogo(true);
  return true;
};

/* ---------- Visor de imagen ---------- */
const visor = document.getElementById('visor');

const abrirVisor = (id, disparador) => {
  const tituloVisor = document.getElementById('visor-titulo');
  const imagen = document.getElementById('imagen-ampliada');
  const fuenteWebp = document.getElementById('visor-webp');
  const original = document.getElementById('abrir-original');
  const consultar = document.getElementById('consultar-promocion');
  const cerrar = document.getElementById('cerrar-visor');
  const producto = productos.find(item => item.id === id);
  if (!visor || !imagen || !producto) return;

  const codificado = encodeURIComponent(producto.archivo);
  const titulo = producto.titulo;

  if (tituloVisor) tituloVisor.textContent = titulo;
  if (fuenteWebp) fuenteWebp.srcset = 'derivados/promociones/' + codificado + '-1600.webp';
  imagen.src = 'derivados/promociones/' + codificado + '-1600.jpg';
  imagen.alt = 'Vista ampliada de la promoción: ' + titulo;
  imagen.dataset.original = codificarRuta(producto.imagen);
  delete imagen.dataset.fallback;
  if (original) original.href = codificarRuta(producto.imagen);
  if (consultar) {
    consultar.href = waLink(mensajePromo(titulo));
    consultar.dataset.waTrack = 'promo-modal:' + producto.id;
  }

  visor._disparador = disparador || null;
  if (!visor.open) {
    visor.showModal();
    if (cerrar) cerrar.focus();
  }
};

const conectarGaleria = contenedor => {
  if (!contenedor) return;
  contenedor.addEventListener('click', evento => {
    const disparador = evento.target.closest('.promo-open, .promo-zoom');
    if (!disparador) return;
    const tarjeta = disparador.closest('[data-id]');
    if (tarjeta) abrirVisor(tarjeta.dataset.id, disparador);
  });
};

if (visor) {
  const botonCerrarVisor = document.getElementById('cerrar-visor');

  const cerrarVisorDialogo = () => {
    const disparador = visor._disparador;
    visor._disparador = null;
    visor.close();
    if (disparador && typeof disparador.focus === 'function') {
      disparador.focus();
      setTimeout(() => disparador.focus(), 0);
    }
  };

  botonCerrarVisor?.addEventListener('click', cerrarVisorDialogo);
  visor.addEventListener('click', evento => {
    if (evento.target === visor) cerrarVisorDialogo();
  });
  visor.addEventListener('keydown', evento => {
    if (evento.key !== 'Escape') return;
    evento.preventDefault();
    cerrarVisorDialogo();
  });
  visor.addEventListener('close', () => {
    const disparador = visor._disparador;
    visor._disparador = null;
    if (disparador && typeof disparador.focus === 'function') {
      setTimeout(() => disparador.focus(), 0);
    }
  });
}

/* Si un derivado falta, la tarjeta usa la imagen original. */
document.addEventListener('error', evento => {
  const imagen = evento.target;
  if (!(imagen instanceof HTMLImageElement)) return;
  const original = imagen.dataset.original;
  if (!original || imagen.dataset.fallback === '1') return;
  imagen.dataset.fallback = '1';
  const picture = imagen.closest('picture');
  const fuente = picture ? picture.querySelector('source') : null;
  if (fuente) fuente.remove();
  imagen.src = original;
}, true);

/* ---------- Eventos del catálogo ---------- */
if (buscador) {
  buscador.addEventListener('input', () => {
    consulta = buscador.value;
    if (expandido) expandido = false;
    pintarCatalogo();
  });
}

if (verMas) {
  verMas.addEventListener('click', () => {
    expandido = !expandido;
    pintarCatalogo();
  });
}

if (filtros) {
  filtros.addEventListener('click', evento => {
    const boton = evento.target.closest('[data-category]');
    if (!boton) return;
    categoriaActiva = boton.dataset.category;
    expandido = false;
    pintarFiltros();
    pintarCatalogo();
    actualizarHash(categoriaActiva, true);
  });
}

document.addEventListener('click', evento => {
  if (evento.target.closest('[data-reintentar]')) {
    estadoCarga = 'inicial';
    cargarPromociones();
    return;
  }

  const enlace = evento.target.closest('[data-filtro]');
  if (!enlace) return;
  if (evento.metaKey || evento.ctrlKey || evento.shiftKey || evento.altKey || evento.button !== 0) return;
  const filtro = enlace.dataset.filtro;
  if (!categorias.some(categoria => categoria.id === filtro)) return;
  evento.preventDefault();
  categoriaActiva = filtro;
  consulta = '';
  expandido = false;
  if (buscador) buscador.value = '';
  pintarFiltros();
  pintarCatalogo();
  actualizarHash(filtro, false);
  desplazarCatalogo(true);
});

window.addEventListener('hashchange', () => {
  aplicarHash(false);
});

/* ---------- Mapa con carga diferida ---------- */
const mapaBoton = document.querySelector('[data-mapa]');
if (mapaBoton) {
  const MAPA_URL = 'https://www.google.com/maps?q=' + encodeURIComponent('21 de Marzo 603-B, Colonia Del Carmen, Tepatitlán de Morelos, Jalisco') + '&output=embed';
  mapaBoton.addEventListener('click', () => {
    const marco = mapaBoton.closest('[data-mapa-contenedor]');
    if (!marco) return;
    const iframe = document.createElement('iframe');
    iframe.src = MAPA_URL;
    iframe.title = 'Mapa de ubicación de Quad Print · Imprenta Tepa en Tepatitlán';
    iframe.loading = 'lazy';
    iframe.referrerPolicy = 'no-referrer-when-downgrade';
    iframe.allowFullscreen = true;
    iframe.addEventListener('load', () => iframe.focus(), { once: true });
    marco.replaceChildren(iframe);
  });
}

/* ---------- Formulario de cotización ---------- */
const formulario = document.getElementById('quoteForm');
if (formulario) {
  formulario.addEventListener('submit', evento => {
    evento.preventDefault();
    const servicio = document.getElementById('quoteService');
    const cantidad = document.getElementById('quoteQty');
    const fecha = document.getElementById('quoteDate');
    const medidas = document.getElementById('quoteSize');
    const detalles = document.getElementById('quoteDetails');
    if (!servicio || !servicio.value.trim()) {
      servicio?.focus();
      return;
    }
    if (!detalles || !detalles.value.trim()) {
      detalles?.focus();
      return;
    }

    const lineas = [
      'Hola, quiero cotizar un proyecto con Quad Print · Imprenta Tepa.',
      '',
      'Servicio: ' + servicio.value.trim()
    ];
    if (cantidad?.value.trim()) lineas.push('Cantidad: ' + cantidad.value.trim());
    if (fecha?.value.trim()) lineas.push('Fecha aproximada: ' + fecha.value.trim());
    if (medidas?.value.trim()) lineas.push('Medidas: ' + medidas.value.trim());
    if (detalles?.value.trim()) lineas.push('Detalles: ' + detalles.value.trim());
    lineas.push('', '¿Me pueden ayudar?');

    const enlace = waLink(lineas.join('\n'));
    registrarEvento('WhatsApp: formulario');
    const ventana = window.open(enlace, '_blank', 'noopener');
    if (!ventana) location.href = enlace;
  });
}

/* ---------- Fotos de servicios ---------- */
const serviciosFuente = Array.isArray(window.SERVICIOS) ? window.SERVICIOS : [];

const servicioHTML = servicio => {
  const base = String(servicio.base || '').trim();
  if (!base) return '';
  const ilustrativa = servicio.ilustrativa !== false;
  const alt = (ilustrativa ? 'Imagen ilustrativa: ' : '') + String(servicio.alt || 'Servicio de Quad Print · Imprenta Tepa.');
  return '<picture>'
    + '<source type="image/webp" srcset="derivados/servicios/' + escapar(base) + '-800.webp 800w, derivados/servicios/' + escapar(base) + '-1200.webp 1200w" sizes="(min-width: 961px) 33vw, 100vw">'
    + '<img src="derivados/servicios/' + escapar(base) + '-1200.jpg" srcset="derivados/servicios/' + escapar(base) + '-800.jpg 800w, derivados/servicios/' + escapar(base) + '-1200.jpg 1200w" sizes="(min-width: 961px) 33vw, 100vw" width="1200" height="750" loading="lazy" decoding="async" alt="' + escapar(alt) + '">'
    + '</picture>'
    + (ilustrativa ? '<span class="service-card__flag">Imagen ilustrativa</span>' : '');
};

document.querySelectorAll('.service-card__media[data-servicio]').forEach(contenedor => {
  const servicio = serviciosFuente.find(item => item.base === contenedor.dataset.servicio);
  if (!servicio) return;
  contenedor.innerHTML = servicioHTML(servicio);
  contenedor.classList.add('has-photo');
});

/* Los enlaces "Ver más" siempre llevan al catálogo ya filtrado. */
document.querySelectorAll('.service-card__link[data-filtro]').forEach(enlace => {
  enlace.setAttribute('href', '#catalogo/' + enlace.dataset.filtro);
});

/* ---------- Trabajos y testimonios reales ---------- */
const prepararConfianza = () => {
  const fuente = window.CONFIANZA || {};
  const seccionTrabajos = document.getElementById('trabajos');
  const seccionTestimonios = document.getElementById('testimonios');
  const gridTrabajos = document.getElementById('galeria-trabajos');
  const gridTestimonios = document.getElementById('testimonios-grid');
  const google = document.getElementById('google-reviews');
  if (!seccionTrabajos || !seccionTestimonios || !gridTrabajos || !gridTestimonios) return;

  const testimonios = (Array.isArray(fuente.testimonios) ? fuente.testimonios : []).filter(item =>
    item && item.activo !== false && item.placeholder !== true
    && textoUtil(item.nombre) && textoUtil(item.negocio) && textoUtil(item.texto)
  );
  const trabajos = (Array.isArray(fuente.trabajos) ? fuente.trabajos : []).filter(item =>
    item && item.activo !== false && item.placeholder !== true
    && textoUtil(item.imagen) && textoUtil(item.alt)
  );

  const mostrar = fuente.mostrar === true;
  const mostrarTrabajos = mostrar && trabajos.length >= 6;
  const mostrarTestimonios = mostrar && testimonios.length >= 3;

  if (mostrarTrabajos) {
    gridTrabajos.innerHTML = trabajos.slice(0, 9).map(trabajo => '<figure class="work">'
      + '<img src="' + escapar(codificarRuta(trabajo.imagen)) + '" alt="' + escapar(trabajo.alt) + '" width="800" height="600" loading="lazy" decoding="async">'
      + (textoUtil(trabajo.pie) ? '<figcaption>' + escapar(trabajo.pie) + '</figcaption>' : '')
      + '</figure>').join('');
    seccionTrabajos.hidden = false;
  } else {
    gridTrabajos.innerHTML = '';
    seccionTrabajos.hidden = true;
  }

  if (mostrarTestimonios) {
    gridTestimonios.innerHTML = testimonios.slice(0, 3).map(testimonio => {
      const foto = textoUtil(testimonio.foto)
        ? '<img class="testimonial__photo" src="' + escapar(codificarRuta(testimonio.foto)) + '" alt="" width="48" height="48" loading="lazy" decoding="async">'
        : '';
      return '<figure class="testimonial">'
        + '<blockquote><p>' + escapar(testimonio.texto) + '</p></blockquote>'
        + '<figcaption class="testimonial__person">' + foto
        + '<span class="testimonial__data"><strong class="testimonial__name">' + escapar(testimonio.nombre) + '</strong>'
        + '<span class="testimonial__business">' + escapar(testimonio.negocio) + '</span></span>'
        + '</figcaption></figure>';
    }).join('');
    seccionTestimonios.hidden = false;
  } else {
    gridTestimonios.innerHTML = '';
    seccionTestimonios.hidden = true;
  }

  const googleUrl = String(fuente.googleUrl || '').trim();
  const googleValido = /^https?:\/\//i.test(googleUrl);
  if (google && mostrarTestimonios && googleValido) {
    google.innerHTML = '<a class="btn btn--line" href="' + escapar(googleUrl) + '" target="_blank" rel="noopener noreferrer">Ver reseñas en Google <span aria-hidden="true">↗</span></a>';
    google.hidden = false;
  } else if (google) {
    google.innerHTML = '';
    google.hidden = true;
  }
};
prepararConfianza();

/* ---------- El botón flotante no tapa el formulario ni el pie ---------- */
const flotante = document.querySelector('.wa-float');
if (flotante && 'IntersectionObserver' in window) {
  const zonas = [
    document.getElementById('quoteForm'),
    document.querySelector('.trust-strip'),
    document.querySelector('.footer')
  ].filter(Boolean);
  const visibles = new Set();
  const observador = new IntersectionObserver(entradas => {
    entradas.forEach(entrada => {
      if (entrada.isIntersecting) visibles.add(entrada.target);
      else visibles.delete(entrada.target);
    });
    flotante.classList.toggle('is-oculto', visibles.size > 0);
  }, { rootMargin: '0px 0px 32px 0px', threshold: 0.01 });
  zonas.forEach(zona => observador.observe(zona));
}

/* Si el botón flotante queda encima de un CTA del catálogo, se oculta
   para que el botón de la tarjeta siempre se pueda tocar. */
let cuadroCta = 0;
function revisarCtaFlotante() {
  if (!flotante || cuadroCta) return;
  cuadroCta = requestAnimationFrame(() => {
    cuadroCta = 0;
    const cajaBoton = flotante.getBoundingClientRect();
    const objetivos = $$([
      '.promo-title', '.promo-price', '.promo-kicker', '.promo-desc',
      '.promo-validity', '.promo-cta', '.service-card__kicker',
      '.service-card h3', '.service-card__examples', '.service-card__link',
      '.contact__label', '.contact__item a', '.contact__item p',
      '.contact__status', '.hours', '.trust-strip__item',
      '.footer__col a', '.footer__brand p'
    ].join(','));
    const tapado = objetivos.some(elemento => {
      const caja = elemento.getBoundingClientRect();
      return caja.width > 0 && caja.height > 0
        && !(cajaBoton.right < caja.left || cajaBoton.left > caja.right
          || cajaBoton.bottom < caja.top || cajaBoton.top > caja.bottom);
    });
    flotante.classList.toggle('is-oculto-cta', tapado);
  });
}
window.addEventListener('scroll', revisarCtaFlotante, { passive: true });
window.addEventListener('resize', revisarCtaFlotante);
revisarCtaFlotante();

/* ---------- Carga del JSON de promociones ---------- */
async function cargarPromociones() {
  if (estadoCarga === 'cargando') return;
  estadoCarga = 'cargando';
  if (estado) {
    estado.classList.remove('has-action');
    estado.textContent = 'Cargando promociones…';
  }

  try {
    const respuesta = await fetch('promos.json', { cache: 'no-cache' });
    if (!respuesta.ok) throw new Error('HTTP ' + respuesta.status);
    const datos = await respuesta.json();
    if (!Array.isArray(datos)) throw new Error('promos.json debe contener una lista');

    productos = datos.map(prepararProducto).filter(Boolean);
    estadoCarga = 'ok';

    aplicarHash(false);
    pintarFiltros();
    pintarDestacados();
    pintarCatalogo();

    if (location.hash.startsWith('#catalogo/')) {
      desplazarCatalogo(false, false);
      requestAnimationFrame(() => desplazarCatalogo(false, false));
    }
  } catch (error) {
    console.error('No se pudieron cargar las promociones:', error);
    estadoCarga = 'error';
    productos = [];
    pintarError();
  }
}

conectarGaleria(destacadosGrid);
conectarGaleria(galeria);
cargarPromociones();
