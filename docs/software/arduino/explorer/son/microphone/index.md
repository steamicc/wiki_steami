---
title: Microphone
sidebar_position: 2
description: "Mesurer le bruit et la hauteur d'un son avec le microphone de la carte."
---

import { AccueilCartes } from '@site/src/components/AccueilSection';
import exemplesArduino from '@site/exemples-arduino.json';

export const cartes = [
{
titre: 'Le niveau sonore',
texte: "Mesurer le bruit autour de la carte, en dB, et l'afficher.",
image: '/img/software/arduino/jumelles/microphone-sonometre-v1c.webp',
alt: "Écran rond de 240 pixels d'une V1c : Son en titre, une jauge en arc de 30 à 100, 61.2 dB SPL au centre",
lien: '/docs/software/arduino/explorer/son/microphone/niveau',
ancres: ['le-niveau-sonore', 'afficher-le-niveau-sur-lécran'],
},
{
titre: 'Compter des claquements',
texte: 'Repérer un bruit bref et fort : un claquement de mains.',
image: '/img/software/arduino/activites/clap-led-v1c.webp',
alt: "Écran rond de 240 pixels d'une V1c : CLAQUEMENTS en haut, OFF en grands caractères, puis Nombre : 0 et Taper des mains",
lien: '/docs/software/arduino/explorer/son/microphone/claquements',
},
{
titre: 'Régler le microphone',
texte: 'La fenêtre de mesure, le volume et le décalage.',
image: '/img/software/arduino/jumelles/microphone-sonometre-v1c.webp',
alt: "Écran rond de 240 pixels d'une V1c : Son en titre, une jauge en arc de 30 à 100, 61.2 dB SPL au centre",
lien: '/docs/software/arduino/explorer/son/microphone/reglages',
ancres: ['la-fenêtre', 'le-volume', 'le-décalage-et-la-calibration'],
},
{
titre: 'La fréquence dominante',
texte: "La hauteur d'un son : un sifflement, une note.",
image: '/img/software/micropython/jumelles/microphone-sound-level-demo-v1c.webp',
alt: "L'écran rond affiche le niveau sonore",
lien: '/docs/software/arduino/explorer/son/microphone/frequence',
ancres: ['la-fréquence-dominante'],
},
{
titre: 'Les échantillons',
texte: "Le son brut, pour le tracer ou l'enregistrer.",
image: '/img/software/micropython/jumelles/microphone-sound-level-demo-v1c.webp',
alt: "L'écran rond affiche le niveau sonore",
lien: '/docs/software/arduino/explorer/son/microphone/echantillons',
ancres: ['les-échantillons'],
},
{
titre: 'Détecter la voix',
texte: "La LED verte s'allume tant que quelqu'un parle.",
image: '/img/software/micropython/jumelles/microphone-sound-level-demo-v1c.webp',
alt: "L'écran rond affiche le niveau sonore",
lien: '/docs/software/arduino/explorer/son/microphone/voix',
},
{
titre: 'Enregistrer le niveau sonore',
texte: "Le bruit d'une salle, une ligne toutes les 10 secondes dans un fichier.",
image: '/img/diagrams/daplink-usb.svg',
alt: "Schéma de l'interface USB de la carte et de son disque",
lien: '/docs/software/arduino/explorer/son/microphone/journal',
},
{
titre: 'Auto-test du buzzer',
texte: "La carte joue trois sons et vérifie qu'elle les entend.",
image: '/img/software/arduino/activites/buzzer-self-test-v1c.webp',
alt: "Écran rond de 240 pixels d'une V1c : TEST BUZZER en haut, OK en grands caractères verts, puis 3/3 sons et RESET : refaire",
lien: '/docs/software/arduino/explorer/son/microphone/auto-test',
ancres: ['buzzer-self-test'],
},
{
titre: 'Avec le pilote IMP34DT05',
texte: 'Tout ce que le composant sait faire, sans passer par la classe.',
image: '/img/software/arduino/jumelles/microphone-driver-imp34dt05-v1c.webp',
alt: "Écran rond de 240 pixels d'une V1c : Son en titre, une jauge en arc de 30 à 100, 56.3 dB SPL au centre",
lien: '/docs/software/arduino/explorer/son/microphone/pilote',
ancres: ['avec-le-driver-imp34dt05'],
},
];

<!-- cspell:ignore activites Dbfs dbfs lécran -->

# Microphone

