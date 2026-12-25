// Les démos Jacdac de la galerie, communes à MicroPython et à Arduino.
// Un champ `media` remplace /img/software/jacdac/<id> quand l'image est ailleurs.
// demos.test.mjs vérifie que chaque page de démo est ici, avec son image et sa vidéo.

export const THEMES = ['jouer', 'musique', 'dessiner', 'mesurer'];

// Ce qu'il faut posséder. « curseur2 » : le kit A et un second module Slider.
export const KITS = {
  a: 'Kit A',
  curseur2: 'Kit A et un second curseur',
  b: 'Kit B',
  climat: 'Climate Action Kit',
};

// Qui a un second curseur joue aussi les démos du kit A seul.
const COMPRIS = { curseur2: ['a', 'curseur2'] };

// Démos du kit A que les modules du Climate Action Kit jouent aussi : Dial Button pour le bouton
// rotatif, Touch Sensor pour le bouton carré, LED Lights pour l'anneau.
const AUSSI = { climat: ['simon', 'un-deux-trois-soleil', 'course', 'roue-chance'] };

const demo = (id, titre, texte, theme, kit, modules, media) => ({
  id,
  titre,
  texte,
  theme,
  kit,
  modules,
  media: media || `/img/software/jacdac/${id}`,
});
const pong = (id, ...reste) => demo(id, ...reste, `/img/software/micropython/jacdac/${id}`);

export const DEMOS = [
  demo('simon', 'Simon', "Répéter une suite de couleurs qui s'allonge.", 'jouer', 'a', [
    'bouton rotatif',
    'anneau',
  ]),
  demo(
    'un-deux-trois-soleil',
    '1, 2, 3, soleil',
    'Avancer au vert, ne plus bouger au rouge.',
    'jouer',
    'a',
    ['bouton rotatif', 'anneau'],
  ),
  demo(
    'coffre-fort',
    'Coffre-fort',
    "Trouver le code à l'oreille, ouvrir avec la clé aimantée.",
    'jouer',
    'a',
    ['bouton rotatif', 'aimant', 'anneau'],
  ),
  demo(
    'chasse-tresor',
    'Chasse au trésor',
    'Trouver un aimant caché avec une sonde.',
    'jouer',
    'a',
    ['aimant', 'anneau', 'bouton carré'],
  ),
  demo('course', 'Course', 'Deux joueurs, le plus rapide gagne.', 'jouer', 'a', [
    'bouton carré',
    'bouton rotatif',
    'anneau',
  ]),
  demo('roue-chance', 'Roue de la chance', 'Arrêter la lumière sur la cible.', 'jouer', 'a', [
    'anneau',
    'bouton carré',
  ]),
  demo(
    'de',
    'Dé à secouer',
    'Une secousse lance le dé, les vibrations comptent les points.',
    'jouer',
    'b',
    ['accéléromètre', 'vibreur'],
  ),
  pong('pong', 'Pong', "Renvoyer la balle sur l'écran rond.", 'jouer', 'a', [
    'curseur',
    'anneau',
    'bouton carré',
  ]),
  pong('pong-duel', 'Pong à deux', 'Un joueur en haut, un en bas.', 'jouer', 'a', [
    'deux curseurs, ou un curseur et un bouton rotatif',
  ]),
  pong(
    'pong-rond',
    'Pong circulaire',
    "Des raquettes qui tournent autour de l'écran.",
    'jouer',
    'a',
    ['deux boutons rotatifs, ou un curseur et un bouton rotatif'],
  ),
  pong(
    'pong-moities',
    'Pong, chacun sa moitié',
    'Défendre une moitié du bord rond.',
    'jouer',
    'curseur2',
    ['deux curseurs'],
  ),
  demo(
    'theremine',
    'Thérémine',
    'Jouer des notes et les faire trembler avec la main.',
    'musique',
    'a',
    ['curseur', 'lumière', 'anneau', 'bouton carré'],
  ),
  demo('boite-rythmes', 'Boîte à rythmes', 'Composer un rythme de huit pas.', 'musique', 'a', [
    'anneau',
    'bouton rotatif',
    'bouton carré',
    'curseur',
  ]),
  demo(
    'partition',
    'Partition à deux mains',
    'Écrire et rejouer une mélodie de huit notes.',
    'musique',
    'curseur2',
    ['deux curseurs', 'bouton carré', 'bouton rotatif', 'anneau'],
  ),
  demo('lampe-animee', 'Lampe animée', 'Cinq animations réglées à la main.', 'dessiner', 'a', [
    'anneau',
    'bouton carré',
    'curseur',
    'lumière',
  ]),
  demo(
    'plug-and-play',
    'Plug and play',
    'Chaque module branché ajoute son effet.',
    'dessiner',
    'a',
    ['les six modules du kit A'],
  ),
  demo('telecran', 'Télécran', 'Dessiner avec deux curseurs.', 'dessiner', 'curseur2', [
    'deux curseurs',
    'bouton carré',
  ]),
  demo(
    'melangeur',
    'Mélangeur de couleurs',
    'Doser le rouge, le vert et le bleu.',
    'dessiner',
    'curseur2',
    ['deux curseurs', 'bouton rotatif', 'anneau'],
  ),
  demo('plante', 'Plante qui a soif', 'Un visage dit quand arroser.', 'mesurer', 'climat', [
    'humidité du sol',
  ]),
  demo('radar', 'Radar de recul', 'Des bips de plus en plus rapprochés.', 'mesurer', 'climat', [
    'distance',
  ]),
  demo(
    'chasse-soleil',
    'Chasse au soleil',
    'Trouver la direction la plus lumineuse.',
    'mesurer',
    'climat',
    ['capteur solaire'],
  ),
  demo(
    'niveau',
    'Niveau à bulle',
    "Une bulle à l'écran suit l'inclinaison du module.",
    'mesurer',
    'b',
    ['accéléromètre'],
  ),
  demo(
    'ventilation',
    'Ventilation automatique',
    "Un ventilateur démarre au-dessus d'une consigne.",
    'mesurer',
    'b',
    ['température', 'relais', 'Power', 'un ventilateur'],
  ),
  demo(
    'thermometre-aiguille',
    'Thermomètre à aiguille',
    'Un servomoteur montre la température.',
    'mesurer',
    'b',
    ['température', 'Servo', 'Power', 'un servomoteur'],
  ),
  demo('vote', 'Vote de la classe', 'Compter les oui et les non.', 'mesurer', 'a', [
    'bouton carré',
    'bouton rotatif',
    'aimant',
    'anneau',
  ]),
];

/** Les démos jouables avec un kit (tout, sans kit), limitées à un thème s'il est donné. */
export function demosPour(kit, theme) {
  const kits = COMPRIS[kit] || [kit];
  const aussi = AUSSI[kit] || [];
  return DEMOS.filter(
    (d) => (!kit || kits.includes(d.kit) || aussi.includes(d.id)) && (!theme || d.theme === theme),
  );
}
