const WA_NUM = '5213781011768';
const PROMOS_INICIALES = 6;

function buildWaUrl(msg) {
  return `https://wa.me/${WA_NUM}?text=${encodeURIComponent(msg)}`;
}

function wireWhatsAppLinks() {
  document.querySelectorAll('[data-wa]').forEach((el) => {
    const msg =
      el.getAttribute('data-message') ||
      'Hola, quiero cotizar un trabajo en Quad Print, Imprenta en Tepatitlán, Jalisco.';
    el.setAttribute('href', buildWaUrl(msg));
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noopener');
  });
}

function setupMobileMenu() {
  const btn = document.getElementById('menu-toggle');
  const nav = document.getElementById('nav-principal');
  if (!btn || !nav) return;

  const closeMenu = () => {
    nav.classList.remove('is-open');
    btn.setAttribute('aria-expanded', 'false');
  };

  btn.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    btn.setAttribute('aria-expanded', String(open));
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape') closeMenu();
  });
}

function limpiarNombreArchivo(nombre) {
  const base = nombre
    .replace(/\.[^.]+$/, '')
    .replace(/^\d+[\s._-]*/, '')
    .replace(/[_-]+/g, ' ')
    .trim();

  const ajustes = {
    'Tarjetas 1000 · 2 lados mate': '1,000 tarjetas · ambos lados · mate',
    'Tarjetas 1000 · 2 lados brillante': '1,000 tarjetas · ambos lados · brillante',
    'Tarjetas 1000 · frente': '1,000 tarjetas · un lado',
    'Tarjetas 100 · 1 lado': '100 tarjetas · un lado',
    'Tarjetas 100 · 2 lados': '100 tarjetas · ambos lados',
    'Sellos varios': 'Sellos personalizados',
    'Pañalero 2026': 'Pañalero personalizado',
  };

  return ajustes[base] || base;
}

function updateCarouselButtons() {
  const track = document.getElementById('promos-track');
  const prev = document.getElementById('promo-prev');
  const next = document.getElementById('promo-next');
  if (!track || !prev || !next) return;

  const maxScroll = track.scrollWidth - track.clientWidth;
  prev.disabled = track.scrollLeft <= 2;
  next.disabled = maxScroll <= 2 || track.scrollLeft >= maxScroll - 2;
}

function crearTarjetaPromo(archivo) {
  const titulo = limpiarNombreArchivo(archivo) || 'Promoción Quad Print';
  const card = document.createElement('article');
  card.className = 'promo-card';

  const media = document.createElement('div');
  media.className = 'promo-card__media';
  const img = document.createElement('img');
  img.src = `promos-mes/${encodeURIComponent(archivo)}`;
  img.alt = `${titulo} — Quad Print, Imprenta en Tepatitlán, Jalisco`;
  img.loading = 'lazy';
  img.decoding = 'async';
  media.appendChild(img);

  const foot = document.createElement('div');
  foot.className = 'promo-card__foot';

  const h3 = document.createElement('h3');
  h3.className = 'promo-card__title';
  h3.textContent = titulo;

  const btn = document.createElement('a');
  btn.className = 'btn btn--wa btn--sm';
  btn.href = buildWaUrl(
    `Hola, me interesa la promoción "${titulo}" que vi en imprentatepa.com (Quad Print, Tepatitlán, Jalisco).`
  );
  btn.target = '_blank';
  btn.rel = 'noopener';
  btn.textContent = 'Cotizar esta promo';

  foot.append(h3, btn);
  card.append(media, foot);
  return card;
}

async function cargarMediaMensual() {
  const secBanner = document.getElementById('seccion-banner');
  const bannerBox = document.getElementById('banner-mes-box');
  const secPromos = document.getElementById('seccion-promos');
  const promosTrack = document.getElementById('promos-track');
  const btnMore = document.getElementById('promos-toggle');
  const controls = document.querySelector('.carousel-controls');
  if (!secBanner && !secPromos) return;

  try {
    const res = await fetch('data/media-mes.json', { cache: 'no-store' });
    if (!res.ok) throw new Error('Sin índice de media');
    const data = await res.json();

    if (secBanner && bannerBox) {
      const banners = Array.isArray(data.banner) ? data.banner : [];
      if (banners.length > 0) {
        const archivo = banners[0];
        const nombreLimpio = limpiarNombreArchivo(archivo);
        const esGenerico = /^banner\s*mes$/i.test(nombreLimpio);
        const img = document.createElement('img');
        img.src = `banner-mes/${encodeURIComponent(archivo)}`;
        img.alt = esGenerico
          ? 'Promoción destacada en Quad Print, Imprenta en Tepatitlán, Jalisco'
          : `Promoción destacada: ${nombreLimpio} — Quad Print, Tepatitlán, Jalisco`;
        img.loading = 'eager';
        img.decoding = 'async';
        bannerBox.innerHTML = '';
        bannerBox.appendChild(img);
        secBanner.classList.remove('is-hidden');
      } else {
        secBanner.classList.add('is-hidden');
      }
    }

    if (secPromos && promosTrack) {
      const promos = Array.isArray(data.promos) ? data.promos : [];
      if (promos.length > 0) {
        let expandido = false;

        const renderPromos = () => {
          promosTrack.innerHTML = '';
          const lista = expandido ? promos : promos.slice(0, PROMOS_INICIALES);
          lista.forEach((archivo) => promosTrack.appendChild(crearTarjetaPromo(archivo)));
          promosTrack.classList.toggle('is-expanded', expandido);
          if (controls) controls.classList.toggle('is-hidden', expandido);
          if (btnMore) {
            if (promos.length > PROMOS_INICIALES) {
              btnMore.parentElement.classList.remove('is-hidden');
              btnMore.textContent = expandido
                ? 'Mostrar menos'
                : `Ver todas las promociones (${promos.length})`;
              btnMore.setAttribute('aria-expanded', String(expandido));
            } else {
              btnMore.parentElement.classList.add('is-hidden');
            }
          }
          requestAnimationFrame(updateCarouselButtons);
        };

        renderPromos();

        if (btnMore && promos.length > PROMOS_INICIALES) {
          btnMore.addEventListener('click', () => {
            expandido = !expandido;
            renderPromos();
            if (!expandido) {
              promosTrack.scrollLeft = 0;
              secPromos.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          });
        }

        secPromos.classList.remove('is-hidden');
      } else {
        secPromos.classList.add('is-hidden');
      }
    }
  } catch {
    if (secBanner) secBanner.classList.add('is-hidden');
    if (secPromos) secPromos.classList.add('is-hidden');
  }
}

function setupCarouselControls() {
  const track = document.getElementById('promos-track');
  const prev = document.getElementById('promo-prev');
  const next = document.getElementById('promo-next');
  if (!track || !prev || !next) return;

  const paso = () => Math.max(260, Math.round(track.clientWidth * 0.78));
  prev.addEventListener('click', () =>
    track.scrollBy({ left: -paso(), behavior: 'smooth' })
  );
  next.addEventListener('click', () =>
    track.scrollBy({ left: paso(), behavior: 'smooth' })
  );
  track.addEventListener('scroll', updateCarouselButtons, { passive: true });
  window.addEventListener('resize', updateCarouselButtons, { passive: true });
}

document.addEventListener('DOMContentLoaded', () => {
  wireWhatsAppLinks();
  setupMobileMenu();
  cargarMediaMensual();
  setupCarouselControls();
});
