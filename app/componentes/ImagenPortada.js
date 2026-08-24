'use client';

import { useState } from 'react';

const PORTADA_GENERICA = '/images/entradas/portada-generica.svg';

export default function ImagenPortada({ portada, prioritaria = false, mostrarEstado = false }) {
  const [fallo, setFallo] = useState(false);
  const usaTemporal = portada.generica || fallo;
  const src = fallo ? PORTADA_GENERICA : portada.src;
  const alt = fallo
    ? 'Portada temporal de DevNova porque la imagen configurada no está disponible'
    : portada.alt;

  return (
    <>
      <img
        src={src}
        alt={alt}
        fetchPriority={prioritaria ? 'high' : 'auto'}
        loading={prioritaria ? 'eager' : 'lazy'}
        decoding="async"
        referrerPolicy={portada.remota ? 'no-referrer' : undefined}
        onError={() => { if (portada.remota && !fallo) setFallo(true); }}
      />
      {mostrarEstado && usaTemporal ? (
        <span className="entrada-portada__estado meta" role={fallo ? 'status' : undefined}>
          {fallo ? 'Portada no disponible' : 'Portada temporal'}
        </span>
      ) : null}
    </>
  );
}
