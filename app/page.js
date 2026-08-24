import Link from 'next/link';
import { obtenerEntradasRecientes } from '@/lib/entradas';
import { contarPorTipo, formatearFecha } from '@/lib/formato';
import { curso, equipo } from '@/data/equipo';
import {
  EtiquetaTipo,
  FilaArchivo,
  IconoCheck,
  IconoFlecha,
  IconoRepo,
  IconoTerminal,
  VentanaDevNova,
} from './componentes/Piezas';

export default function Inicio() {
  const entradas = obtenerEntradasRecientes();
  const destacada = entradas.find((entrada) => entrada.destacada) ?? entradas[0] ?? null;
  const cuentas = contarPorTipo(entradas);
  const recientes = entradas.filter((entrada) => entrada.slug !== destacada?.slug).slice(0, 4);

  return (
    <>
      <section className="hero-devnova contenedor" aria-labelledby="titulo-devnova">
        <h1 id="titulo-devnova" className="hero-devnova__titulo">DevNova</h1>

        <div className="hero-devnova__escena">
          <div className="hero-terminal" aria-label="Resumen del repositorio">
            <div className="hero-terminal__barra"><span /><span>overview.sh</span><IconoTerminal /></div>
            <p><span>$</span> devnova --status</p>
            <p><b>{entradas.length}</b> archivos indexados</p>
            <p><b>{cuentas.proyecto}</b> proyectos · <b>{cuentas.taller}</b> talleres · <b>{cuentas.deber}</b> deberes</p>
            <p className="hero-terminal__ok"><IconoCheck /> contenido versionado</p>
          </div>

          <div className="repo-folder">
            <div className="repo-folder__pestanas" aria-label="Etapas del flujo de desarrollo">
              <span>planificar</span>
              <span>construir</span>
              <span>verificar</span>
            </div>
            <div className="repo-folder__cuerpo">
              <div className="repo-folder__ruta meta">devnova / desarrollo-asistido-por-software.md</div>
              <div className="repo-folder__contenido">
                <div>
                  <span className="repo-folder__etiqueta meta"><IconoRepo /> Repositorio académico</span>
                  <h2 className="repo-folder__titulo" aria-label="Desarrollo asistido por Software">
                    <span aria-hidden="true">Desarrollo asistido</span>
                    <span aria-hidden="true">por Software</span>
                  </h2>
                  <p>Documentamos métodos, herramientas y decisiones que apoyan el análisis, diseño, construcción, prueba y evolución del software.</p>
                </div>
                <div className="repo-folder__acciones">
                  <Link prefetch={false} className="boton boton--papel" href="/entradas/">
                    Explorar entregas <IconoFlecha />
                  </Link>
                  <Link prefetch={false} className="enlace-tecnico" href="/nosotros/">
                    Conocer al equipo
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {destacada ? (
            <aside className="hero-publicacion" aria-label="Publicación de la entrada destacada">
              <div className="hero-publicacion__cabecera"><span>Última Publicación</span><span className="hero-publicacion__senal" aria-hidden="true" /></div>
              <time dateTime={destacada.fecha}>{formatearFecha(destacada.fecha)}</time>
              <dl>
                <div><dt>Archivo</dt><dd>{destacada.numero}</dd></div>
                <div><dt>Equipo</dt><dd>{equipo.length} integrantes</dd></div>
              </dl>
            </aside>
          ) : null}
        </div>

        <div className="hero-devnova__pie">
          <p className="hero-devnova__lema">Ideas que compilan,<br />proyectos que evolucionan.</p>
          <p className="hero-devnova__descripcion">{curso.descripcion}</p>
        </div>
      </section>

      <section className="seccion seccion--azul" aria-labelledby="titulo-proposito">
        <div className="contenedor destacada-editorial">
          <div className="destacada-editorial__texto">
            <h2 id="titulo-proposito">Del problema al<br /> software verificable.</h2>
            <p className="meta destacada-editorial__archivo">Desarrollo asistido por software</p>
            <p>DevNova reúne cómo analizamos, diseñamos, construimos y comprobamos soluciones con apoyo de herramientas técnicas. Cada publicación transforma decisiones, código y resultados en evidencia consultable.</p>
            <div className="acciones">
              <Link prefetch={false} className="boton boton--carbon" href="/entradas/">
                Explorar entregas <IconoFlecha />
              </Link>
              <Link prefetch={false} className="boton boton--linea-clara" href="/nosotros/">
                Conocer al equipo <IconoFlecha />
              </Link>
            </div>
          </div>
          <VentanaDevNova />
        </div>
      </section>

      <section className="contenedor seccion colecciones" aria-labelledby="titulo-colecciones">
        <div className="seccion-cabecera">
          <h2 id="titulo-colecciones">Tres formas de construir.</h2>
          <p>Proyectos que evolucionan, talleres que prueban y deberes que documentan lo aprendido.</p>
        </div>
        <div className="colecciones__pestanas">
          {[
            ['proyecto', 'Proyectos', 'Sistemas construidos por etapas y entregas de mayor alcance.'],
            ['taller', 'Talleres', 'Práctica guiada, herramientas y experimentos verificables.'],
            ['deber', 'Deberes', 'Análisis, decisiones y fundamentos documentados.'],
          ].map(([tipo, titulo, descripcion]) => (
            <Link prefetch={false} key={tipo} href={`/entradas/?tipo=${tipo}`} className="coleccion" data-tipo={tipo}>
              <span className="coleccion__cuenta meta">{String(cuentas[tipo]).padStart(2, '0')} archivos</span>
              <EtiquetaTipo tipo={tipo} />
              <h3>{titulo}</h3>
              <p>{descripcion}</p>
              <span className="coleccion__accion">Abrir carpeta <IconoFlecha /></span>
            </Link>
          ))}
        </div>
      </section>

      {recientes.length > 0 ? (
        <section className="contenedor seccion archivos-recientes" aria-labelledby="titulo-recientes">
          <div className="seccion-cabecera seccion-cabecera--fila">
            <h2 id="titulo-recientes">Actividad reciente</h2>
            <Link prefetch={false} className="enlace-editorial" href="/entradas/">Ver todas las entregas <IconoFlecha /></Link>
          </div>
          <div className="lista-archivos">
            {recientes.map((entrada) => <FilaArchivo key={entrada.slug} entrada={entrada} />)}
          </div>
        </section>
      ) : null}

      <section className="contenedor seccion equipo-cta">
        <div className="equipo-cta__terminal">
          <span className="meta">contributors.json</span>
          <p><span>6</span> personas,<br />un repositorio común.</p>
        </div>
        <div className="equipo-cta__texto">
          <h2>Aprender también es dejar rastro.</h2>
          <p>Todo el equipo participa en cada entrada; las decisiones y la evidencia quedan reunidas en un mismo archivo.</p>
          <Link prefetch={false} className="boton boton--primario" href="/nosotros/">Conocer al equipo <IconoFlecha /></Link>
        </div>
      </section>
    </>
  );
}
