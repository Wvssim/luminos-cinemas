// src/data/snacks.ts
// Catalogue de snacks — mêmes produits génériques (popcorn, sodas, confiseries) que
// l'application réelle, car il s'agit d'un catalogue générique de confiserie de cinéma,
// pas de contenu créatif propre à reproduire littéralement depuis le code source.
import type { Snack } from './types';

export const SNACKS: Snack[] = [
  { id: 'pop-l', name: 'Popcorn salé', size: 'Grand · 1L', price: 7.5, emoji: '🍿', description: 'Maïs frais soufflé sur place' },
  { id: 'pop-m', name: 'Popcorn sucré', size: 'Moyen · 60cl', price: 6.0, emoji: '🍿', description: 'Caramel maison' },
  { id: 'duo', name: 'Duo Popcorn + 2 sodas', size: 'Menu', price: 14.0, emoji: '🥤', description: "L'option qui rassemble" },
  { id: 'soda', name: 'Soda', size: '50cl', price: 4.5, emoji: '🥤', description: 'Cola, agrumes, citron-lime' },
  { id: 'water', name: 'Eau plate', size: '50cl', price: 3.0, emoji: '💧', description: 'Bouteille fraîche' },
  { id: 'mm', name: 'Bonbons chocolatés', size: 'Sachet 200g', price: 5.5, emoji: '🍫', description: 'Chocolat ou cacahuète' },
  { id: 'haribo', name: 'Bonbons gélifiés', size: 'Sachet 250g', price: 5.0, emoji: '🍬', description: 'Assortiment maison' },
  { id: 'glace', name: 'Glace artisanale', size: 'Pot 120ml', price: 6.5, emoji: '🍦', description: 'Vanille bourbon ou choco intense' },
];
