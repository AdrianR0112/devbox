import Link from 'next/link';
import { notFound } from 'next/navigation';
import { obtenerEntradas, obtenerEntrada } from '@/lib/entradas';
import { ETIQUETA_TIPO, formatearFecha } from '@/lib/formato';
import { equipo } from '@/data/equipo';
import ContenidoMarkdown from '../../componentes/ContenidoMarkdown';
import {
  EtiquetaTipo,
  IconoCalendario,
  IconoFlecha,
  IconoRepo,
  PortadaEntrada,
} from '../../componentes/Piezas';

export function generateStaticParams() {
  return obtenerEntradas().map((entrada) => ({ slug: entrada.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const entrada = obtenerEntrada(slug);
  if (!entrada) return { title: 'Entrega no encontrada' };
  const descripcion = entrada.resumen || `${ETIQUETA_TIPO[entrada.tipo]} del semestre.`;
  const sitio = process.env.NEXT_PUBLIC_SITE_URL;
  const imagenOpenGraph = entrada.portada.remota
    ? entrada.portada.src
    : sitio ? new URL(entrada.portada.src, sitio).toString() : null;
  return {
    title: entrada.titulo,
    description: descripcion,
    ...(imagenOpenGraph ? {
      openGraph: {
        title: entrada.titulo,
        description: descripcion,
        images: [{ url: imagenOpenGraph, alt: entrada.portada.alt }],
      },
    } : {}),
  };
}

export default async function PaginaEntrada({ params }) {
  const { slug } = await params;
  const entrada = obtenerEntrada(slug);
  if (!entrada) notFound();

  const todas = obtenerEntradas();
  const indice = todas.findIndex((otra) => otra.slug === entrada.slug);
  const anterior = indice > 0 ? todas[indice - 1] : null;
  const siguiente = indice < todas.length - 1 ? todas[indice + 1] : null;

  return (
    <article className="entrada-detalle">
      <section className="contenedor entrada-apertura" aria-labelledby="titulo-entrada">
        <nav className="breadcrumb meta" aria-label="Ruta de la entrega">
          <Link prefetch={false} href="/entradas/">entregas</Link><span>/</span><Link prefetch={false} href={`/entradas/?tipo=${entrada.tipo}`}>{entrada.tipo}</Link><span>/</span><span aria-current="page">{entrada.slug}.md</span>
        </nav>
        <header className="entrada-hero">
          <div className="entrada-hero__principal">
            <div className="entrada-hero__etiquetas"><EtiquetaTipo tipo={entrada.tipo} />{entrada.muestra ? <span className="etiqueta-muestra">Muestra</span> : null}</div>
            <h1 id="titulo-entrada">{entrada.titulo}</h1>
            {entrada.resumen ? <p className="entrada-hero__resumen">{entrada.resumen}</p> : null}
          </div>
        </header>
        <PortadaEntrada entrada={entrada} />
      </section>

      <div className="contenedor entrada-contenido">
        {entrada.muestra ? (
          <p className="aviso-muestra"><strong>Esta publicación es una muestra.</strong> Sustituye el Markdown por la entrega real antes de presentar DevNova.</p>
        ) : null}
        <aside className="entrada-hoja" aria-label="Datos y recursos de la entrada">
          <div className="entrada-hoja__cabecera"><span className="meta">metadata.json</span><span className="meta">archivo {entrada.numero}</span></div>
          <dl>
            <div><dt><IconoCalendario /> Publicado</dt><dd>{formatearFecha(entrada.fecha)}</dd></div>
            <div><dt>Participación</dt><dd>Todo el equipo · {equipo.length}</dd></div>
          </dl>
          {entrada.tecnologias.length > 0 ? (
            <div className="entrada-hoja__tecnologias">
              <span className="meta">Tecnologías</span>
              <ul className="tecnologias" aria-label="Tecnologías">{entrada.tecnologias.map((tecnologia) => <li key={tecnologia}>{tecnologia}</li>)}</ul>
            </div>
          ) : null}
          {entrada.repo ? (
            <a className="boton boton--primario" href={entrada.repo} target="_blank" rel="noreferrer noopener">
              <IconoRepo /> Ver repositorio<span className="solo-lectores"> (abre una pestaña nueva)</span>
            </a>
          ) : <p className="recurso-pendiente">Repositorio pendiente de enlazar.</p>}
        </aside>
        <section className="entrada-lectura" aria-label="Contenido de la entrada">
          <div className="entrada-lectura__ruta meta">README / {entrada.slug}</div>
          <ContenidoMarkdown html={entrada.cuerpo} slug={entrada.slug} />
        </section>
      </div>

      <nav className="contenedor entrada-vecinos" aria-label="Entregas contiguas">
        {anterior ? (
          <Link prefetch={false} href={`/entradas/${anterior.slug}/`}>
            <span className="meta"><IconoFlecha direccion="izquierda" /> Archivo anterior</span>
            <strong>{anterior.titulo}</strong>
          </Link>
        ) : <span />}
        {siguiente ? (
          <Link prefetch={false} href={`/entradas/${siguiente.slug}/`} className="entrada-vecinos__siguiente">
            <span className="meta">Archivo siguiente <IconoFlecha /></span>
            <strong>{siguiente.titulo}</strong>
          </Link>
        ) : <span />}
      </nav>
    </article>
  );
}
