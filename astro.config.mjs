import { defineConfig } from 'astro/config';

/**
 * Tema de resaltado propio, derivado de la paleta de DESIGN.md
 * (neutros + azul de marca). No se importa un tema genérico: el código
 * es contenido evaluable y debe leerse dentro del sistema.
 */
const devnova = {
  name: 'devnova',
  type: 'light',
  colors: {
    'editor.background': '#F1F4F6',
    'editor.foreground': '#0c1b31',
  },
  settings: [
    { scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: '#626D7B', fontStyle: 'italic' } },
    { scope: ['keyword', 'storage', 'storage.type', 'keyword.control', 'variable.language'], settings: { foreground: '#1565b8', fontStyle: 'bold' } },
    { scope: ['string', 'string.quoted', 'punctuation.definition.string'], settings: { foreground: '#2C6394' } },
    { scope: ['constant.numeric', 'constant.language', 'constant.character'], settings: { foreground: '#3A4657' } },
    { scope: ['entity.name.function', 'support.function', 'meta.function-call'], settings: { foreground: '#0c1b31', fontStyle: 'bold' } },
    { scope: ['entity.name.tag', 'entity.name.type', 'support.class'], settings: { foreground: '#1565b8' } },
    { scope: ['entity.other.attribute-name'], settings: { foreground: '#2C6394' } },
    { scope: ['punctuation', 'meta.brace', 'punctuation.separator'], settings: { foreground: '#5a6472' } },
    { scope: ['variable', 'variable.other', 'meta.object-literal.key'], settings: { foreground: '#0c1b31' } },
  ],
};

/**
 * Hermano oscuro del tema anterior: misma asignación de scopes, paleta
 * invertida de tokens.css. Se compila aparte porque el resaltado de
 * Shiki es de compilación, no de CSS — con `shikiConfig.themes` abajo,
 * Astro emite ambos como variables `--shiki-*` y el CSS de global.css
 * decide cuál se pinta según `data-theme`, que solo vale 'dark' tras
 * la elección explícita del botón de tema (el claro es el defecto).
 */
const devnovaOscuro = {
  name: 'devnova-oscuro',
  type: 'dark',
  colors: {
    'editor.background': '#0A1220',
    'editor.foreground': '#E8EEF4',
  },
  settings: [
    { scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: '#7A8798', fontStyle: 'italic' } },
    { scope: ['keyword', 'storage', 'storage.type', 'keyword.control', 'variable.language'], settings: { foreground: '#57C5F0', fontStyle: 'bold' } },
    { scope: ['string', 'string.quoted', 'punctuation.definition.string'], settings: { foreground: '#8FD5F2' } },
    { scope: ['constant.numeric', 'constant.language', 'constant.character'], settings: { foreground: '#C0CAD8' } },
    { scope: ['entity.name.function', 'support.function', 'meta.function-call'], settings: { foreground: '#E8EEF4', fontStyle: 'bold' } },
    { scope: ['entity.name.tag', 'entity.name.type', 'support.class'], settings: { foreground: '#57C5F0' } },
    { scope: ['entity.other.attribute-name'], settings: { foreground: '#8FD5F2' } },
    { scope: ['punctuation', 'meta.brace', 'punctuation.separator'], settings: { foreground: '#93A0B2' } },
    { scope: ['variable', 'variable.other', 'meta.object-literal.key'], settings: { foreground: '#E8EEF4' } },
  ],
};


/**
 * Envuelve cada tabla de Markdown en un contenedor con scroll propio.
 * Sin esto una tabla ancha empuja la página entera en pantallas
 * estrechas. Se hace con un recorrido propio para no depender de
 * `unist-util-visit`, que aquí solo existe como dependencia transitiva.
 */
function envolverTablas() {
  return (tree) => {
    const recorrer = (nodo) => {
      if (!Array.isArray(nodo.children)) return;
      nodo.children = nodo.children.map((hijo) => {
        recorrer(hijo);
        if (hijo.type === 'element' && hijo.tagName === 'table') {
          return {
            type: 'element',
            tagName: 'div',
            properties: { className: ['tabla-scroll'] },
            children: [hijo],
          };
        }
        return hijo;
      });
    };
    recorrer(tree);
    return tree;
  };
}

export default defineConfig({
  site: 'https://devnova.pages.dev',
  markdown: {
    rehypePlugins: [envolverTablas],
    shikiConfig: {
      themes: { light: devnova, dark: devnovaOscuro },
      defaultColor: false,
      wrap: false,
    },
  },
});
