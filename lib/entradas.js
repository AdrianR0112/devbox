import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { marked, Renderer } from 'marked';
import { equipo } from '@/data/equipo';
import { TIPOS } from './formato';

const DIRECTORIO = path.join(process.cwd(), 'content', 'entradas');
const DIRECTORIO_PUBLICO = path.join(process.cwd(), 'public');
const DIRECTORIO_PORTADAS = path.join(DIRECTORIO_PUBLICO, 'images', 'entradas');
const AUTORES_DEL_EQUIPO = equipo.map((integrante) => integrante.nombre);
const PORTADA_GENERICA = '/images/entradas/portada-generica.svg';
const EXTENSIONES_IMAGEN = new Set(['.png', '.jpg', '.jpeg', '.webp', '.avif', '.gif', '.svg']);

function escaparHtml(valor) {
  return valor
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

const renderizadorMarkdown = new Renderer();
renderizadorMarkdown.code = ({ text, lang }) => {
  const lenguaje = (lang ?? '').trim().split(/\s+/)[0].replace(/[^a-zA-Z0-9_+#.-]/g, '') || 'texto';
  return `<figure class="bloque-codigo"><figcaption><span>${escaparHtml(lenguaje)}</span><button type="button" data-copiar-codigo>Copiar código</button></figcaption><pre tabindex="0"><code class="language-${escaparHtml(lenguaje)}">${escaparHtml(text)}</code></pre></figure>\n`;
};
const renderizarTabla = renderizadorMarkdown.table.bind(renderizadorMarkdown);
renderizadorMarkdown.table = (token) => (
  `<div class="tabla-scroll" role="region" aria-label="Tabla con desplazamiento horizontal" tabindex="0">${renderizarTabla(token)}</div>\n`
);
renderizadorMarkdown.image = ({ href, title, text }) => {
  const alt = typeof text === 'string' ? text.trim() : '';
  if (!alt) {
    throw new Error('Una imagen insertada en el contenido Markdown necesita texto alternativo entre corchetes.');
  }

  const imagen = normalizarPortada(href, alt, 'Una imagen insertada en el contenido Markdown');
  const atributoTitulo = typeof title === 'string' && title.trim()
    ? ` title="${escaparHtml(title.trim())}"`
    : '';

  return `<img src="${escaparHtml(imagen.src)}" alt="${escaparHtml(alt)}"${atributoTitulo} loading="lazy" decoding="async">`;
};

function normalizarUrlDrive(url, contexto) {
  const coincidenciaRuta = url.pathname.match(/\/file\/d\/([^/]+)/);
  const id = coincidenciaRuta?.[1] ?? url.searchParams.get('id');
  if (!id || !/^[a-zA-Z0-9_-]+$/.test(id)) {
    throw new Error(`${contexto} usa Google Drive, pero no contiene un identificador de archivo válido.`);
  }

  const directa = new URL('https://drive.google.com/uc');
  directa.searchParams.set('export', 'view');
  directa.searchParams.set('id', id);
  return directa.toString();
}

function normalizarPortada(valor, altValor, contexto) {
  const src = typeof valor === 'string' ? valor.trim() : '';
  const alt = typeof altValor === 'string' ? altValor.trim() : '';

  if (!src) {
    throw new Error(`${contexto} debe ser una ruta local o una URL HTTPS escrita como texto.`);
  }
  if (!alt) {
    throw new Error(`${contexto} necesita un texto alternativo no vacío en "portadaAlt".`);
  }

  if (src.startsWith('/')) {
    if (!src.startsWith('/images/entradas/')) {
      throw new Error(`${contexto} debe estar dentro de "/images/entradas/".`);
    }
    if (src.includes('?') || src.includes('#')) {
      throw new Error(`${contexto} no puede incluir parámetros ni fragmentos en una ruta local.`);
    }

    let rutaRelativa;
    try {
      rutaRelativa = decodeURIComponent(src.slice(1));
    } catch {
      throw new Error(`${contexto} contiene una ruta local mal codificada.`);
    }

    const rutaAbsoluta = path.resolve(DIRECTORIO_PUBLICO, rutaRelativa);
    const limitePortadas = `${path.resolve(DIRECTORIO_PORTADAS)}${path.sep}`;
    if (!rutaAbsoluta.startsWith(limitePortadas)) {
      throw new Error(`${contexto} intenta salir del directorio permitido "public/images/entradas".`);
    }

    const extension = path.extname(rutaAbsoluta).toLowerCase();
    if (!EXTENSIONES_IMAGEN.has(extension)) {
      throw new Error(`${contexto} usa una extensión no admitida: "${extension || 'sin extensión'}".`);
    }
    if (!fs.existsSync(rutaAbsoluta) || !fs.statSync(rutaAbsoluta).isFile()) {
      throw new Error(`${contexto} apunta a un archivo inexistente: "${src}".`);
    }

    return { src, alt, generica: false, remota: false };
  }

  let url;
  try {
    url = new URL(src);
  } catch {
    throw new Error(`${contexto} no contiene una URL válida: "${src}".`);
  }
  if (url.protocol !== 'https:') {
    throw new Error(`${contexto} debe usar HTTPS; se recibió "${url.protocol}".`);
  }

  const esDrive = url.hostname === 'drive.google.com';
  return {
    src: esDrive ? normalizarUrlDrive(url, contexto) : url.toString(),
    alt,
    generica: false,
    remota: true,
  };
}

function leerArchivos() {
  if (!fs.existsSync(DIRECTORIO)) return [];
  return fs.readdirSync(DIRECTORIO).filter((nombre) => nombre.endsWith('.md'));
}

/**
 * El número de entrega es la posición cronológica ascendente: la primera
 * entrega del semestre es la 01 y ahí se queda. Publicar algo nuevo nunca
 * renumera lo anterior, para que el docente pueda citar "la entrega 07"
 * y siga significando lo mismo en diciembre.
 */
export function obtenerEntradas() {
  const entradas = leerArchivos().map((nombre) => {
    const crudo = fs.readFileSync(path.join(DIRECTORIO, nombre), 'utf8');
    const { data, content } = matter(crudo);
    const slug = nombre.replace(/\.md$/, '');
    if (!data.fecha || Number.isNaN(new Date(data.fecha).getTime())) {
      throw new Error(`La entrada "${nombre}" necesita una fecha de publicación válida en el campo "fecha".`);
    }
    const muestra = data.muestra === true;
    let portada;
    if (data.portada !== undefined || data.portadaAlt !== undefined) {
      portada = normalizarPortada(data.portada, data.portadaAlt, `La portada de "${nombre}"`);
    } else if (muestra) {
      portada = normalizarPortada(
        PORTADA_GENERICA,
        `Portada temporal de DevNova para ${data.titulo ?? slug}`,
        `La portada genérica de "${nombre}"`,
      );
      portada.generica = true;
    } else {
      throw new Error(`La entrada real "${nombre}" necesita "portada" y "portadaAlt".`);
    }

    if (data.capturas !== undefined) {
      throw new Error(`La entrada "${nombre}" todavía usa "capturas"; ahora solo se admite una portada.`);
    }
    if (data.imagenes !== undefined) {
      throw new Error(`La entrada "${nombre}" todavía usa "imagenes"; elimina ese campo porque ahora solo se admite una portada.`);
    }

    return {
      slug,
      titulo: data.titulo ?? slug,
      tipo: TIPOS.includes(data.tipo) ? data.tipo : 'deber',
      fecha: new Date(data.fecha).toISOString().slice(0, 10),
      proyecto: data.proyecto ?? null,
      commit: data.commit ?? null,
      rama: data.rama ?? null,
      autores: AUTORES_DEL_EQUIPO,
      repo: data.repo ?? null,
      portada,
      tecnologias: Array.isArray(data.tecnologias) ? data.tecnologias : [],
      resumen: data.resumen ?? '',
      destacada: data.destacada === true,
      muestra,
      cuerpo: marked.parse(content.trim(), { gfm: true, renderer: renderizadorMarkdown }),
      cuerpoTexto: content.trim(),
    };
  });

  const ascendente = entradas.sort((a, b) => {
    if (a.fecha && b.fecha && a.fecha !== b.fecha) return a.fecha < b.fecha ? -1 : 1;
    return a.slug < b.slug ? -1 : 1;
  });

  return ascendente.map((entrada, indice) => ({
    ...entrada,
    numero: String(indice + 1).padStart(2, '0'),
  }));
}

/** Lo más nuevo primero: el orden en que se lee el sitio. */
export function obtenerEntradasRecientes() {
  return [...obtenerEntradas()].reverse();
}

export function obtenerEntrada(slug) {
  return obtenerEntradas().find((entrada) => entrada.slug === slug) ?? null;
}
