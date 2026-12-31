---
title: Le tour de la carte en un programme
sidebar_position: 11
description: 'Une démo à menus : LED, boutons, buzzer, capteurs, écran et Bluetooth.'
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets -->

# Le tour de la carte en un programme

Découvrir tout ce que la carte sait faire avec un seul programme et ses menus.

**Matériel** : la carte seule. Le menu BLE demande la [pile radio](/docs/software/preparer/pile-radio), et ÉMETTRE une seconde carte.

## Essayer

1. Parcourir le menu avec le **bouton A** et le **bouton B**.
2. Appuyer sur le **bouton MENU** pour entrer dans une rubrique.
3. À l'intérieur, choisir de la même façon. **QUITTER** ramène au menu principal ; dans une démonstration, c'est le **bouton MENU**.

| Rubrique | Ce qu'elle montre                                                                                         |
| -------- | --------------------------------------------------------------------------------------------------------- |
| LED      | allumer ou éteindre la LED rouge, bleue ou verte                                                          |
| BOUTONS  | le nom du bouton appuyé                                                                                   |
| BUZZER   | une mélodie, avec un anneau qui avance autour de l'écran                                                  |
| CAPTEURS | température, humidité, distance et lumière                                                                |
| GESTES   | le mouvement de la main devant le capteur                                                                 |
| ÉCRAN    | quatre dessins : du texte, des gris, un cube qui tourne et deux yeux                                      |
| BLE      | RECEVOIR liste les appareils Bluetooth proches ; ÉMETTRE partage la distance mesurée avec une autre carte |

La V1c n'a pas de capteur de lumière ni de gestes : CAPTEURS affiche « Lum: 0 » et GESTES « Pas de capteur ».

## À l'écran

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : MENU en haut, puis LED, sélectionné avec une flèche sur une barre grise, BOUTONS, BUZZER, CAPTEURS, GESTES et ECRAN](/img/software/micropython/activites/demo-v1b.webp)

</Release>
<Release releases="v1c">

<video src="/img/software/micropython/projets/demo-video.webm" poster="/img/software/micropython/projets/demo-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : les boutons parcourent le menu, allument la LED, jouent une mélodie, affichent les capteurs, puis un cube qui tourne et un regard qui bouge"></video>

</Release>
</ReleaseTabs>

Le menu principal d'abord : une barre et une flèche montrent la rubrique choisie. La vidéo ouvre ensuite LED, BUZZER, CAPTEURS et ÉCRAN.

## Le programme

```python file=.external/micropython-steami-sample/examples/activites/demo/main.py norun

```

## Comprendre le programme

- **Pourquoi plusieurs fichiers ?** Le programme est long : chaque rubrique a le sien, `led.py`, `button.py`, `buzzer.py`, `sensors.py`… Le fichier ci-dessus, `main.py`, affiche le menu et les appelle.
- **Comment le lancer ?** Les dix fichiers sont trop gros pour le bouton **Essayer sur la carte**. Depuis le dossier de l'exemple, lancer `mpremote soft-reset mount . repl`, puis `import main` (voir [Lancer un programme depuis l'ordinateur](/docs/software/micropython/projets#lancer-un-programme)). Pour les garder sur la carte : `mpremote cp *.py :`.
- **À quoi correspond ÉMETTRE ?** Au projet [Réseau de cartes qui partagent leur distance](/docs/software/micropython/projets/plusieurs/ble-steami-adv), où chaque carte annonce ce qu'elle mesure. L'autre carte peut exécuter cette démo ou ce projet, en MicroPython ou en Arduino.

**Dossier** : <LienSample id="activites/demo" />.

**En Arduino** : [Le tour de la carte en un programme](/docs/software/arduino/projets/objets/demo).
