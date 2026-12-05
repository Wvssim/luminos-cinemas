// src/data/films.ts
// Catalogue fictif de 8 films pour la démo statique. Aucun de ces films n'existe —
// titres, synopsis et castings sont entièrement inventés pour l'exercice de démo.
import type { Film } from './types';

export const FILMS: Film[] = [
  {
    id: 'phare',
    title: 'Le Dernier Phare',
    director: 'Inès Carmona',
    year: 2026,
    duration: 118,
    genres: ['Drame', 'Mer'],
    rating: 'Tous publics',
    synopsis:
      "Sur une île balayée par les tempêtes, une gardienne de phare recueille un naufragé amnésique. Entre eux naît une relation ambiguë, suspendue entre méfiance et besoin de l'autre.",
    tagline: 'Certaines lumières ne s\'éteignent jamais.',
    cast_members: ['Léa Fontaine', 'Noam Sibony', 'Hélène Duprat'],
    poster_gradient: 'linear-gradient(180deg, #2e6f8e 0%, #123247 60%, #04090c 100%)',
    poster_text: 'LE DERNIER\nPHARE',
    backdrop_gradient:
      'radial-gradient(ellipse at 50% 30%, #5fb3d9 0%, #2e6f8e 25%, #0d2432 60%, #04070a 100%)',
    accent_tone: '#5fb3d9',
  },
  {
    id: 'nebuleuse',
    title: 'Nébuleuse',
    director: 'Thomas Reinhardt',
    year: 2026,
    duration: 142,
    genres: ['Science-fiction', 'Épopée'],
    rating: '12+',
    synopsis:
      "L'équipage d'une station orbitale découvre un signal vieux de dix mille ans. Pour le déchiffrer, il faudra sacrifier la dernière réserve d'oxygène de la station.",
    tagline: "Le silence de l'univers n'est qu'une question de patience.",
    cast_members: ['Yanis Belkacem', 'Clara Vinter', 'Omar Haddad', 'Sofia Lindqvist'],
    poster_gradient: 'linear-gradient(180deg, #7c4fd1 0%, #391f73 60%, #0a0618 100%)',
    poster_text: 'NÉBULEUSE',
    backdrop_gradient:
      'radial-gradient(ellipse at 55% 30%, #b08bf0 0%, #7c4fd1 28%, #2a1550 65%, #060410 100%)',
    accent_tone: '#b08bf0',
  },
  {
    id: 'rire-jaune',
    title: 'Rire Jaune',
    director: 'Pauline Mercier',
    year: 2026,
    duration: 97,
    genres: ['Comédie noire'],
    rating: '12+',
    synopsis:
      "Un présentateur télé déchu accepte d'animer les enterrements pour payer ses dettes. Ironie du sort : il devient la coqueluche du genre.",
    tagline: 'Il fallait bien que quelqu\'un en rie.',
    cast_members: ['Mathis Ngoma', 'Corinne Aubert'],
    poster_gradient: 'linear-gradient(180deg, #d9b23c 0%, #7a5a10 60%, #141004 100%)',
    poster_text: 'RIRE\nJAUNE',
    backdrop_gradient:
      'radial-gradient(ellipse at 45% 35%, #f0d878 0%, #d9b23c 28%, #4a3a10 65%, #0a0804 100%)',
    accent_tone: '#f0d878',
  },
  {
    id: 'insoumises',
    title: 'Les Insoumises',
    director: 'Awa Diallo',
    year: 2026,
    duration: 134,
    genres: ['Drame historique'],
    rating: '12+',
    synopsis:
      "1962. Trois ouvrières d'une filature occupent l'usine pour empêcher sa fermeture. Le récit, choral, suit leur bras de fer de l'intérieur.",
    tagline: 'Debout, elles ont tout changé.',
    cast_members: ['Camille Zater', 'Nadia Essaïdi', 'Juliette Rambert'],
    poster_gradient: 'linear-gradient(180deg, #c9651f 0%, #6e2a0a 60%, #150702 100%)',
    poster_text: 'LES\nINSOUMISES',
    backdrop_gradient:
      'radial-gradient(ellipse at 50% 28%, #f4a55c 0%, #c9651f 25%, #4a1a08 65%, #0a0403 100%)',
    accent_tone: '#f4a55c',
  },
  {
    id: 'vertige-bleu',
    title: 'Vertige Bleu',
    director: 'Marko Antić',
    year: 2026,
    duration: 109,
    genres: ['Thriller'],
    rating: '16+',
    synopsis:
      "Une plongeuse professionnelle retourne sur le site d'un accident qui a coûté la vie à sa sœur. Elle y découvre que la version officielle ne tient pas la mer.",
    tagline: 'Ce qui est englouti remonte toujours.',
    cast_members: ['Elena Moreau', 'Sacha Lindt'],
    poster_gradient: 'linear-gradient(180deg, #1f7ad9 0%, #0f3a6e 60%, #020814 100%)',
    poster_text: 'VERTIGE\nBLEU',
    backdrop_gradient:
      'radial-gradient(ellipse at 60% 32%, #6fc3ff 0%, #1f7ad9 28%, #0a2850 65%, #020510 100%)',
    accent_tone: '#6fc3ff',
  },
  {
    id: 'nuit-tanger',
    title: 'Nuit Blanche à Tanger',
    director: 'Yasmina Benchekroun',
    year: 2026,
    duration: 121,
    genres: ['Policier', 'Romance'],
    rating: '12+',
    synopsis:
      "Une inspectrice et un faussaire traqué passent une nuit à sillonner la médina, chacun espérant doubler l'autre avant l'aube.",
    tagline: 'Une nuit, deux menteurs, une seule vérité.',
    cast_members: ['Salma Idrissi', 'Karim Fassi', 'Noor El Amrani'],
    poster_gradient: 'linear-gradient(180deg, #d94a4a 0%, #7a1818 70%, #180505 100%)',
    poster_text: 'NUIT BLANCHE\nÀ TANGER',
    backdrop_gradient:
      'radial-gradient(ellipse at 35% 38%, #ff8080 0%, #b53232 30%, #4a0e0e 70%, #0a0303 100%)',
    accent_tone: '#ff8080',
  },
  {
    id: 'horizon-perdu',
    title: 'Horizon Perdu',
    director: 'Édouard Falk',
    year: 2026,
    duration: 151,
    genres: ['Aventure', 'Science-fiction'],
    rating: 'Tous publics',
    synopsis:
      "Une expédition cartographique s'enfonce dans une forêt qui ne figure sur aucune carte — et qui semble se réorganiser à chaque pas qu'on y fait.",
    tagline: 'Certains lieux ne veulent pas être trouvés.',
    cast_members: ['Diego Salerno', 'Mei Lindqvist', 'Boubacar Traoré'],
    poster_gradient: 'linear-gradient(180deg, #4a9d5f 0%, #1d4a28 60%, #060f08 100%)',
    poster_text: 'HORIZON\nPERDU',
    backdrop_gradient:
      'radial-gradient(ellipse at 50% 30%, #8ee0a0 0%, #4a9d5f 26%, #15351c 65%, #040a05 100%)',
    accent_tone: '#8ee0a0',
  },
  {
    id: 'mecanique-coeur',
    title: 'La Mécanique du Cœur',
    director: 'Suzanne Bellamy',
    year: 2026,
    duration: 99,
    genres: ['Animation', 'Fantastique'],
    rating: 'Tous publics',
    synopsis:
      "Né avec une horloge à la place du cœur, un petit garçon ne doit jamais se mettre en colère sous peine de se briser. Un conte en volumes peints sur l'amour et la fragilité.",
    tagline: "Il faut tenir le rythme de son propre cœur.",
    cast_members: ['Voix : Louis Perrin', 'Alma Vasseur'],
    poster_gradient: 'linear-gradient(180deg, #e0588a 0%, #7a1f45 60%, #140610 100%)',
    poster_text: 'LA MÉCANIQUE\nDU CŒUR',
    backdrop_gradient:
      'radial-gradient(ellipse at 45% 32%, #ffa0c4 0%, #e0588a 26%, #4a1530 65%, #0a0308 100%)',
    accent_tone: '#ffa0c4',
  },
];
