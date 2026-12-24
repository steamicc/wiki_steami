---
title: Le tour de la carte en un programme
sidebar_position: 11
description: 'Une démo à menus : LED, boutons, buzzer, capteurs, écran et Bluetooth.'
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets -->

# Le tour de la carte en un programme

Une démo à menus, écrite avec `asyncio`, qui fait le tour de la carte. Le menu principal propose `LED`, `BOUTONS`, `BUZZER`, `CAPTEURS`, `GESTES`, `ÉCRAN` et `BLE` :

- **LED** : allumer ou éteindre la LED rouge, bleue ou verte ;
- **BOUTONS** : afficher le bouton appuyé ;
- **BUZZER** : jouer une mélodie, avec un anneau de progression autour de l'écran ;
- **CAPTEURS** : température, humidité, distance et lumière, mises à jour en continu ;
- **GESTES** : le geste de la main vu par le capteur APDS-9960 ;
- **ÉCRAN** : quatre démos graphiques, TEXTE, GRIS, ANIM (un cube 3D qui tourne) et STEAMI (deux yeux dont la pupille se décale chaque seconde) ;
- **BLE** : RECEVOIR cherche les appareils Bluetooth proches et les montre un par un ; ÉMETTRE lance l'échange de distance entre cartes STeaMi décrit dans [Réseau de cartes qui partagent leur distance](/docs/software/micropython/projets/plusieurs/ble-steami-adv).

Le programme compte dix fichiers Python : `main.py`, un module par menu (`led.py`, `button.py`, `buzzer.py`, `sensors.py`, `gesture.py`, `screen.py`, `ble.py`), `pins.py`, qui crée l'écran et les capteurs, et `advertizing.py`, l'échange de distance que lance ÉMETTRE. Les dix fichiers vont tous sur la carte. Le programme est trop gros pour le bouton **Essayer sur la carte** (disque en RAM trop petit pour tous ses fichiers) : le copier sur la carte avec `mpremote cp *.py :` depuis le dossier de l'exemple, ou le lancer sans rien copier avec `mpremote mount . repl` puis `import main` (voir [Lancer un programme depuis l'ordinateur](/docs/software/micropython/projets#lancer-un-programme)).

**Matériel** : une carte, V1a, V1b ou V1c. La V1c n'a pas de capteur de lumière et de gestes : CAPTEURS y affiche « Lum: 0 » et GESTES « Pas de capteur ». BLE demande la pile radio (voir [Programmes Bluetooth](/docs/software/micropython/explorer/radio/programmes)) ; ÉMETTRE demande une autre carte STeaMi qui fait tourner cette démo, en MicroPython ou en Arduino, ou l'activité [Réseau de cartes qui partagent leur distance](/docs/software/micropython/projets/plusieurs/ble-steami-adv).

**Ce qu'on observe** : A et B parcourent le menu, MENU entre dans un sous-menu. Dans LED, BUZZER, ÉCRAN et BLE, MENU valide l'élément choisi, et QUITTER ramène au menu principal ; dans BOUTONS, CAPTEURS et GESTES, MENU suffit pour en sortir. Les textes à l'écran et les messages de la console sont en français, sauf le nom des gestes (`LEFT`, `RIGHT`, `UP`, `DOWN`, `NEAR`, `FAR`) et les messages d'erreur de la bibliothèque, en anglais. Toutes les notes d'une mélodie sont jouées. Une recherche BLE qui ne trouve rien affiche « Aucun résultat ». La recherche BLE est active : elle lit aussi les noms envoyés en réponse de scan.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : MENU en haut, puis LED, sélectionné avec une flèche sur une barre grise, BOUTONS, BUZZER, CAPTEURS, GESTES et ECRAN](/img/software/micropython/activites/demo-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : MENU en haut, puis LED, sélectionné avec une flèche sur une barre grise, BOUTONS, BUZZER, CAPTEURS et GESTES](/img/software/micropython/activites/demo-v1c.webp)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/demo/main.py norun

```

**Dossier** : <LienSample id="activites/demo" />.

**En Arduino** : [Le tour de la carte en un programme](/docs/software/arduino/projets/objets/demo).
