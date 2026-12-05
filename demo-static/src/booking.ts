// src/booking.ts — état de réservation en cours, purement en mémoire (useState côté App).
// Remplace le cookie de "draft" côté serveur de l'application réelle : ici tout vit
// dans le state React et disparaît au rechargement, ce qui est voulu pour une démo.
import type { SeatCategory } from './data/types';

export type View = 'home' | 'film' | 'seats' | 'snacks' | 'pay' | 'success';

export type SelectedSeat = { id: string; category: SeatCategory; price: number };

export type BookingState = {
  filmId: string | null;
  screeningId: string | null;
  seats: SelectedSeat[];
  snacks: Record<string, number>; // snackId -> quantité
  fullName: string;
  email: string;
};

export const EMPTY_BOOKING: BookingState = {
  filmId: null,
  screeningId: null,
  seats: [],
  snacks: {},
  fullName: '',
  email: '',
};

export function generateReference(): string {
  const n = Math.floor(1000 + Math.random() * 8999);
  return `LM-${new Date().getFullYear()}-${n}`;
}
