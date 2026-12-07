---
title: Activités
sidebar_position: 11
---

<!-- cspell:ignore activites Keyestudio -->

# Activités

Les activités de cette section sont les programmes du dépôt [micropython-steami-sample](https://github.com/steamicc/micropython-steami-sample), portés en croquis Arduino dans le dossier `examples/activites` du dépôt [arduino-steami-sample](https://github.com/steamicc/arduino-steami-sample), où chacun est compilé pour la STeaMi. Ils y sont republiés sous licence GPL-3.0. Le bouton **Essayer sur la carte** au-dessus du croquis envoie sur la carte le programme compilé. Sauf mention contraire, le moniteur série est à 115200 bauds. Les programmes d'origine sont présentés sur la page [Activités en MicroPython](../../micropython/activites/).

:::note Pas encore essayées sur une carte

Les descriptions de cette section viennent de la lecture du code des croquis à la version v1.11.0. Aucune de ces activités n'a encore été essayée sur une carte.

:::

Chaque croquis reprend le comportement du programme MicroPython dont il vient : les mêmes boutons, les mêmes seuils, les mêmes textes à l'écran (en anglais quand le programme MicroPython l'est) et, pour le Bluetooth, les mêmes trames radio, octet pour octet d'après le code. Une carte programmée en Arduino et une carte programmée en MicroPython peuvent donc jouer ensemble une même activité à plusieurs cartes. Les écarts qui restent sont rappelés sous chaque activité.

Avant de commencer, installer la bibliothèque STeaMi : voir [Avant de commencer](../capteurs#avant-de-commencer) sur la page Capteurs. Les activités qui utilisent l'écran tournent sur les trois releases (voir [Révisions de la carte](/docs/hardware/revisions)) : l'écran de la V1c est en couleur, celui de la V1a et de la V1b en 16 niveaux de gris, sans lettres accentuées (voir [Écran](../ecran)).

Des fiches d'activités pédagogiques progressives pour la carte STeaMi (en MicroPython) sont également disponibles sur le [Wiki@LAB (I-NOVMICRO #2 : Action EXAO)](https://wiki.labaixbidouille.com/projets/inovmicro-exao) (voir [Activités du Wiki@LAB](./wiki-lab)).

## Les pages de la section

- [**LED et servomoteur**](./led-et-servomoteur) : trois petits croquis sans bibliothèque de capteur (LED et servomoteur sur le connecteur edge).
- [**Son**](./son) : sonomètre, interrupteur à claquement, accordeur et auto-test du buzzer avec le microphone.
- [**Jeux et démo**](./jeux-et-demo) : Snake, Dino Steam, Puissance 4 et démo à menus de la carte.
- [**Consommation électrique**](./consommation) : neuf activités de mesure du courant sur batterie (LED, buzzer, capteurs, écran, BLE).
- [**Bluetooth**](./bluetooth) : balise, détection de proximité, chasse au trésor chaud-froid, relevé RSSI, trilatération, réseau de distances, dialogue GATT et thermomètres Xiaomi.
- [**Scénarios à plusieurs cartes**](./scenarios) : trois scénarios Bluetooth où capteurs, relais et actionneurs échangent des mesures.
- [**Robot KS4034F**](./robot-ks4034f) : six croquis pour piloter le robot Keyestudio KS4034F (moteurs, suivi de ligne, évitement d'obstacles, radar à ultrason et banc de test).
- [**Calibrer les capteurs**](./calibration) : la démarche de calibration, capteur par capteur (accéléromètre, température, boussole, microphone), pour les élèves et pour l'enseignant.
- [**Activités du Wiki@LAB**](./wiki-lab) : parcours de 21 fiches pédagogiques progressives du LAB (en MicroPython : prise en main, dépannage et activités).
