---
title: Modules qui redémarrent
sidebar_position: 7
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore Keycap -->

# Modules qui redémarrent

Un module peut redémarrer en plein programme, sans qu'on le débranche. Cette page rassemble les causes trouvées, celle qui reste probable, et la méthode pour chercher.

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

## Piste en cours : l'alimentation {#alimentation}

Ces corrections faites, six modules sur une V1c ne redémarrent plus, à l'exception d'un Keycap Button. Avec sept ou huit modules, d'autres recommencent, de temps en temps.

L'essai suivant sépare l'alimentation du reste. Les huit mêmes modules sont alimentés par l'adaptateur d'un micro:bit, puis par la STeaMi. Dans les deux cas c'est la STeaMi qui émet, avec le même programme :

| La carte envoie, sans lire les modules     | Adaptateur du micro:bit | STeaMi V1c |
| ------------------------------------------ | ----------------------- | ---------- |
| son annonce toutes les 500 ms (80 s)       | 0                       | 36         |
| rien (80 s)                                | 0                       | 15         |
| une annonce aux durées du micro:bit (20 s) | 0                       | 9          |
| **Total en 180 s**                         | **0**                   | **60**     |

Avec l'adaptateur, 90 s de lectures rapides (2 679) n'ont pas provoqué non plus de redémarrage.

Le calcul du [courant disponible](./alimentation.md#courant) donne une explication plausible : le rail 5 V de la carte serait trop faible pour huit modules. Ce n'est **pas démontré**, faute de mesure de la tension, et deux observations s'y accordent mal :

- tous les Keycap Button ne réagissent pas pareil : deux exemplaires redémarrent souvent, un troisième jamais, sur la même ligne ;
- l'un d'eux a redémarré plus souvent avec six modules qu'avec sept.

Des différences entre exemplaires, la place sur la ligne ou la résistance des câbles pourraient jouer. Le suivi est dans [micropython-steami-lib#784](https://github.com/steamicc/micropython-steami-lib/issues/784).

## Pistes écartées

| Piste                                      | Pourquoi elle ne tient pas                                                                      |
| ------------------------------------------ | ----------------------------------------------------------------------------------------------- |
| Le contenu des trames                      | Des trames adressées à un appareil inexistant provoquaient autant de redémarrages               |
| Des collisions entre la carte et un module | 1 441 trames envoyées après vérification de la ligne : aucune ligne occupée, même résultat      |
| Le trafic en lui-même                      | 1 856 lectures en 60 s par un micro:bit : aucun redémarrage                                     |
| Des modules défectueux                     | Deux Keycap Button jugés en panne n'ont plus redémarré, alimentés par l'adaptateur du micro:bit |

**Un module qui redémarre sur une carte n'est pas forcément en panne** : l'essayer avec une autre alimentation avant de l'écarter.

## Le déroulé de l'enquête {#enquete}

Les essais de décembre 2026, dans l'ordre. Chacun compte les redémarrages d'après les annonces des modules.

| Question                                    | Essai                                                        | Résultat                                                               | Conclusion                                             |
| ------------------------------------------- | ------------------------------------------------------------ | ---------------------------------------------------------------------- | ------------------------------------------------------ |
| Le langage ou la version de la carte ?      | Même boucle de lecture, 45 s                                 | V1c en MicroPython : 33 ; V1c en Arduino : 27 ; V1b en Arduino : 27    | Ni l'un ni l'autre                                     |
| Le trafic ?                                 | Mêmes modules lus par un micro:bit, 60 s                     | 0                                                                      | Quelque chose est propre à la STeaMi                   |
| La forme des trames ?                       | Trames captées, puis envoyées avec les durées d'un module    | 12 et 14, puis 6 et 7 en 45 s                                          | Une cause, pas la seule                                |
| Moins de trames, avec l'envoi automatique ? | 3 × 45 s d'écoute, de lectures, d'envoi automatique          | 6, 56 et 57                                                            | Aucun gain sur cette ligne                             |
| La carte ou le module ?                     | Un Rotary Button passe d'une V1c à une V1b                   | Les redémarrages le suivent ; un second exemplaire en a dix fois moins | Exemplaires inégaux ; module jugé en panne, trop vite  |
| Que fait le micro:bit de plus ?             | Voyants comparés, puis annonce de client ajoutée             | De 21 en 130 s à 1 en 174 s                                            | Deuxième cause                                         |
| Que font ses trames de différent ?          | Trames du micro:bit captées par une STeaMi                   | 10 µs de vide avant la fin, contre 63 µs                               | Troisième cause                                        |
| Est-ce fini ?                               | 3 × 3 × 45 s avec six modules, puis sept et huit             | Avec sept et huit modules, des redémarrages reviennent                 | Il reste une cause liée à la ligne ou à l'alimentation |
| La forme de l'annonce ?                     | Aucune annonce, puis quatre variantes, 20 s chacune          | Un Keycap Button redémarre même sans aucune trame                      | Pour ce module, les trames ne sont pas en cause        |
| L'alimentation ?                            | Mêmes modules, alimentés par le micro:bit puis par la STeaMi | 0, puis 60 en 180 s                                                    | Piste la plus solide, [à démontrer](#alimentation)     |

### Les conclusions corrigées en route

- **« L'annonce de client ne change rien. »** C'était le résultat du premier essai : 25 redémarrages avec, 20 sans. La forme des trames en provoquait alors tant que l'effet de l'annonce ne se voyait pas. Quand plusieurs causes se superposent, une correction sans effet visible peut être utile : la réessayer après chaque autre correction.
- **« Ces modules sont en panne. »** Quatre modules ont été mis de côté. Deux Keycap Button se sont révélés sains avec une autre alimentation. Un Rotary Button et un troisième Keycap Button n'ont pas encore été réessayés ainsi.
- **« Le problème est réglé. »** Six modules sans redémarrage ne garantissaient rien pour huit. Essayer la ligne la plus longue qu'on compte utiliser.

Deux observations ont fait avancer l'enquête sans aucun appareil : la durée des éclats des voyants, plus longue sur la STeaMi que sur le micro:bit, et l'absence de décrochage des mêmes Keycap Button sur le micro:bit.

### Les essais qui restent

1. Mesurer la tension du rail 5 V avec un module, puis huit.
2. Brancher seul un Keycap Button qui redémarre souvent. S'il redémarre encore, le manque de courant n'est pas la bonne explication.
3. Ajouter à la ligne de huit modules une alimentation Jacdac, comme le module Power du kit B, et comparer 180 s sans, avec, puis sans elle.
4. Échanger de place le Keycap Button qui redémarre et celui qui ne redémarre jamais.
5. Réessayer sur l'adaptateur du micro:bit les deux modules encore mis de côté.
6. Lire le marquage de U22 sur une carte, pour savoir lequel des [deux modèles](./alimentation.md#courant) est monté.

## Compter les redémarrages

Regarder les voyants ne suffit pas, car un redémarrage dure moins d'une seconde. Ce programme MicroPython écoute la ligne pendant une minute et compte. Il lit des attributs internes de la bibliothèque, qui peuvent changer :

```python norun
import jacdac
from time import sleep_ms, ticks_diff, ticks_ms

bus = jacdac.get_bus()
dernier = {}  # identifiant -> dernier compteur d'annonces
total = {}

debut = ticks_ms()
while ticks_diff(ticks_ms(), debut) < 60_000:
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
