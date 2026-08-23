import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const entradas = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/entradas' }),
  schema: z.object({
    titulo: z.string(),
    tipo: z.enum(['Deber', 'Taller', 'Proyecto']),
    materia: z.string(),
    fecha: z.coerce.date(),
    autores: z.array(z.string()).nonempty(),
    resumen: z.string(),
    tecnologias: z.array(z.string()).default([]),
    entregable: z
      .object({
        etiqueta: z.string(),
        url: z.string(),
        formato: z.string().optional(),
      })
      .optional(),
    /** Imagen de portada: encabeza la tarjeta del índice y la propia entrada. */
    portada: z
      .object({
        src: z.string(),
        alt: z.string(),
      })
      .optional(),
    /** Imágenes adicionales, más allá de las que el cuerpo Markdown ya admite
     *  con `![]()`: forman la galería que cierra la entrada. */
    imagenes: z
      .array(
        z.object({
          src: z.string(),
          alt: z.string(),
          caption: z.string().optional(),
        })
      )
      .default([]),
    repo: z.string().url().optional(),
    demo: z.string().url().optional(),
    /** Marca visible en la interfaz mientras el contenido no sea real. */
    placeholder: z.boolean().default(false),
  }),
});

export const collections = { entradas };
