'use client';

import { useEffect, useRef, useState } from 'react';

export default function ContenidoMarkdown({ html, slug }) {
  const temporizador = useRef(null);
  const [anuncio, setAnuncio] = useState('');

  useEffect(() => () => clearTimeout(temporizador.current), []);

  async function copiarTexto(texto) {
    if (navigator.clipboard?.writeText) {
      try {
        await Promise.race([
          navigator.clipboard.writeText(texto),
          new Promise((_, rechazar) => setTimeout(() => rechazar(new Error('timeout')), 700)),
        ]);
        return true;
      } catch {
        // Continúa con el método compatible para navegadores sin permiso.
      }
    }

    const area = document.createElement('textarea');
    area.value = texto;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const copiado = document.execCommand('copy');
    area.remove();
    return copiado;
  }

  async function manejarCopia(evento) {
    const boton = evento.target.closest('[data-copiar-codigo]');
    if (!boton || !evento.currentTarget.contains(boton)) return;

    const codigo = boton.closest('.bloque-codigo')?.querySelector('code')?.textContent ?? '';
    const etiquetaOriginal = boton.textContent;
    try {
      const copiado = await copiarTexto(codigo);
      if (!copiado) throw new Error('copy failed');
      boton.textContent = 'Copiado';
      setAnuncio('Código copiado al portapapeles.');
    } catch {
      boton.textContent = 'No se pudo copiar';
      setAnuncio('No se pudo copiar el código. Selecciónalo manualmente.');
    }

    clearTimeout(temporizador.current);
    temporizador.current = setTimeout(() => {
      boton.textContent = etiquetaOriginal;
      setAnuncio('');
    }, 3000);
  }

  return (
    <>
      <div
        className="prosa entrada-lectura__cuerpo"
        onClick={manejarCopia}
        dangerouslySetInnerHTML={{ __html: html }}
      />
      <p className="solo-lectores" role="status" aria-live="polite">{anuncio}</p>
      <span className="solo-lectores">Fin del contenido de {slug}.</span>
    </>
  );
}