Le [microphone IMP34DT05](/docs/hardware/main-components/sensors/imp34dt05), présent sur les trois releases (V1a, V1b et V1c), mesure le son en continu. La classe `SteamiMicrophone` en donne le niveau sonore, la fréquence la plus forte et les échantillons. Le microphone n'est pas sur le bus I²C : il est relié à deux broches du STM32WB55, `MIC_CLK` (PA3) et `MIC_IN` (PA10), et lu par le périphérique SAI1 avec un canal DMA. Le pilote de la bibliothèque convertit ce flot en échantillons de 16 bits, 16 000 par seconde, à chaque interruption du DMA (voir [Le pilote en bref](/docs/software/arduino/reference/exemples/imp34dt05#le-driver-en-bref) de la page IMP34DT05). La classe se crée donc sans `Steami.wire()`.

Si la compilation s'arrête sur `SteamiMicrophone.h: No such file or directory`, la bibliothèque STeaMi installée est trop ancienne : la mettre à jour (voir [Bibliothèques STeaMi](/docs/software/arduino/demarrer/installation)).

Les croquis viennent du dépôt [arduino-steami-sample](https://github.com/steamicc/arduino-steami-sample), où chacun est compilé pour la STeaMi et republié sous licence GPL-3.0. Au-dessus de chaque croquis, le bouton **Essayer sur la carte** envoie sur la carte le programme compilé. Chaque programme affiche ses mesures dans le moniteur série, à 115200 bauds.

Avant de commencer, installer la bibliothèque STeaMi : voir [Avant de commencer](/docs/software/arduino/reference/capteurs#avant-de-commencer) sur la page Les capteurs : classes et composants.

<AccueilCartes cartes={cartes} />

## La mémoire et l'arrêt

Le microphone ne prend pas sa mémoire au démarrage : les tampons du DMA, l'anneau des échantillons et le filtre sont réservés à la compilation, comme des variables globales, dès qu'un croquis utilise `SteamiMicrophone`. Deux croquis qui ne diffèrent que par le microphone ont montré un écart d'environ 4 900 octets sur la ligne des variables globales du compte rendu de compilation. Il n'y a donc pas, en Arduino, de message « pas assez de mémoire » pour le microphone : seul [`frequency()`](/docs/software/arduino/explorer/son/microphone/frequence) emprunte en plus environ 5 Ko de pile pendant son appel.

Un microphone qui n'envoie aucun son donne le message `E10` (voir [Le niveau sonore](/docs/software/arduino/explorer/son/microphone/niveau)) : l'objet n'essaie plus de le démarrer, et ses lectures renvoient aussitôt `NAN`, 0 ou `false`. Seul `end()` le remet à son état de départ. Si le flot de son s'interrompt pendant que le microphone tourne, la lecture suivante le redémarre une fois, puis attend sa première fenêtre ; si le son ne revient pas, elle renvoie `NAN`, la bibliothèque écrit le message `E10` et `status()` passe à `SteamiStatus::NOT_RESPONDING`.

`end()` arrête le microphone et libère SAI1, son canal DMA et les broches. L'objet revient à son état de départ, `SteamiStatus::NOT_STARTED` : sa lecture suivante redémarre le microphone. Pendant l'arrêt, les autres objets `SteamiMicrophone` lisent `NAN`, 0 ou `false`, jusqu'à leur propre `begin()`, ou jusqu'à ce qu'un autre objet, ou `steamiImp34dt05()`, redémarre le microphone : ils lisent alors de nouveau le flot partagé. `Steami.end()` arrête aussi le microphone et remet à 0 le décalage de la calibration `mi` ; `Steami.begin()` ne le redémarre pas : seul `micro.begin()`, ou la lecture d'un objet resté dans l'état `SteamiStatus::NOT_STARTED`, le redémarre.

Le pilote occupe SAI1, PLLSAI1 et le canal 1 du DMA1, et sa conversion prend environ 17 % du processeur tant que le microphone tourne (voir [Le pilote en bref](/docs/software/arduino/reference/exemples/imp34dt05#le-driver-en-bref) de la page IMP34DT05). La bibliothèque définit `DMA1_Channel1_IRQHandler()` dans tout croquis qui l'utilise : un croquis ou une autre bibliothèque qui définit cette fonction obtient une erreur `multiple definition` à l'édition des liens. Le <a href={`https://github.com/steamicc/arduino-steami-lib/blob/${exemplesArduino.version}/lib/im34dt05/README.md#limitations`}>README du pilote</a> donne l'option `-DSTEAMI_IMP34DT05_NO_DMA_IRQ_HANDLER` qui retire celle de la bibliothèque.

**En faire un projet** : [Sonomètre](/docs/software/arduino/projets/instruments/sound-meter), [Accordeur](/docs/software/arduino/projets/musique/tuner), [Interrupteur à claquement](/docs/software/arduino/projets/objets/clap-led).

## Voir aussi

- La même page [en MicroPython](/docs/software/micropython/explorer/son/microphone) et [en blocs](/docs/software/blocs/explorer/son/microphone).
