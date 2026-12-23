---
title: Programmer sans installation (Codespace)
sidebar_position: 2
description: 'Compiler un programme Arduino et le téléverser sur la carte STeaMi depuis un navigateur, sans rien installer, avec GitHub Codespaces.'
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

<!-- cspell:ignore lexemple webusb -->

export const etapes = [
{
titre: '1. Créer son Codespace',
texte: "Copier le modèle, puis ouvrir le Codespace.",
image: '/img/software/arduino/codespace-03-creer-codespace.webp',
alt: 'Le menu Code de GitHub et son onglet Codespaces',
lien: '/docs/software/arduino/outils/codespace/creer',
ancres: ['1-créer-son-dépôt', '2-ouvrir-le-codespace', '3-le-codespace-ouvert'],
},
{
titre: '2. Compiler et modifier',
texte: "Partir d'un exemple, le changer, le sauvegarder.",
image: '/img/software/arduino/codespace-07-compilation.webp',
alt: 'Le terminal après une compilation réussie',
lien: '/docs/software/arduino/outils/codespace/programme',
ancres: ['4-lister-et-compiler-un-exemple', '6-modifier-lexemple', '7-sauvegarder-son-travail'],
},
{
titre: '3. Envoyer sur la carte',
texte: "La page Téléverser, dans Chrome ou Edge.",
image: '/img/software/arduino/codespace-10-programme-televerse.webp',
alt: 'La page Téléverser et sa console série',
lien: '/docs/software/arduino/outils/codespace/televerser',
ancres: ['5-envoyer-le-programme-sur-la-carte', 'méthode-1--la-page-téléverser', 'lire-la-sortie-série'],
},
];

export const autres = [
{
titre: 'Sans Chrome ni Edge',
texte: "Copier le programme sur le lecteur de la carte.",
image: '/img/software/arduino/codespace-12-lecteur-steami.webp',
alt: 'Le lecteur STEAMI dans le gestionnaire de fichiers',
lien: '/docs/software/arduino/outils/codespace/lecteur',
ancres: ['autre-méthode--glisser-le-fichier-sur-le-lecteur-steami'],
},
{
titre: 'Le tuteur IA',
texte: "Des explications et des indices, jamais la solution.",
image: '/img/software/arduino/codespace-05-codespace-ouvert.webp',
alt: 'Un Codespace ouvert, avec ses fichiers et son terminal',
lien: '/docs/software/arduino/outils/codespace/tuteur',
ancres: ['tuteur-ia', 'ce-que-fait-le-tuteur', 'accéder-à-copilot'],
},
{
titre: 'Préparer une classe',
texte: "Comptes, réseau, quota et énoncé du TP.",
image: '/img/software/arduino/codespace-02-nouveau-depot.webp',
alt: 'Le formulaire de création du dépôt',
lien: '/docs/software/arduino/outils/codespace/classe',
ancres: ['pour-les-enseignants', 'conseils-pour-la-classe'],
},
{
titre: 'Dépannage',
texte: "Partir du message affiché.",
image: '/img/software/arduino/codespace-15-mise-a-jour-daplink.webp',
alt: 'La page Téléverser propose une mise à jour du DAPLink',
lien: '/docs/software/arduino/outils/codespace/depannage',
ancres: ['dépannage', 'la-page-téléverser-reste-blanche-ou-affiche--webusb-indisponible-', '-commit-impossible--avec-gpg-signing-failed', '-le-push-a-échoué-', 'la-carte-nest-pas-proposée-dans-la-fenêtre-de-chrome', 'mettre-à-jour-le-daplink-depuis-la-page', 'le-bouton-redémarrer-la-carte-ne-fonctionne-pas'],
},
];

# Programmer sans installation (Codespace)

Un [GitHub Codespace](https://docs.github.com/fr/codespaces) est un poste de travail dans le navigateur, hébergé par GitHub. Celui de la STeaMi contient déjà le compilateur, les pilotes et leurs exemples : il n'y a **rien à installer**. Il convient aux postes verrouillés, aux Chromebooks, et à un premier essai rapide.

Quand l'installation de logiciels est permise, l'[Arduino IDE](../arduino-ide.md) reste plus direct, et il marche sans connexion à Internet.

## Avant de commencer

- Une carte STeaMi (V1a, V1b ou V1c) et un câble USB qui transporte les données.
- Un compte [GitHub](https://github.com/signup) gratuit. GitHub exige **13 ans minimum**.
- Le quota gratuit de GitHub Codespaces : **120 heures-cœur par mois**, soit 60 heures d'utilisation d'un Codespace à 2 cœurs. Il passe à **180 heures-cœur** (90 heures sur 2 cœurs) avec le [GitHub Student Developer Pack](https://education.github.com/pack). Voir [Limites](./index.md#limites).
- Pour la page Téléverser : le navigateur **Chrome** ou **Edge**. Sans lui, la [méthode du lecteur STEAMI](./lecteur.md) convient.

## Les trois étapes

<AccueilCartes cartes={etapes} />

## Selon le besoin

<AccueilCartes cartes={autres} />

## Limites

- **Pas de débogage** pas à pas : le Codespace compile et téléverse, il ne pilote pas de sonde. Pour déboguer, voir la page [PlatformIO](../platformio.md) sur un poste installé.
- **Quota** : 120 heures-cœur par mois (60 heures sur 2 cœurs). Un Codespace allumé consomme le quota, même sans activité. Voir [Conseils pour la classe](./classe.md).
- **Codespaces inactifs supprimés** : GitHub arrête un Codespace après une période d'inactivité et supprime ceux qui restent inutilisés longtemps. Ce qui n'a pas été sauvegardé avec `steami-sauver` est alors perdu.
- **Connexion Internet** nécessaire pendant toute la séance.

## Voir aussi

- [Premiers programmes](../../apprendre/premiers-programmes/index.md) : LED, boutons et buzzer
- [arduino-steami-starter](https://github.com/steamicc/arduino-steami-starter), le modèle, et [arduino-steami-devcontainer](https://github.com/steamicc/arduino-steami-devcontainer), l'image du Codespace
