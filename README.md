# DevNova

**Ideas que compilan, proyectos que evolucionan.**

DevNova es el repositorio editorial del equipo para la materia **Desarrollo Asistido por Software**. Organiza proyectos, talleres y deberes como archivos académicos verificables: cada entrada declara tecnologías, fecha de publicación y acceso a su evidencia. La participación de todo el equipo se obtiene del registro global.

## Ejecutar

```bash
npm install
npm run dev
```

Desarrollo: <http://localhost:3210>

```bash
npm run build
npm start
```

La compilación genera un sitio estático en `out/`, listo para Cloudflare Pages.

## Publicar una entrega

1. Duplica [`content/PLANTILLA_ENTRADA.md`](content/PLANTILLA_ENTRADA.md) dentro de `content/entradas/`.
2. Renombra la copia con un slug único; por ejemplo, `arquitectura-hexagonal.md`. El nombre se convierte en la URL.
3. Completa el frontmatter y sustituye todos los textos guía por contenido real.
4. Añade la portada a `public/images/entradas/<slug>/` o usa una URL HTTPS pública.
5. Ejecuta `npm run build` antes de publicar.

La plantilla incluye títulos, subtítulos, párrafos, cita, tabla, código, imágenes Markdown, resultado, reflexión y referencias. Las imágenes intercaladas pueden usar una ruta local bajo `/images/entradas/`, una URL HTTPS directa o un enlace público de Google Drive; siempre requieren texto alternativo. `repo` puede ser `null`; la interfaz lo declara como pendiente. Los números de entrega se asignan por orden cronológico ascendente y todo el equipo participa automáticamente desde `data/equipo.js`.

## Estructura

```text
app/                 rutas, componentes y sistema visual
content/PLANTILLA_ENTRADA.md  plantilla editorial no publicada
content/entradas/             publicaciones Markdown
data/equipo.js       misión, visión e integrantes
lib/                 lectura, normalización y formato
public/              portadas, imágenes de las entradas y retratos
scripts/servir.mjs   servidor de la exportación estática
```

Las decisiones normativas están en [`PRODUCT.md`](PRODUCT.md) y [`DESIGN.md`](DESIGN.md).
