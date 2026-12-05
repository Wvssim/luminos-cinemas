// src/data/screenings.ts
// Séances fictives générées relativement à "aujourd'hui" pour que la démo reste
// toujours cohérente (Aujourd'hui / Demain), sans dépendre d'une base de données.
import type { Screening } from './types';
import { FILMS } from './films';

type RoomConfig = {
  room: string;
  format: string;
  seats: number;
  ps: number;
  pp: number;
};

const ROOMS: RoomConfig[] = [
  { room: 'Salle 1 · Dolby Atmos', format: 'VOSTFR · 4K HDR', seats: 96, ps: 35.0, pp: 55.0 },
  { room: 'Salle 2 · IMAX', format: 'VOSTFR · IMAX', seats: 120, ps: 45.0, pp: 65.0 },
];

function atOffsetDays(daysFromNow: number, h: number, m: number): string {
  const d = new Date();
  d.setDate(d.getDate() + daysFromNow);
  d.setHours(h, m, 0, 0);
  return d.toISOString();
}

const SLOTS: Array<{ day: number; h: number; m: number; room: 0 | 1 }> = [
  { day: 0, h: 14, m: 0, room: 0 },
  { day: 0, h: 19, m: 30, room: 1 },
  { day: 1, h: 11, m: 15, room: 0 },
  { day: 1, h: 20, m: 45, room: 1 },
];

export const SCREENINGS: Screening[] = FILMS.flatMap((film) =>
  SLOTS.map((slot, si) => {
    const conf = ROOMS[slot.room];
    return {
      id: `${film.id}-s${si}`,
      film_id: film.id,
      starts_at: atOffsetDays(slot.day, slot.h, slot.m),
      room: conf.room,
      format: conf.format,
      total_seats: conf.seats,
      price_standard: conf.ps,
      price_premium: conf.pp,
      price_duo: conf.ps + conf.pp, // non utilisé dans la démo (pas de sièges duo)
    };
  })
);

export function screeningsForFilm(filmId: string): Screening[] {
  return SCREENINGS.filter((s) => s.film_id === filmId).sort(
    (a, b) => new Date(a.starts_at).getTime() - new Date(b.starts_at).getTime()
  );
}

export function getScreening(id: string): Screening | undefined {
  return SCREENINGS.find((s) => s.id === id);
}
