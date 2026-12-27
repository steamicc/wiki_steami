---
title: Les modules du kit B
sidebar_position: 6.5
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore Keycap Haptic -->

# Les modules du kit B de KittenBot

Ce que répondent les modules du kit B : capteurs, actionneurs et module d'alimentation. Chaque information porte son origine :

- **Relevé** : lu sur les vrais modules, avec un seul exemplaire de la plupart d'entre eux.
- **Norme** : écrit dans le [catalogue des services Jacdac](https://jacdac.github.io/jacdac-docs/services/), sans vérification sur le module quand rien d'autre n'est dit.
- **À confirmer** : pas encore essayé.

Sauf pour le capteur à ultrasons, les relevés ont été faits avec une V1b. Les pilotes n'ont pas encore été essayés sur une V1c avec ces modules.

<TOCInline toc={toc} />

<PhotosJacdac
modules={[
'env-sensor',
'accelerometer',
'ultrasonic-sensor',
'relay',
'haptic-output',
'servo',
'rgb-strip',
'power',
]}
/>

## Services {#services}

Les services et les numéros de produit sont relevés, sauf le numéro de produit du capteur à ultrasons.

| Module            | Services                                                | Numéro de produit |
| ----------------- | ------------------------------------------------------- | ----------------- |
| Env Sensor        | température `0x1421BAC7`, humidité `0x16C810B8`         | 998683858         |
| Accelerometer     | accéléromètre `0x1F140409`                              | 1031216668        |
| Ultrasonic Sensor | distance `0x141A6B8A`                                   | 983895657         |
| Relay             | relais `0x183FE656`                                     | 830413461         |
| Haptic Output     | moteur vibrant `0x183FC4A2`                             | 837852806         |
| Servo             | servomoteur `0x12FC9103`, puis servomoteur `0x12FC9103` | 918447378         |
| RGB Strip         | ruban de LED `0x126F00E0`                               | 1033734884        |
| Power             | alimentation `0x1FA4C95A`, sur deux appareils à la fois | 1015787249        |

Le numéro de produit du capteur à ultrasons vient du [catalogue des modules Jacdac](https://github.com/microsoft/jacdac/blob/main/devices/kittenbot/ultrasonicsensorv10.json), et une [trace publique](https://github.com/microsoft/jacdac/issues/1353) enregistrée avec une autre carte donne le même. Il n'a pas été lu sur la STeaMi.

La bibliothèque reconnaît un module à ses services. Le capteur à ultrasons a le même que le Sonar Sensor du Climate Action Kit de Forward Education : avec les deux sur le bus, vérifier l'identifiant du module retenu.

## Capteurs qui dorment {#sommeil}

Après la mise sous tension, l'Env Sensor et l'Accelerometer dorment. Endormi, un capteur répond des zéros, d'anciennes valeurs ou rien, et l'accéléromètre n'envoie aucun geste.

[![Après la mise sous tension, le capteur dort : il répond des zéros ou ne répond pas. La carte écrit 1 dans son registre ; il se prépare pendant moins de 0,2 seconde, puis il est prêt et la mesure est valable. S'il redémarre, il se rendort et la bibliothèque recommence. Temps de réveil relevés : température 175 ms, humidité 109 ms, accéléromètre 77 ms.](/img/diagrams/jacdac-capteurs-qui-dorment.svg)](pathname:///img/diagrams/jacdac-capteurs-qui-dorment.svg)

| Registre | Rôle                                       | Origine                  |
| -------- | ------------------------------------------ | ------------------------ |
| `0x001`  | écrire 1 pour mesurer, 0 pour dormir       | norme, essayé sur le kit |
| `0x103`  | état : 0 prêt, 1 en préparation, 3 endormi | norme, 3 et 0 relevés    |

Temps de réveil relevés :

| Service       | Réveil |
| ------------- | ------ |
| Température   | 175 ms |
| Humidité      | 109 ms |
| Accéléromètre | 77 ms  |

Les premières forces de l'accéléromètre après le réveil sont trop petites, et l'état « prêt » peut arriver trop tôt. Pour le capteur à ultrasons, ce sommeil n'est pas confirmé ; les bibliothèques le traitent comme les deux autres. Elles réveillent un capteur à sa première utilisation, attendent environ 0,2 s, et recommencent si le module redémarre. Un capteur qui n'est toujours pas prêt après 0,5 s donne `nan` et sera réinterrogé à l'appel suivant.

## Température et humidité {#env}

| Service     | Registre `0x101`              | Origine |
| ----------- | ----------------------------- | ------- |
| Température | entier signé i22.10, en °C    | norme   |
| Humidité    | entier non signé u22.10, en % | norme   |

Le module répond, avec des valeurs plausibles. **À confirmer** : la justesse face à une référence, et la première lecture après un démarrage à froid.

## Accéléromètre {#accelerometre}

Le registre `0x101` donne trois entiers signés i12.20, en g (norme). Au repos, à plat, la force totale vaut environ 1 g (relevé).

### Axes et gestes {#axes}

La puce est montée sur le module tournée d'un quart de tour et retournée. Ses axes et ses noms de gestes ne sont donc pas ceux qu'attend un programme qui tient le module avec son texte lisible. La bibliothèque les corrige pour retrouver ceux de la micro:bit : x = −y, y = x, z = −z.

| Position du module           | Force brute | Code du geste, nom de la norme | Après correction       |
| ---------------------------- | ----------- | ------------------------------ | ---------------------- |
| À plat, composants au-dessus | z = +1 g    | `0x86`, `face_down`            | z = −1 g, `face_up`    |
| À plat, composants dessous   | z = −1 g    | `0x85`, `face_up`              | z = +1 g, `face_down`  |
| Bord gauche en bas           | y = +1 g    | `0x81`, `tilt_up`              | x = −1 g, `tilt_left`  |
| Bord droit en bas            | y = −1 g    | `0x82`, `tilt_down`            | x = +1 g, `tilt_right` |
| Bord haut en bas             | x = −1 g    | `0x83`, `tilt_left`            | y = −1 g, `tilt_down`  |
| Bord bas en bas              | x = +1 g    | `0x84`, `tilt_right`           | y = +1 g, `tilt_up`    |

Les forces brutes et les codes sont relevés. Les six positions n'ont pas encore été repassées avec les noms corrigés.

Les autres événements de la norme sont la chute libre (`0x87`), les seuils de force 3 g (`0x88`), 6 g (`0x89`), 8 g (`0x8A`) et 2 g (`0x8C`), et la secousse (`0x8B`). La secousse, 2 g et 3 g ont été relevés. **À confirmer** : la chute libre, 6 g et 8 g. La bibliothèque tient trois zéros d'un module éveillé pour une lecture valable, celle d'une chute libre.

## Relais {#relay}

| Registre | Contenu                           | Origine |
| -------- | --------------------------------- | ------- |
| `0x001`  | 1 pour fermer le contact, 0 sinon | norme   |

Le relais répond, et il a été entendu claquer. D'après KittenBot, le contact supporte au plus 5 V et 1 A : jamais le secteur. La bibliothèque lit l'état sur le module et ne referme pas d'elle-même un contact ouvert par un redémarrage.

**À confirmer** : le besoin d'un module Power.

## Vibreur {#haptic}

La commande `0x80` porte des paires (durée par pas de 8 ms, intensité de 0 à 255). Un corps vide arrête la vibration (norme). La vibration a été sentie. La bibliothèque limite une vibration à 10 s.

Ce module redémarre de lui-même : une fois en 2 min au repos, 7 fois en 2 min pendant que le programme lisait les autres modules (un exemplaire, un seul essai). Aucun autre module de la chaîne n'a redémarré pendant cet essai.

**À confirmer** : les vibrations de plus de 2 s, réparties sur plusieurs paires, et le besoin d'un module Power.

## Servomoteur à deux sorties {#servo}

Le module annonce **deux services servomoteur**, un par sortie (relevé). Les bibliothèques proposent donc un objet par sortie, choisie à la création : `Servo(output=1)` et `Servo(output=2)` en MicroPython.

| Registre | Contenu                  | Origine |
| -------- | ------------------------ | ------- |
| `0x001`  | 1 pour activer la sortie | norme   |
| `0x002`  | angle en degrés, i16.16  | norme   |

La bibliothèque écrit l'angle avant d'activer la sortie, pour que le bras aille directement à sa place.

**Aucun servomoteur n'a encore été branché** : les essais ne vérifient que les réponses du module. À confirmer : la sortie qui correspond au premier service, la plage d'angle réelle, et la position à 0°, 90° et 180°.

## Ruban de LED {#strip}

Le ruban se commande par de petits programmes lumineux (commande `0x81`), qui remplissent le ruban puis l'affichent (norme). Seuls le service et le numéro de produit ont été relevés ; les registres suivants et leurs valeurs par défaut sont ceux de la norme :

| Registre | Contenu         | Valeur par défaut |
| -------- | --------------- | ----------------- |
| `0x001`  | luminosité      | 15 sur 255        |
| `0x007`  | courant maximal | 200 mA            |
| `0x081`  | nombre de LED   | 15                |

La bibliothèque limite le courant des LED à 60 mA, partagés avec les anneaux. Ce plafond est un choix de la bibliothèque, pas une garantie : le courant réellement disponible sur le connecteur de la carte est estimé entre 20 et 50 mA, voir [Alimentation](./alimentation.md#courant). Pour un ruban, brancher un module Power. Le module commande **32 LED au plus** (mesuré) : une longueur plus grande est acceptée, puis relue à 32. La bibliothèque accepte jusqu'à 75, pour qu'une image entière tienne dans une trame, sans prévenir de cette limite, et attend l'accusé de réception de chaque image.

**Aucun ruban n'a encore été vu allumé.** À confirmer : l'accusé de réception d'une image par le vrai module et la lumière obtenue avec 60 mA. Écrire la longueur ne fait pas redémarrer le module (mesuré).

## Module Power {#power}

Un module Power compte pour **deux appareils** sur le bus, un par canal (relevé). La bibliothèque regarde les deux.

| Registre | Contenu                                                                    | Origine         |
| -------- | -------------------------------------------------------------------------- | --------------- |
| `0x001`  | alimentation autorisée                                                     | norme           |
| `0x181`  | état : 0 refusé, 1 alimente, 2 surcharge, 3 une autre source alimente déjà | norme, 1 relevé |

Il diffuse aussi à tous les modules d'alimentation une trame de coordination, environ deux fois par seconde (relevé).

Une partie de ces trames arrive avec un CRC faux : le 11ᵉ octet vaut `0xFE` au lieu de `0xAA`, toujours au même endroit (relevé en écoutant la ligne, sur une V1c et une V1b). Ce n'est pas une panne. Dans le [programme de référence de Microsoft](https://github.com/microsoft/jacdac-padauk/blob/main/jd/jdheader.asm), un canal qui reconnaît la trame de l'autre ouvre son interrupteur sur la ligne de données pendant sept bits. La trame devient illisible de l'autre côté, et les deux canaux peuvent alimenter en même temps. Le programme de KittenBot n'est pas public : qu'il reprenne ce mécanisme est une déduction. Les bibliothèques ignorent ces trames, comme toute trame au CRC faux.

Il n'existe pas de méthode pour le couper. Quand il alimente seul la chaîne, lui écrire « non autorisé » le coupe aussi, et il ne revient qu'après avoir débranché puis rebranché son chargeur (relevé).

Branché sur un chargeur, avec un câble sans conducteur 5 V vers la carte, il a alimenté seul une chaîne de neuf modules du kit A pendant 90 s sans redémarrage, une fois retirés deux Keycap Button fragiles. Avec ces deux boutons, les redémarrages continuaient : un module Power ne les supprime donc pas tous. Le détail est dans [Modules qui redémarrent](./redemarrages.md#alimentation). Sans module Power, la bibliothèque invite à le brancher (message J05) à la première utilisation d'un relais, d'un servomoteur ou d'un ruban de LED.

**À confirmer** : un événement de surcharge, et la tension du rail 5 V quand le module et la carte alimentent ensemble la ligne.

## Capteur à ultrasons {#ultrasons}

Le registre `0x101` donne la distance, en mètres, u16.16 (norme). La classe est `UltrasonicSensor` en MicroPython et `JacdacUltrasonicSensor` en Arduino.

:::warning Ne reste pas sur le bus de la STeaMi
Le capteur apparaît brièvement, puis se tait, voyant éteint. Les autres modules de la chaîne continuent de fonctionner, et la distance lue vaut alors `nan`. Suivi : [micropython-steami-lib#866](https://github.com/steamicc/micropython-steami-lib/issues/866).
:::

Relevé avec deux exemplaires, sur une V1c et sur une V1b, chaque fois avec un module Power sur la chaîne :

- deux apparitions enregistrées, où le capteur émet moins d'une seconde (la bibliothèque le déclare disparu 2 s après sa dernière trame) ;
- lors de l'une d'elles, des lectures de 0 cm puis 579 cm, dont la justesse n'a pas été contrôlée.

Sur une micro:bit, le capteur fonctionne. La [trace publique](https://github.com/microsoft/jacdac/issues/1353), relevée sur une autre carte, montre 10 redémarrages en 27 s, chacun peu après une diffusion de la carte hôte.

La cause n'est pas connue. Deux pistes, non vérifiées : une trame adressée à tout un groupe de modules, comme celle du module Power, ferait planter son programme ; ou le 5 V du connecteur ne lui suffirait pas. À essayer en premier : le capteur seul, sans module Power.

## Ce qui n'a pas été relevé sur ce kit

L'intervalle d'annonce, la réponse à la demande d'annonce, la copie des événements et la signification du voyant ont été relevés sur le [kit A](./kit-a.md). Ils restent à confirmer sur les modules du kit B.

## Voir aussi

- [Les modules du kit A](./kit-a.md) : le comportement relevé sur les six premiers modules.
- [Alimentation](./alimentation.md) : le courant que la carte peut fournir.
- [Émulateur de modules](./emulateur.md) : les modules du kit B simulés par une seconde STeaMi.
- [Essais au banc restants](https://github.com/steamicc/micropython-steami-lib/issues/869).
