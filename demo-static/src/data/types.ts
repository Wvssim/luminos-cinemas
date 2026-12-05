// src/data/types.ts
// Formes de données inspirées de lib/types.ts de l'application réelle Lumière Cinémas
// (Next.js + Supabase). Ici, tout est 100% statique et fictif : aucune base de données,
// aucun appel réseau — uniquement des constantes TypeScript locales.

export type Film = {
  id: string;
  title: string;
  director: string;
  year: number;
  duration: number; // minutes
  genres: string[];
  rating: string;
  synopsis: string;
  tagline: string;
  cast_members: string[];
  poster_gradient: string; // dégradé CSS de l'affiche
  poster_text: string; // texte affiché sur l'affiche (fallback sans image)
  backdrop_gradient: string; // dégradé radial du fond panoramique
  accent_tone: string; // couleur d'accentuation du film
};

export type Screening = {
  id: string;
  film_id: string;
  starts_at: string; // ISO
  room: string;
  format: string;
  total_seats: number;
  price_standard: number;
  price_premium: number;
  price_duo: number;
};

export type Snack = {
  id: string;
  name: string;
  size: string;
  price: number;
  emoji: string;
  description: string;
};

export type SeatCategory = 'standard' | 'premium';

export type Seat = {
  id: string;
  row: string;
  col: number;
  category: SeatCategory;
  occupied: boolean;
  aisleAfter: boolean;
};
