---
title: Microphone
sidebar_position: 2
description: "Mesurer le bruit et la hauteur d'un son avec le microphone de la carte."
---

import { AccueilCartes } from '@site/src/components/AccueilSection';
import micropython from '@site/micropython.json';

export const cartes = [
{
titre: 'Le niveau sonore',
texte: "Mesurer le bruit autour de la carte, en dB, et l'afficher.",
image: '/img/software/micropython/jumelles/microphone-sound-level-demo-v1c.webp',
alt: "Écran rond de 240 pixels d'une V1c : Sound level en titre, une jauge en arc de 30 à 100, 62.5 dB au centre, IMP34DT05 en bas",
lien: '/docs/software/micropython/explorer/son/microphone/niveau',
ancres: ['le-niveau-sonore', 'afficher-le-niveau-sur-lécran'],
},
{
titre: 'Compter des claquements',
texte: 'Repérer un bruit bref et fort : un claquement de mains.',
image: '/img/software/micropython/activites/clap-led-v1c.webp',
alt: "Écran rond de 240 pixels d'une V1c : CLAQUEMENTS en haut, OFF en grands caractères gris, puis Nombre : 0 et Taper des mains en gris",
lien: '/docs/software/micropython/explorer/son/microphone/claquements',
},
{
titre: 'Régler le microphone',
texte: 'La fenêtre de mesure, le volume et le décalage.',
image: '/img/software/micropython/jumelles/microphone-sound-level-demo-v1c.webp',
alt: "Écran rond de 240 pixels d'une V1c : Sound level en titre, une jauge en arc de 30 à 100, 62.5 dB au centre, IMP34DT05 en bas",
lien: '/docs/software/micropython/explorer/son/microphone/reglages',
ancres: ['la-fenêtre', 'le-volume', 'le-décalage-et-la-calibration'],
},
{
titre: 'La fréquence dominante',
texte: "La hauteur d'un son : un sifflement, une note.",
image: '/img/software/micropython/jumelles/microphone-sound-level-demo-v1c.webp',
alt: "L'écran rond affiche le niveau sonore",
lien: '/docs/software/micropython/explorer/son/microphone/frequence',
ancres: ['la-fréquence-dominante'],
},
{
titre: 'Les échantillons',
texte: "Le son brut, pour le tracer ou l'enregistrer.",
image: '/img/software/micropython/jumelles/microphone-sound-level-demo-v1c.webp',
alt: "L'écran rond affiche le niveau sonore",
lien: '/docs/software/micropython/explorer/son/microphone/echantillons',
ancres: ['les-échantillons'],
},
{
titre: 'Détecter la voix',
texte: "La LED verte s'allume tant que quelqu'un parle.",
image: '/img/software/micropython/jumelles/microphone-sound-level-demo-v1c.webp',
alt: "L'écran rond affiche le niveau sonore",
lien: '/docs/software/micropython/explorer/son/microphone/voix',
},
{
titre: 'Enregistrer le niveau sonore',
texte: "Le bruit d'une salle, une ligne toutes les 10 secondes dans un fichier.",
image: '/img/diagrams/daplink-usb.svg',
alt: "Schéma de l'interface USB de la carte et de son disque",
lien: '/docs/software/micropython/explorer/son/microphone/journal',
},
{
titre: 'Auto-test du buzzer',
texte: "La carte joue trois sons et vérifie qu'elle les entend.",
image: '/img/software/micropython/activites/buzzer-self-test-v1c.webp',
alt: "Écran rond de 240 pixels d'une V1c après le test : TEST BUZZER en haut, OK en grands caractères verts, puis 3/3 sons et RESET : refaire en gris",
lien: '/docs/software/micropython/explorer/son/microphone/auto-test',
ancres: ['buzzer-self-test'],
},
{
titre: 'Avec le pilote IMP34DT05',
texte: 'Tout ce que le composant sait faire, sans passer par la classe.',
image: '/img/software/micropython/jumelles/microphone-sound-level-demo-v1c.webp',
alt: "L'écran rond affiche le niveau sonore",
lien: '/docs/software/micropython/explorer/son/microphone/pilote',
ancres: ['avec-le-pilote-imp34dt05'],
},
];

<!-- cspell:ignore dbfs readinto lightsleep lécran -->

# Microphone

Le [microphone IMP34DT05](/docs/hardware/main-components/sensors/imp34dt05), présent sur les trois releases (V1a, V1b et V1c), mesure le son en continu. La classe `Microphone` de la couche `steami` en donne le niveau sonore, la fréquence la plus forte et les échantillons. Le microphone n'est pas sur le bus I²C : il est relié à deux broches du STM32WB55, `MIC_CLK` (PA3) et `MIC_IN` (PA10), et lu par le périphérique SAI1 avec un canal DMA. Un module écrit en C, `_im34dt05`, convertit ce flot en échantillons de 16 bits, 16 000 par seconde, à chaque interruption du DMA (voir [Le pilote en bref](/docs/software/micropython/reference/exemples/imp34dt05#le-driver-en-bref) de la page IMP34DT05).

Le module `_im34dt05` est intégré au firmware : si un programme s'arrête sur une classe `Microphone` inconnue, le firmware MicroPython de la carte est trop ancien, et copier les fichiers `.py` de la bibliothèque ne suffit pas. Le bouton **Essayer sur la carte** propose au besoin d'installer la version suivie par le wiki (voir [Premier essai pas à pas](/docs/software/micropython/demarrer/premier-essai)).

<AccueilCartes cartes={cartes} />

## La mémoire et l'arrêt

Le microphone prend environ **6 900 octets** de mémoire vive : les tampons du DMA, l'anneau des échantillons et le filtre. L'image de l'écran demande au contraire un grand bloc d'un seul tenant, que les tampons du microphone peuvent morceler. Dans un programme qui utilise aussi l'écran, **créer et démarrer l'écran avant le microphone**, comme dans [Afficher le niveau sur l'écran](/docs/software/micropython/explorer/son/microphone/niveau#afficher-le-niveau-sur-lécran).

Quand les tampons ne tiennent pas en mémoire, `begin()` renvoie `False`, `error()` renvoie `"no memory"`, et la bibliothèque écrit une fois `[STeaMi] Microphone: not enough RAM for the microphone (about 6900 bytes). Create the Screen before the microphone in the program. (E31)`. Les lectures renvoient alors `nan` ou 0, et le `begin()` suivant essaie de nouveau. Un microphone qui n'envoie aucun son donne au contraire le message `E10` (voir [Le niveau sonore](/docs/software/micropython/explorer/son/microphone/niveau)), et n'est pas réessayé.

`end()` arrête le microphone et libère SAI1, son canal DMA et les tampons. L'objet revient à son état de départ : sa lecture suivante redémarre le microphone et reprend sa mémoire. Pour garder la mémoire libre, ne plus lire après `end()`. Pendant l'arrêt, les autres objets `Microphone` lisent `nan`. `Steami.end()` arrête aussi le microphone.

Après `machine.freq()` ou `lightsleep()`, le flot peut s'interrompre : la lecture suivante redémarre une fois le microphone, puis attend sa première fenêtre.

**En faire un projet** : [Sonomètre](/docs/software/micropython/projets/instruments/sound-meter), [Accordeur](/docs/software/micropython/projets/musique/tuner), [Interrupteur à claquement](/docs/software/micropython/projets/objets/clap-led).

## Voir aussi

- La même page [en Arduino](/docs/software/arduino/explorer/son/microphone) et [en blocs](/docs/software/blocs/explorer/son/microphone).
