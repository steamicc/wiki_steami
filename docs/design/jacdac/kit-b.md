---
title: Les modules du kit B
sidebar_position: 12
description: "Capteurs, actionneurs et module d'alimentation du kit B de KittenBot : ce qui est mesuré sur les modules, ce qui vient de la norme et ce qui reste à confirmer."
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore Keycap Haptic Forward -->

# Les modules du kit B de KittenBot

Ce que répondent les modules du kit B : capteurs, actionneurs et module d'alimentation. Chaque information porte son origine :

- **Mesuré** (« relevé » dans la suite) : lu sur les vrais modules, avec un seul exemplaire de la plupart d'entre eux.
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

La bibliothèque reconnaît un module à ses services. Le capteur à ultrasons a le même que le Sonar Sensor du Climate Action Kit de Forward Education : voir [Les modules du Climate Action Kit](./kit-climat.md#memes-classes).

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

Les premières forces de l'accéléromètre après le réveil sont trop petites, et l'état « prêt » peut arriver trop tôt. Pour le capteur à ultrasons, ce sommeil n'est pas confirmé ; les bibliothèques le traitent comme les deux autres. Elles réveillent un capteur à sa première utilisation, attendent environ 0,2 s, et recommencent si le module redémarre : en arrière-plan dès que la carte a lu l'annonce du redémarrage, pour qu'un geste fait avant le prochain appel soit entendu, puis au prochain appel. Un capteur qui n'est toujours pas prêt après 0,5 s donne `nan` et sera réinterrogé à l'appel suivant.

Le réveil se lit dans [`jacdac_sensor.py`][pysensor] et [`JacdacSensorModule.cpp`][sensor] :

1. Écrire 1 dans le registre `0x001` de chaque service du module.
2. Lire le registre `0x103` de chaque service jusqu'à la valeur 0. Un service qui ne répond pas à ce registre est tenu pour prêt.
3. Tant qu'un service n'est pas prêt, lui envoyer la commande de lecture `0x1101` toutes les 20 ms et jeter la réponse. L'Env Sensor reste « en préparation » tant qu'aucune lecture ne lui est demandée (relevé).
4. Après 0,5 s sans état « prêt », abandonner : ce service et les suivants du module donnent `nan`, et le réveil reprend à l'appel suivant.
5. Sinon, attendre que 0,2 s se soient écoulées depuis le début, pour laisser passer les premières mesures.

Un capteur qui vient de redémarrer dort de nouveau, et la bibliothèque ne le sait qu'à son annonce. Endormis, certains capteurs répondent 0. Les deux bibliothèques ne rendent donc un 0 qu'après avoir lu l'état du capteur (registre `0x103`) :

- le capteur mesure : c'est un vrai 0 (trois zéros de l'accéléromètre sont une chute libre) ;
- il dort : il est réveillé, ce qui dure environ 0,2 s, et l'appel rend sa première vraie mesure ;
- il dort encore, ou son état ne répond pas : `nan` ;
- il n'a jamais dit son état : le 0 est rendu tel quel, sans autre demande. L'état de l'accéléromètre est toujours demandé.

