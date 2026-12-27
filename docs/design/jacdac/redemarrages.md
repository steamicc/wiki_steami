---
title: Modules qui redémarrent
sidebar_position: 7
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore Keycap -->

# Modules qui redémarrent

Un module peut redémarrer en plein programme, sans qu'on le débranche. Cette page rassemble les causes trouvées, la piste en cours, et la méthode pour chercher.

<TOCInline toc={toc} />

## Ce qu'on voit

- Le voyant du module fait un éclat long au milieu des éclats brefs.
- Un appui long compte pour deux : le module redémarré envoie un nouvel « appui ».
- La position d'un Rotary Button saute.
- Un anneau s'éteint ou reprend sa luminosité de départ, jusqu'à ce que le programme le règle de nouveau.

Les bibliothèques reconnaissent le redémarrage au [compteur des annonces](./trames.md#compteur) et règlent le module à nouveau. Elles ne peuvent pas rendre un appui perdu.

## Causes établies

Toutes trois venaient de la façon dont la carte émettait. Elles sont corrigées dans les bibliothèques, et valent pour tout nouveau pilote.

| Cause                                  | Mesure avant et après correction         |
| -------------------------------------- | ---------------------------------------- |
| Pauses de la trame hors de la norme    | 29 puis 9 redémarrages, 4 essais de 25 s |
| Aucune annonce de la carte             | 21 en 130 s, puis 1 en 174 s             |
| Vide de 63 µs avant l'impulsion de fin | 23 en 30 s de lectures, puis 0           |

La troisième concernait surtout un Slider, et seulement en MicroPython ; voir [Le vide avant la fin](./steami.md#vide). Les deux premières ont été mesurées avec un Rotary Button et un Magnet Sensor.

## Piste en cours : des modules sensibles au 5 V de la carte {#alimentation}

Ces corrections faites, les redémarrages qui restent viennent surtout des **Keycap Button**. Un Rotary Button et un Slider redémarrent aussi, bien plus rarement. Les redémarrages dépendent de l'exemplaire et de ce qui alimente la ligne.

### Changer d'alimentation

Un module Power du kit B, relié à un chargeur, a été ajouté à la chaîne. Il peut l'alimenter avec la carte, ou seul si le câble qui part de la carte n'a pas de conducteur 5 V. Le tableau donne le nombre de redémarrages en 90 s pour quatre Keycap Button, désignés par le début de leur identifiant :

| Alimentation de la chaîne                      | `910e` | `a687` | `5bed` | `2b0e` |
| ---------------------------------------------- | ------ | ------ | ------ | ------ |
| Carte seule                                    | absent | 45     | 17     | 5      |
| Carte et module Power                          | absent | 38     | 22     | 6      |
| Module Power seul                              | absent | 12     | 0      | 0      |
| Carte et module Power, retour au premier câble | absent | 41     | 17     | 1      |
| Carte et module Power, autre câble             | 42     | 40     | 20     | 1      |
| Module Power seul                              | 47     | 11     | 0      | 0      |
| Carte et module Power                          | retiré | retiré | 20     | 0      |
| Module Power seul                              | retiré | retiré | 0      | 0      |

[![Nombre de redémarrages en 90 secondes de trois Keycap Button. a687 : 45 avec la carte seule, 38 avec la carte et un module Power, 12 avec le module Power seul. 5bed : 17, 22 et 0. 2b0e : 5, 6 et 0. Sans le 5 V de la carte, ils redémarrent beaucoup moins. Un quatrième bouton, 910e, redémarre autant dans les deux cas.](/img/diagrams/jacdac-redemarrages-alimentation.svg)](pathname:///img/diagrams/jacdac-redemarrages-alimentation.svg)

Aucun des autres modules (curseurs, bouton rotatif, aimants, capteur de lumière, anneau) n'a redémarré pendant ces essais de 90 s. Des essais plus longs en ont montré deux autres : voir [Une carte qui se tait](#muette).

### Un seul module

Branché seul sur la carte, `5bed` redémarre encore : 10 fois en 90 s, et 3 fois en 48 s quand la carte n'envoie aucune trame. Dans les mêmes conditions, `2b0e` n'a pas redémarré.

Cette mesure de 90 s était trop courte. Des essais plus longs montrent que `2b0e`, seul sur la carte et lu 20 fois par seconde, redémarre environ 2 fois par minute :

| Bibliothèque                     | Son (`tone()`) | Durée  | Redémarrages | Par minute |
| -------------------------------- | -------------- | ------ | ------------ | ---------- |
| MicroPython                      | non            | 16 min | 32           | 2,0        |
| Arduino                          | non            | 16 min | 27           | 1,7        |
| Arduino                          | oui            | 15 min | 33           | 2,2        |
| Arduino, trames envoyées par DMA | oui            | 15 min | 33           | 2,2        |

Les écarts sont trop faibles pour mettre en cause une bibliothèque ou le son. Avec 100 lectures par seconde, les deux versions Arduino donnent 39 et 34 redémarrages en 15 min : lire plus souvent ne change pas nettement le rythme.

### Une carte qui se tait {#muette}

Pour savoir si les trames de la carte sont en cause, un programme témoin écoute les annonces sans jamais rien envoyer. Il a été comparé à deux versions de la bibliothèque Arduino, qui lisent les modules et jouent un son. La chaîne comptait onze modules : trois Keycap Button, un Rotary Button, deux Sliders, deux Magnet Sensors, un Light Sensor, un RGB Ring et un module Power. Les programmes se sont succédé en alternance sur la même V1c, sans toucher au montage. Le tableau donne le nombre de redémarrages, et entre parenthèses le nombre par minute :

| Module               | Arduino, 12 min | Arduino avec DMA, 12 min | Carte muette, 8 min |
| -------------------- | --------------- | ------------------------ | ------------------- |
| Keycap Button `a687` | 353 (29,4)      | 336 (28,0)               | 126 (15,8)          |
| Keycap Button `5bed` | 170 (14,2)      | 176 (14,7)               | 167 (20,9)          |
| Keycap Button `2b0e` | 56 (4,7)        | 45 (3,8)                 | 8 (1,0)             |
| Rotary Button `f096` | 17 (1,4)        | 14 (1,2)                 | 62 (7,8)            |
| Slider `73f2`        | 1 (0,1)         | 0                        | 15 (1,9)            |

Le module Power a redémarré une fois, les cinq autres jamais.

Les cinq modules du tableau redémarrent encore quand la carte se tait : ses trames ne sont donc pas la seule cause. Elles changent pourtant le rythme, dans les deux sens. `a687` et `2b0e` redémarrent moins avec une carte muette, `5bed`, le Rotary Button et le Slider davantage.

Un second essai, sans son, a rétabli l'annonce et les lectures séparément. Quatre programmes se sont succédé dans un ordre équilibré, 4 min chacun au total, sur la même chaîne. Nombre de redémarrages :

| Module               | Carte muette | Annonce seule | Lectures seules | Annonce et lectures |
| -------------------- | ------------ | ------------- | --------------- | ------------------- |
| Rotary Button `f096` | 26           | 4             | 86              | 3                   |
| Slider `73f2`        | 9            | 0             | 16              | 0                   |
| Slider `c0a4`        | 0            | 0             | 2               | 0                   |
| Keycap Button `5bed` | 92           | 81            | 8 à 23          | 61                  |
| Keycap Button `a687` | 62           | 119           | 81              | 107                 |
| Keycap Button `2b0e` | 8            | 20            | 11              | 19                  |

Pendant les lectures seules, `5bed` a disparu du bus 15 fois. Son compte est donc incertain.

Le Rotary Button et les Sliders redémarrent quand la carte ne s'annonce pas, et des lectures sans annonce aggravent le défaut. Avec l'annonce, les Sliders ne redémarrent plus et le Rotary Button presque plus. C'est l'une des [causes établies](#causes-établies), et les bibliothèques envoient cette annonce. Un seul Rotary Button a été essayé. Les Keycap Buttons ne suivent pas cette règle : leur défaut a une autre origine, encore inconnue.

### Ce qu'on peut en dire

- **La surcharge du rail 5 V n'explique pas ces redémarrages.** Un bouton seul suffit à les voir, et ajouter du courant ne les réduit pas.
- **Le 5 V de la carte les provoque ou les aggrave.** Le retirer les a fait baisser à chaque essai, sauf pour `910e`. Son défaut n'est pas connu : une ondulation est **supposée**, pas mesurée.
- **Les Keycap Button sont inégaux.** `910e` redémarre quelle que soit l'alimentation, `5bed` seulement avec celle de la carte. `2b0e` semble se comporter comme `5bed`, en plus calme : aucun redémarrage en trois essais de 90 s sur le module Power, alors que son rythme sur la carte en laissait attendre environ huit.
- **Les trames de la carte ne suffisent pas à expliquer les redémarrages.** Ils continuent quand elle n'envoie rien.

Sur l'adaptateur Jacdac d'un micro:bit, huit modules, dont `a687` et `5bed`, n'ont pas redémarré en 180 s. L'adaptateur de référence de Jacdac fournit 4,1 V au lieu de 5 V ; la tension de celui du kit n'a pas été mesurée. Le rôle de cette différence reste à vérifier.

Le suivi est dans [micropython-steami-lib#784](https://github.com/steamicc/micropython-steami-lib/issues/784), et celui des Keycap Button dans [micropython-steami-lib#855](https://github.com/steamicc/micropython-steami-lib/issues/855).

## Pistes écartées

| Piste                                      | Pourquoi elle ne tient pas                                                                         |
| ------------------------------------------ | -------------------------------------------------------------------------------------------------- |
| Le contenu des trames                      | Des trames adressées à un appareil inexistant provoquaient autant de redémarrages                  |
| Des collisions entre la carte et un module | 1 441 trames envoyées après vérification de la ligne : aucune ligne occupée, même résultat         |
| Le trafic en lui-même                      | 1 856 lectures en 60 s par un micro:bit : aucun redémarrage                                        |
| La surcharge du rail 5 V                   | Un Keycap Button seul sur la carte redémarre, et un module Power ajouté à la chaîne ne change rien |
| Un câble défectueux                        | Deux câbles complets différents donnent le même résultat                                           |

**Un module qui redémarre sur une carte n'est pas forcément en panne** : l'essayer avec une autre alimentation avant de conclure.

## Le déroulé de l'enquête {#enquete}

Les essais de décembre 2026, dans l'ordre. Chacun compte les redémarrages d'après les annonces des modules.

| Question                                    | Essai                                                                         | Résultat                                                                 | Conclusion                                                                           |
| ------------------------------------------- | ----------------------------------------------------------------------------- | ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| Le langage ou la version de la carte ?      | Même boucle de lecture, 45 s                                                  | V1c en MicroPython : 33 ; V1c en Arduino : 27 ; V1b en Arduino : 27      | Ni l'un ni l'autre                                                                   |
| Le trafic ?                                 | Mêmes modules lus par un micro:bit, 60 s                                      | 0                                                                        | Quelque chose est propre à la STeaMi                                                 |
| La forme des trames ?                       | Trames captées, puis envoyées avec les durées d'un module                     | 12 et 14, puis 6 et 7 en 45 s                                            | Une cause, pas la seule                                                              |
| Moins de trames, avec l'envoi automatique ? | 3 × 45 s d'écoute, de lectures, d'envoi automatique                           | 6, 56 et 57                                                              | Aucun gain sur cette ligne                                                           |
| La carte ou le module ?                     | Un Rotary Button passe d'une V1c à une V1b                                    | Les redémarrages le suivent ; un second exemplaire en a dix fois moins   | Exemplaires inégaux ; module jugé en panne, trop vite                                |
| Que fait le micro:bit de plus ?             | Voyants comparés, puis annonce de client ajoutée                              | De 21 en 130 s à 1 en 174 s                                              | Deuxième cause                                                                       |
| Que font ses trames de différent ?          | Trames du micro:bit captées par une STeaMi                                    | 10 µs de vide avant la fin, contre 63 µs                                 | Troisième cause                                                                      |
| Est-ce fini ?                               | 3 × 3 × 45 s avec six modules, puis sept et huit                              | Avec sept et huit modules, des redémarrages reviennent                   | Il reste une cause liée à la ligne ou à l'alimentation                               |
| La forme de l'annonce ?                     | Aucune annonce, puis quatre variantes, 20 s chacune                           | Un Keycap Button redémarre même sans aucune trame                        | Pour ce module, les trames ne sont pas en cause                                      |
| L'alimentation ?                            | Mêmes modules, alimentés par le micro:bit puis par la STeaMi                  | 0, puis 60 en 180 s                                                      | L'alimentation joue un rôle                                                          |
| Un manque de courant ?                      | Module Power ajouté, puis seul ; un bouton seul sur la carte                  | Aucun gain avec la carte, forte baisse sans elle ; `5bed` redémarre seul | Pas une surcharge : [5 V de la carte et exemplaires](#alimentation)                  |
| Un Keycap Button est-il épargné ?           | `2b0e` seul sur la carte, 16 min en MicroPython et 16 min en Arduino          | 32 et 27                                                                 | Non : 90 s ne suffisaient pas à le voir                                              |
| Les trames sont-elles en cause ?            | Tout le kit A, carte muette 8 min, puis deux versions Arduino 12 min chacune  | Cinq modules redémarrent, même carte muette                              | Pas la seule cause ; Rotary Button et Slider sont touchés aussi                      |
| Annonce ou lectures ?                       | Mêmes modules, quatre programmes de 4 min : muet, annonce, lectures, les deux | Rotary Button : 26, 4, 86 et 3 redémarrages                              | L'annonce manquante explique le Rotary Button et les Sliders, pas les Keycap Buttons |

### Les conclusions corrigées en route

- **« L'annonce de client ne change rien. »** C'était le résultat du premier essai : 25 redémarrages avec, 20 sans. La forme des trames en provoquait alors tant que l'effet de l'annonce ne se voyait pas. Quand plusieurs causes se superposent, une correction sans effet visible peut être utile : la réessayer après chaque autre correction.
- **« Ces modules sont en panne. »** Quatre modules ont été mis de côté. Deux Keycap Button se sont révélés sains avec une autre alimentation. Un troisième, `910e`, redémarre aussi sur le module Power. Le Rotary Button n'a pas encore été réessayé.
- **« La carte manque de courant. »** Le calcul du [courant disponible](./alimentation.md#courant) rendait cette explication plausible. Deux essais simples l'ont écartée : brancher un seul bouton, et ajouter une alimentation.
- **« Ce bouton est sain. »** `2b0e` n'avait pas redémarré en 90 s, seul sur la carte. À 2 redémarrages par minute, un essai aussi court peut n'en montrer aucun.
- **« Seuls les Keycap Button redémarrent. »** Les essais de 90 s le laissaient croire. En 12 minutes, un Rotary Button et un Slider ont redémarré aussi.
- **« Le problème est réglé. »** Six modules sans redémarrage ne garantissaient rien pour huit. Essayer la ligne la plus longue qu'on compte utiliser.

Deux observations ont fait avancer l'enquête sans aucun appareil : la durée des éclats des voyants, plus longue sur la STeaMi que sur le micro:bit, et l'absence de décrochage des mêmes Keycap Button sur le micro:bit.

### Les essais qui restent

1. Observer le 5 V à l'oscilloscope sur D25, sans module, puis avec un Keycap Button. Les points de mesure sont sur la [photo de la carte](./alimentation.md#mesurer-le-rail).
2. Brancher `5bed`, puis `910e`, seuls sur l'adaptateur du micro:bit et sur le module Power.
3. Laisser `2b0e` seul sur le module Power pendant 15 min.
4. Comparer les circuits d'un Keycap Button qui redémarre souvent et d'un autre qui redémarre peu.
5. Réessayer le Rotary Button mis de côté.
6. Reprendre l'essai des quatre programmes en ajoutant le son, puis avec un autre Rotary Button.

## Trier les Keycap Button {#trier}

Avant un atelier, brancher chaque Keycap Button **seul** sur la carte, avec le câble qui servira, puis lancer le programme ci-dessous. Il compte pendant 5 minutes : en une seule, un bouton comme `2b0e` peut passer pour bon.

Chaque redémarrage peut faire perdre un appui ou le compter deux fois. Les quatre exemplaires essayés redémarrent tous sur la carte, de 2 à 30 fois par minute environ : garder ceux qui redémarrent le moins et écarter les autres.

## Compter les redémarrages

Regarder les voyants ne suffit pas, car un redémarrage dure moins d'une seconde. Ce programme MicroPython écoute la ligne pendant 5 minutes et compte. Il lit des attributs internes de la bibliothèque, qui peuvent changer :

```python norun
import jacdac
from time import sleep_ms, ticks_diff, ticks_ms

bus = jacdac.get_bus()
dernier = {}  # identifiant -> dernier compteur d'annonces
total = {}

DUREE_MS = 5 * 60_000

debut = ticks_ms()
while ticks_diff(ticks_ms(), debut) < DUREE_MS:
    for module in bus.devices():
        nom = module.id.hex()[:4]
        if module.restarts < dernier.get(nom, 0):
            total[nom] = total.get(nom, 0) + 1
            print(nom, "a redémarré")
        dernier[nom] = module.restarts
    sleep_ms(50)

for nom in sorted(dernier):
    print(nom, ":", total.get(nom, 0), "redémarrage(s)")
```

Un module nouvellement branché repart de 1, comme après un redémarrage : ne toucher à rien pendant la mesure. Deux redémarrages à moins d'une seconde d'écart peuvent n'en compter qu'un.

## Chercher la cause

1. **Regarder les voyants.** Un clignotement lent et régulier signale l'absence d'annonce, pas un redémarrage.
2. **Compter sans lire les modules**, puis en les lisant. Un module qui redémarre sans trafic ne souffre pas des trames.
3. **Retirer des modules**, un par un. Des redémarrages qui disparaissent avec un module de moins font soupçonner l'alimentation ou un connecteur.
4. **Échanger deux modules de place** : le défaut suit-il le module ou la position ?
5. **Changer d'alimentation**, sans changer de programme.
6. **Répéter.** Le même essai, refait à l'identique, a donné de 6 à 24 redémarrages : une seule mesure courte ne prouve rien.

Ne changer qu'une chose à la fois, et noter la durée de chaque essai.

### Deux cartes sur une même ligne

Pour comparer deux émetteurs ou capter les trames d'un autre, relier les deux lignes par un câble Jacdac **sans son conducteur 5 V** : deux alimentations ne doivent pas se retrouver l'une contre l'autre. Données et masse suffisent. La seconde carte peut alors mesurer les durées sur PB7 : l'[émulateur de modules](./emulateur.md) sait le faire.

## Voir aussi

- [Alimentation](./alimentation.md) : le rail 5 V et ses limites.
- [Émettre et recevoir avec la STeaMi](./steami.md) : les durées d'une trame.
- [Les modules du kit A](./kit-a.md) : le comportement normal des modules.
