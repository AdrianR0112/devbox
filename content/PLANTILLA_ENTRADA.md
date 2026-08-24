---
# Copia este archivo dentro de content/entradas/ y renómbralo con un slug único.
# Ejemplo: arquitectura-hexagonal.md

titulo: "Título claro y específico de la entrada"
tipo: deber # proyecto | taller | deber
fecha: 2026-08-24 # fecha de publicación en formato AAAA-MM-DD
destacada: false
repo: "https://github.com/organizacion/repositorio" # usa null si todavía no existe
portada: "/images/entradas/slug/portada.webp" # también admite una URL HTTPS o un enlace público de Google Drive
portadaAlt: "Descripción concreta de lo que muestra la portada"
tecnologias:
  - "Tecnología principal"
  - "Segunda tecnología"
resumen: "Síntesis breve de la actividad, la decisión técnica y el resultado obtenido."

# Metadatos opcionales: elimina el signo # solo cuando correspondan.
# proyecto: "identificador-del-proyecto"
# commit: "a1b2c3d"
# rama: "feature/nombre-de-la-rama"
---

<!--
El título principal se toma del frontmatter. Empieza el contenido desde ##.
Elimina estas instrucciones y cualquier sección que no aporte evidencia real.
-->

## Objetivo

Explica qué debía resolverse, para quién y qué criterio permite comprobar que el trabajo está completo.

## Contexto

Resume el problema, las restricciones y los conceptos necesarios para comprender la solución.

> Usa una cita cuando necesites destacar un principio, una definición o una conclusión importante.

## Proceso

### 1. Análisis

Describe los requisitos, alternativas estudiadas y riesgos identificados.

### 2. Decisiones técnicas

Explica qué se eligió y por qué. Evita enumerar herramientas sin relacionarlas con una decisión.

| Decisión | Alternativas | Justificación |
| --- | --- | --- |
| Decisión principal | Opción A / Opción B | Motivo verificable de la elección |

### 3. Implementación

Detalla los pasos relevantes, la arquitectura y las partes del sistema que cambiaron.

```javascript
function ejemplo(valor) {
  return `Resultado: ${valor}`;
}
```

Para mencionar código dentro de un párrafo, usa `nombreDeFuncion()`.

## Resultado

Describe qué funciona, qué se comprobó y qué quedó fuera del alcance.

### Evidencia visual dentro del contenido

<!--
Las imágenes adicionales se insertan directamente con Markdown.
Puedes guardarlas bajo public/images/entradas/<slug>/, usar una URL HTTPS directa
o pegar un enlace público de Google Drive. El texto alternativo es obligatorio.
-->

![Descripción de la evidencia](/images/entradas/slug/evidencia.webp)

<!-- Imagen mediante URL HTTPS directa:
![Descripción de la evidencia remota](https://dominio-publico.com/ruta/evidencia.webp)

Imagen mediante enlace público de Google Drive:
![Descripción de la evidencia en Drive](https://drive.google.com/file/d/ID_DEL_ARCHIVO/view?usp=sharing)
-->

## Reflexión

Resume el aprendizaje, la mayor dificultad y la siguiente mejora razonable.

## Referencias

1. Autor o institución, “Título del recurso”, año. [Enlace](https://example.com/)
2. Documentación oficial consultada.