**Mesuré** en MicroPython sur une V1b, le 2026-12-29 : l'Env Sensor du kit B, redémarré 5 fois et lu toutes les 100 ms, donne 175 lectures sans aucun 0, dont 29 `nan` ; lu toutes les 10 ms, 1 000 lectures sans aucun 0, dont 70 `nan`. Lu sans ce contrôle, ce vrai capteur ne donne pas de 0 non plus : le 0 d'un capteur endormi n'a été reproduit que sur les capteurs de distance de l'[émulateur](./emulateur.md) ([micropython-steami-lib#986](https://github.com/steamicc/micropython-steami-lib/pull/986), [arduino-steami-lib#777](https://github.com/steamicc/arduino-steami-lib/pull/777)).

## Température et humidité {#env}

| Service     | Registre `0x101`              | Origine |
| ----------- | ----------------------------- | ------- |
| Température | entier signé i22.10, en °C    | norme   |
| Humidité    | entier non signé u22.10, en % | norme   |

Le module répond, avec des valeurs plausibles. **Mesuré** sur une V1b, en MicroPython : 2 000 lectures de suite de la température et de l'humidité, toutes répondues, en 35 ms au plus. Les redémarrages du vibreur voisin ne les perturbent pas.

**À confirmer** : la justesse face à une référence, et la première lecture après un démarrage à froid.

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

Les forces brutes et les codes sont relevés. **Mesuré** sur une V1b, le 2026-12-29 : les six positions donnent les noms corrigés en MicroPython, avec 0,93 à 1,07 g sur l'axe attendu. En Arduino, cinq positions tenues sont lues justes, et la sixième (bord bas en bas) n'a été vue que par son geste.

Les autres événements de la norme sont la chute libre (`0x87`), les seuils de force 3 g (`0x88`), 6 g (`0x89`), 8 g (`0x8A`) et 2 g (`0x8C`), et la secousse (`0x8B`). Tous ont été relevés. **Mesuré** : trois chutes d'environ 40 cm sur un coussin donnent trois chutes libres, en MicroPython comme en Arduino. Avec des chutes plus courtes, la force n'est pas descendue sous 0,44 g et aucune chute libre n'a été annoncée. La bibliothèque tient trois zéros d'un module éveillé pour une lecture valable, celle d'une chute libre.

## Relais {#relay}

| Registre | Contenu                           | Origine |
| -------- | --------------------------------- | ------- |
| `0x001`  | 1 pour fermer le contact, 0 sinon | norme   |

Le relais répond, et il a été entendu claquer : 20 clics pour 10 cycles, en MicroPython comme en Arduino. D'après KittenBot, le contact supporte au plus 5 V et 1 A : jamais le secteur. La bibliothèque lit l'état sur le module et ne referme pas d'elle-même un contact ouvert par un redémarrage, ni au prochain appel ni en arrière-plan : le programme le referme s'il en a besoin.

**Mesuré** sur une V1b, avec six modules sur la chaîne : le relais fonctionne aussi sans module Power (5 cycles, 10 clics). Le message J05 s'affiche alors, et disparaît avec le module Power.

## Vibreur {#haptic}

La commande `0x80` porte des paires (durée par pas de 8 ms, intensité de 0 à 255). Un corps vide arrête la vibration (norme). La vibration a été sentie. La bibliothèque limite une vibration à 10 s.

**Mesuré** sur une V1b, en MicroPython et en Arduino : une vibration de 3 s, répartie sur deux paires, est continue, et `vibrate(0)` arrête une vibration en cours. En MicroPython, une vibration de 5 s est continue elle aussi. Sans module Power, le vibreur fonctionne : sur 11 vibrations, une seule a été coupée par un redémarrage du module.

### Un module qui redémarre de lui-même {#haptic-redemarrages}

**Mesuré** sur le seul exemplaire disponible, dans la chaîne du kit B branchée sur une V1b, sans aucune commande de vibration :

| Situation                                         | Durée  | Redémarrages du vibreur |
| ------------------------------------------------- | ------ | ----------------------- |
| Repos, la carte ne fait que s'annoncer            | 5 min  | 3                       |
| Chaque service lisible lu 10 fois par seconde     | 5 min  | 38                      |
| Mêmes lectures, autres passes en Arduino          | 5 min  | de 16 à 54              |
| Mêmes lectures en MicroPython                     | 10 min | de 37 à 40              |
| Valeurs reçues en envoi automatique, sans lecture | 5 min  | 14                      |

- À chaque redémarrage, le module se tait de 300 à 1 100 ms, 600 ms en médiane (58 redémarrages en 7 min).
- Les corrections de forme des trames de la carte (silences dans une trame, 1 ms entre deux trames) n'ont rien changé à ces nombres. Les essais sont dans [Ce que tolèrent les vrais modules](./tolerances.md#vibreur), qui décrit aussi une fenêtre de 0,3 à 2 ms après une trame d'un module pendant laquelle une trame de la carte triple ces redémarrages.
- Le vibreur redémarre aussi sous MakeCode. Voir [Modules qui redémarrent](./redemarrages.md).

La cause n'est pas connue.

### Un bruit de moteur pendant les lectures {#bruit}

**Mesuré** avec la même chaîne et un micro posé à côté : un bruit de 1,0 à 2,2 kHz apparaît dès que la carte lit les modules, en Arduino comme en MicroPython, alors qu'aucune commande n'est envoyée au vibreur, au relais ni au servomoteur. L'enregistrement montre des sons de 0,2 à 1,3 s dont la fréquence monte en 100 ms puis se stabilise : la signature d'un moteur, pas d'un relais. Il y a du son pendant 59 % du temps à 10 lectures par seconde, 20 % à 2 lectures par seconde, et 0 à 3 % au repos. L'accéléromètre du kit le perçoit aussi.

**Supposé** : ce bruit vient du vibreur. À confirmer en refaisant l'essai sans lui. Suivi : [micropython-steami-lib#855](https://github.com/steamicc/micropython-steami-lib/issues/855).

## Servomoteur à deux sorties {#servo}

Le module annonce **deux services servomoteur**, un par sortie (relevé). Les bibliothèques proposent donc un objet par sortie, choisie à la création : `Servo(output=1)` et `Servo(output=2)` en MicroPython.

| Registre | Contenu                  | Origine |
| -------- | ------------------------ | ------- |
| `0x001`  | 1 pour activer la sortie | norme   |
| `0x002`  | angle en degrés, i16.16  | norme   |

La bibliothèque écrit l'angle avant d'activer la sortie, pour que le bras aille directement à sa place.

**Mesuré** avec de vrais servomoteurs sur une V1b, en MicroPython et en Arduino : le premier service commande la sortie S1 et le second la sortie S2, sans mélange entre les deux. Les positions à 0°, 90° et 180° sont justes à l'œil. Le module annonce des impulsions de 500 à 2 500 µs pour cette plage. Le servomoteur essayé vibre parfois en butée : cela vient de lui, pas du module. Relevé sans servomoteur : le registre d'angle rend 0 après une écriture de −30 ou −45, et 180 après 181, 200 ou 360. Le module borne donc l'angle entre 0° et 180°.

Après un redémarrage du module, les deux bibliothèques font la même chose :

- le dernier angle puis l'activation sont réécrits en arrière-plan pour chaque sortie, sans appel du programme, seulement si le module avait accusé réception des deux avant de redémarrer. Un angle ou une activation que le module n'a pas accusé n'est jamais réécrit en arrière-plan : la sortie reste coupée jusqu'au prochain appel, qui essaie de nouveau ;
- ces trames partent sans accusé. Si celle de l'angle se perd et que celle de l'activation arrive, le servomoteur est alimenté à l'angle de départ de son module, jusqu'au prochain appel ;
- le premier appel d'une méthode de l'objet, n'importe laquelle, réécrit ensuite l'angle et l'activation, avec accusé. L'activation ne part qu'une fois l'angle accusé ;
- seul le module qui avait reçu cet angle le retrouve : le bras d'un module branché à sa place ne bouge pas avant le prochain `set_angle()` (`setAngle()` en Arduino).

Voir [Modules qui redémarrent](./redemarrages.md#rattrapage).

## Ruban de LED {#strip}

Le ruban se commande par de petits programmes lumineux (commande `0x81`), qui remplissent le ruban puis l'affichent (norme). Seuls le service et le numéro de produit ont été relevés ; les registres suivants et leurs valeurs par défaut sont ceux de la norme :

| Registre | Contenu         | Valeur par défaut |
| -------- | --------------- | ----------------- |
| `0x001`  | luminosité      | 15 sur 255        |
| `0x007`  | courant maximal | 200 mA            |
| `0x081`  | nombre de LED   | 15                |

La bibliothèque limite le courant des LED à 60 mA, partagés à parts égales avec les anneaux (voir [Ce que les bibliothèques règlent](./kit-a.md#budget)). Ce plafond est un choix de la bibliothèque, pas une garantie : le courant réellement disponible sur le connecteur de la carte est estimé entre 20 et 50 mA, voir [Alimentation](./alimentation.md#courant). Pour un ruban, brancher un module Power. Le module commande **32 LED au plus** (mesuré) : une longueur plus grande est acceptée, puis relue à 32. La bibliothèque accepte jusqu'à 75, pour qu'une image entière tienne dans une trame, sans prévenir de cette limite, et attend l'accusé de réception de chaque image.

Une image part dans une seule commande `0x81`, sous la forme d'un programme lumineux : `D0 C0`, le nombre de LED, trois octets par LED, puis `D5 00` pour l'afficher. Après un redémarrage du module, les deux bibliothèques réécrivent en arrière-plan la longueur (seulement si un appel du programme avait dû l'écrire, le module en rendant une autre), la luminosité, le courant maximal puis la dernière image, comme pour l'[anneau](./kit-a.md#budget). Le premier appel d'une méthode réécrit ensuite le tout, avec accusé. Un ruban qui redémarre parce que son image demande trop de courant est réécrit en arrière-plan trois fois de suite au plus, à 2 s d'écart, puis laissé éteint. Cette borne ne vaut que pour l'arrière-plan : un programme qui appelle l'objet en boucle réécrit l'image à chaque redémarrage. Dans les deux cas, brancher un module Power.

**Aucun ruban n'a encore été vu allumé.** À confirmer : l'accusé de réception d'une image par le vrai module et la lumière obtenue avec 60 mA. Écrire la longueur ne fait pas redémarrer le module (mesuré).

## Module Power {#power}

Un module Power compte pour **deux appareils** sur le bus, un par canal (relevé). La bibliothèque regarde les deux.

| Registre | Contenu                                                                    | Origine         |
| -------- | -------------------------------------------------------------------------- | --------------- |
| `0x001`  | alimentation autorisée                                                     | norme           |
| `0x181`  | état : 0 refusé, 1 alimente, 2 surcharge, 3 une autre source alimente déjà | norme, 1 relevé |

Il diffuse aussi à tous les modules d'alimentation une trame de coordination, environ deux fois par seconde (relevé).

Une partie de ces trames arrive avec un CRC faux : le 11ᵉ octet vaut `0xFE` au lieu de `0xAA`, toujours au même endroit (relevé en écoutant la ligne, sur une V1c et une V1b). Une trame altérée relevée :

```text
15 59 04 05 5A C9 A4 1F AA AA FE AA 00 3D 80 00
```

Ce n'est pas une panne. Dans le [programme de référence de Microsoft](https://github.com/microsoft/jacdac-padauk/blob/main/jd/jdheader.asm), un canal qui reconnaît la trame de l'autre ouvre son interrupteur sur la ligne de données pendant sept bits. La trame devient illisible de l'autre côté, et les deux canaux peuvent alimenter en même temps. Le programme de KittenBot n'est pas public : qu'il reprenne ce mécanisme est une déduction. Les bibliothèques ignorent ces trames, comme toute trame au CRC faux.

Les bibliothèques n'ont pas de méthode pour le couper. Écrire 0 dans le registre `0x001` le coupe bien (relevé), mais quand il alimente seul la chaîne il se coupe lui aussi, et ne revient qu'après avoir débranché puis rebranché son chargeur (relevé).

Le module Power est le plus stable de la chaîne : un seul redémarrage en 12 min de comptage, et aucune réaction aux essais de forme de trame qui font redémarrer les autres modules (voir [Ce que tolèrent les vrais modules](./tolerances.md)).

Branché sur un chargeur, avec un câble sans conducteur 5 V vers la carte, il a alimenté seul une chaîne de neuf modules du kit A pendant 90 s sans redémarrage, une fois retirés deux Keycap Button fragiles. Avec ces deux boutons, les redémarrages continuaient : un module Power ne les supprime donc pas tous. Le détail est dans [Modules qui redémarrent](./redemarrages.md#alimentation). Sans module Power, la bibliothèque invite à le brancher (message J05) à la première utilisation d'un relais, d'un servomoteur ou d'un ruban de LED.

### Une chaîne qui s'éteint {#power-coupure}

**Relevé** sur une V1b, le 2026-12-29 : dans la chaîne sans son chargeur, le module Power éteint les voyants de tous les autres modules, et la carte ne reçoit plus aucune annonce. Une fois le module retiré, ou son chargeur rebranché, les autres modules reviennent. L'essai a été fait avec un seul module Power.

Il s'est aussi coupé chargeur branché, et il a fallu le rallumer à la main. **Mesuré** ensuite en Arduino, en surveillant la chaîne :

| Situation                                       | Durée | Coupures         |
| ----------------------------------------------- | ----- | ---------------- |
| Repos, sans servomoteur                         | 2 min | 0                |
| Deux servomoteurs alimentés, immobiles          | 2 min | 0                |
| Deux servomoteurs en mouvement                  | 2 min | 1, d'environ 1 s |
| Deux servomoteurs en mouvement, modules écartés | 4 min | 0                |

Aucune surcharge n'a été signalée. **Supposé** : les pastilles nues de deux modules se touchent quand les modules bougent, et le module Power se protège. Le contact n'a pas été provoqué exprès, pour ne pas abîmer un module. Suivi : [micropython-steami-lib#1036](https://github.com/steamicc/micropython-steami-lib/issues/1036).

**À confirmer** : un événement de surcharge, et la tension du rail 5 V quand le module et la carte alimentent ensemble la ligne.

## Capteur à ultrasons {#ultrasons}

Le registre `0x101` donne la distance, en mètres, u16.16 (norme). La classe est `UltrasonicSensor` en MicroPython et `JacdacUltrasonicSensor` en Arduino.

:::warning Ne reste pas sur le bus de la STeaMi
Le capteur apparaît brièvement, puis se tait, voyant éteint. Les autres modules de la chaîne continuent de fonctionner, et la distance lue vaut alors `nan`. Suivi : [micropython-steami-lib#866](https://github.com/steamicc/micropython-steami-lib/issues/866).
:::

**Mesuré** avec deux exemplaires, sur une V1c et sur une V1b, chaque fois avec un module Power sur la chaîne :

- les deux capteurs restent éteints, branchés seuls à tour de rôle ou au milieu d'une chaîne dont les autres modules fonctionnent. Le câble est donc hors de cause ;
- deux apparitions d'un même exemplaire sont enregistrées dans les journaux d'écoute de la V1b. La bibliothèque déclare un module disparu 2 s après sa dernière trame :

| Apparition                             | Lectures                                   | Déclaré disparu |
| -------------------------------------- | ------------------------------------------ | --------------- |
| à 160,7 s                              | 0,0 cm, puis 579,3 cm, plus rien à 161,3 s | à 163,3 s       |
| à 54,8 s, compteur de redémarrages à 1 | non enregistrées                           | à 57,5 s        |

La justesse des deux lectures n'a pas été contrôlée. Le capteur peut donc démarrer sur la STeaMi et envoyer une mesure, puis il s'arrête.

Sur une micro:bit, le capteur fonctionne. La [trace publique](https://github.com/microsoft/jacdac/issues/1353), relevée sur une autre carte, le montre pourtant instable. Sur les 27 s où il est présent :

- il redémarre 10 fois, les autres modules jamais ;
- sa première annonce arrive chaque fois 234 à 279 ms après une diffusion de la carte hôte, envoyée toutes les 510 ms environ ;
- environ une diffusion sur cinq est suivie d'un redémarrage.

La carte hôte de cette trace envoie son annonce et une commande `reset_in` à quelques millisecondes d'écart : la trace ne dit pas laquelle des deux compte.

La cause n'est pas connue. Deux pistes, toutes deux **supposées** :

1. Une trame adressée à tout un groupe de modules ferait planter le programme du capteur. Le module Power en envoie environ deux par seconde, et les deux chaînes essayées en avaient un. Reste inexpliqué : sur la micro:bit le capteur repart à chaque fois, sur la STeaMi il reste muet.
2. Le 5 V du connecteur ne lui suffirait pas. C'est moins probable : le module Power alimentait les chaînes, et la puce de mesure vue sur le module (RCWL-9610) ne demande que 2 à 3 mA, dès 2,8 V.

Ni le schéma ni le firmware de ce module ne sont publics. Aucun des essais prévus n'est encore fait ; dans l'ordre :

1. le capteur seul sur la STeaMi, sans module Power ;
2. puis avec le module Power ajouté ;
3. le capteur et le module Power sur son chargeur, sans aucune carte ;
4. le capteur alimenté par l'adaptateur du micro:bit, relié à la STeaMi par un câble sans 5 V ;
5. le même capteur sur le micro:bit, avec et sans module Power.

## Ce que ces modules tolèrent {#tolerances}

Deux points propres au kit B :

- sans impulsion de fin, les capteurs du kit B ne répondent presque jamais à une question, alors que les modules du kit A y répondent. Les nombres sont dans [Ce que tolèrent les vrais modules](./tolerances.md#fin) ;
- cinq modules de la chaîne ont redémarré ensemble en une demi-seconde, à trois reprises (une fois en Arduino, deux en MicroPython), sans que l'incident puisse être provoqué à la demande. **Supposé** : une chute du 5 V de la ligne, ou le flash d'une autre carte branchée sur le même concentrateur USB. Le détail est dans [Modules qui redémarrent](./redemarrages.md).

## Ce qui n'a pas été relevé sur ce kit

L'intervalle d'annonce, la réponse à la demande d'annonce, la copie des événements et la signification du voyant ont été relevés sur le [kit A](./kit-a.md). Ils restent à confirmer sur les modules du kit B.

Essais au banc encore à faire, suivis dans [micropython-steami-lib#869](https://github.com/steamicc/micropython-steami-lib/issues/869) :

| Module        | Essai                                                                                     |
| ------------- | ----------------------------------------------------------------------------------------- |
| Env Sensor    | Température et humidité face à une référence, première lecture après un démarrage à froid |
| RGB Strip     | Un vrai ruban, la lumière obtenue avec 60 mA                                              |
| Power         | Une surcharge                                                                             |
| Haptic Output | La cause de ses redémarrages                                                              |
| Tous          | Les mêmes essais sur une V1c                                                              |

Les suites de tests et leurs résultats sont décrits dans [Essayer la bibliothèque](./essais.md).

## Voir aussi

- [Les modules du kit A](./kit-a.md) : le comportement relevé sur les six premiers modules.
- [Les modules du Climate Action Kit](./kit-climat.md) : les modules de Forward Education et leur comportement relevé.
- [Alimentation](./alimentation.md) : le courant que la carte peut fournir.
- [Émulateur de modules](./emulateur.md) : les modules du kit B simulés par une seconde STeaMi.

[pysensor]: https://github.com/steamicc/micropython-steami-lib/blob/main/lib/jacdac/jacdac_sensor.py
[sensor]: https://github.com/steamicc/arduino-steami-lib/blob/main/lib/jacdac/src/JacdacSensorModule.cpp
