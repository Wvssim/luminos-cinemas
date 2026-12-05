// src/data/poster.ts
import type { CSSProperties } from 'react';
import type { Film } from './types';

export function posterStyle(film: Film): CSSProperties {
  return { background: film.poster_gradient };
}

export function backdropStyle(film: Film): CSSProperties {
  return { background: film.backdrop_gradient };
}
