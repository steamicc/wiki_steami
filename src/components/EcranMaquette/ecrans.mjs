// cspell:ignore Ecran ecran fache
// Les maquettes de steami_screen, dans l'ordre de la page. Un test vérifie que la page et la
// bibliothèque ont les mêmes.
export const PANNEAUX = [
  { releases: 'v1a v1b', taille: 128 },
  { releases: 'v1c', taille: 240 },
];

export const ECRANS = [
  { nom: '01_temperature', titre: 'Titre et valeur', ancre: 'valeur' },
  { nom: '02_battery', titre: 'Barre', ancre: 'barre' },
  { nom: '03_comfort_dual', titre: 'Deux valeurs', ancre: 'deux-valeurs' },
  { nom: '04_circular_gauge', titre: 'Jauge', ancre: 'jauge' },
  { nom: '05_scrolling_graph', titre: 'Graphe', ancre: 'graphe' },
  { nom: '06_dpad_menu', titre: 'Menu', ancre: 'menu' },
  { nom: '07_compass', titre: 'Boussole', ancre: 'boussole' },
  { nom: '09_watch', titre: 'Montre', ancre: 'montre' },
  { nom: '08_smiley_reactive', titre: 'Visage avec un titre', ancre: 'visage-titre' },
  { nom: '08_smiley_happy', titre: 'Visage content', ancre: 'content' },
  { nom: '08_smiley_sad', titre: 'Visage triste', ancre: 'triste' },
  { nom: '08_smiley_surprised', titre: 'Visage surpris', ancre: 'surpris' },
  { nom: '08_smiley_angry', titre: 'Visage fâché', ancre: 'fache' },
  { nom: '08_smiley_sleeping', titre: 'Visage endormi', ancre: 'endormi' },
  { nom: '08_smiley_love', titre: 'Visage amoureux', ancre: 'amoureux' },
];

/** Un score de la bibliothèque, écrit pour la page : 82.5 donne « 83 % ». */
export const pourcent = (score) => `${Math.round(score)}\u00a0%`;
