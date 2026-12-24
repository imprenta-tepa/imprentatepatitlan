import { mkdir, readdir, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const IMG_RE = /\.(jpe?g|png|webp|avif)$/i;

async function listarCarpeta(urlCarpeta) {
  try {
    const entradas = await readdir(urlCarpeta, { withFileTypes: true });
    return entradas
      .filter((e) => e.isFile() && IMG_RE.test(e.name))
      .map((e) => e.name)
      .sort((a, b) => a.localeCompare(b, 'es', { numeric: true }));
  } catch {
    return [];
  }
}

export async function listarMedia() {
  const banner = await listarCarpeta(new URL('../public/banner-mes/', import.meta.url));
  const promos = await listarCarpeta(new URL('../public/promos-mes/', import.meta.url));
  return { banner, promos };
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const dataDir = new URL('../public/data/', import.meta.url);
  await mkdir(dataDir, { recursive: true });
  const resultado = await listarMedia();
  await writeFile(new URL('media-mes.json', dataDir), JSON.stringify(resultado, null, 2));
  console.log(`media-mes.json generado: ${resultado.banner.length} banner(s), ${resultado.promos.length} promo(s).`);
}
