// src/data/seatmap.ts
// Génération du plan de salle — réimplémentation indépendante, simplifiée, du principe
// utilisé par lib/seatmap.ts de l'application réelle : une grille de sièges avec une
// zone "premium" au centre et quelques sièges déjà occupés tirés au hasard (déterministe).
import type { Seat, SeatCategory } from './types';

const ROW_LABELS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];

// Petit générateur pseudo-aléatoire déterministe (seedé) pour que les sièges
// "déjà occupés" restent stables pendant toute la session de démo.
function seededRandom(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function buildSeatMap(
  totalSeats: number,
  occupiedRatio = 0.22,
  seed = 42
): { row: string; seats: Seat[] }[] {
  const cols = Math.max(8, Math.ceil(Math.sqrt(totalSeats * 1.6)));
  const rows = Math.min(ROW_LABELS.length, Math.ceil(totalSeats / cols));
  const rand = seededRandom(seed);

  let seatCount = 0;
  return ROW_LABELS.slice(0, rows).map((r, ri) => {
    const seats: Seat[] = [];
    const midCols = Math.floor(cols / 2);

    for (let c = 1; c <= cols && seatCount < totalSeats; c++, seatCount++) {
      let category: SeatCategory = 'standard';
      if (
        ri >= Math.floor(rows / 2 - 1) &&
        ri <= Math.floor(rows / 2 + 1) &&
        c >= midCols - 3 &&
        c <= midCols + 3
      ) {
        category = 'premium';
      }

      seats.push({
        id: `${r}${c}`,
        row: r,
        col: c,
        category,
        occupied: rand() < occupiedRatio,
        aisleAfter: c === Math.ceil(cols / 2),
      });
    }
    return { row: r, seats };
  });
}

export function formatDateLabel(iso: string): string {
  const d = new Date(iso);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  const dd = new Date(d.getFullYear(), d.getMonth(), d.getDate());

  if (dd.getTime() === today.getTime()) return "Aujourd'hui";
  if (dd.getTime() === tomorrow.getTime()) return 'Demain';
  return d.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
}

export function formatTime(iso: string): string {
  return new Date(iso).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
}

export function dateKey(iso: string): string {
  return new Date(iso).toISOString().slice(0, 10);
}
