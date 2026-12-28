---
title: La consommation du buzzer
sidebar_position: 2
description: 'Un son coûte-t-il cher ? Cinq fréquences et trois durées.'
---

<!-- cspell:ignore activites projets -->

# La consommation du buzzer

Le programme mesure un témoin, buzzer muet, puis, pour 5 fréquences (de 200 à 4000 Hz) et 3 durées (200, 500 et 1000 ms), le courant moyen et l'écart au témoin (10 mesures, une toutes les 0,5 s, après 2 s de stabilisation). Pendant tout un essai, le buzzer joue des bips de la durée choisie, séparés d'autant de silence, et le programme mesure pendant que le son joue. Chaque résultat reste 2 s à l'écran et part sur la console. Un seul passage dure environ 2 min 45.

La mesure ne vaut que sur batterie, **câble USB débranché**. Envoyer le programme à la carte, débrancher le câble, puis lire l'écran (voir [Consommation électrique](/docs/software/blocs/parcours/consommation)).

![Le témoin est mesuré buzzer muet. Le programme joue ensuite cinq fréquences, 200, 500, 1000, 2000 et 4000 hertz, chacune avec trois durées de bip : 200, 500 et 1000 millisecondes. Les bips alternent avec autant de silence. L’écart est la moyenne du cas moins celle du témoin.](/img/diagrams/parcours-consommation-buzzer.svg)

**Matériel** : une carte avec sa batterie.

<Blocs sample="activites/battery-buzzer" alt="Programme en blocs : deux fonctions, attendre qui répète pas fois une pause de 100 ms et, quand frequence est positive, allume le buzzer à la fréquence frequence ou l'éteint selon le temps écoulé compté dans compteur et la durée duree, et mesurer_moyenne qui règle frequence et duree, attend 2 secondes de bips, puis fait la moyenne de 10 mesures du courant de la batterie, changé de signe, à 0,5 seconde d'intervalle, et éteint le buzzer ; au démarrage, démarrer la jauge de batterie et, sans jauge, afficher BATTERIE et Pas de jauge puis attendre sans fin ; temoin reçoit la moyenne buzzer muet ; pour f dans la liste 200, 500, 1000, 2000, 4000 et pour d dans la liste 200, 500, 1000, courant reçoit la moyenne, écrire dans la console la fréquence, la durée, la consommation et l'écart au témoin, effacer l'écran, dessiner en sous-titre Fréq, Durée, Conso et Diff, attendre 2 secondes, effacer l'écran, attendre 1 seconde" />

**Différences avec MicroPython** : le temps avance par pas de 100 ms comptés dans une variable, et le buzzer est allumé ou éteint d'après ce compteur, au lieu de lire l'horloge de la carte. Les quatre lignes de résultat s'écrivent d'un seul bloc **afficher le sous-titre**. Voir la [consommation du buzzer en MicroPython](/docs/software/micropython/parcours/consommation/buzzer).

<Vittascience>

Il n'y a pas de bloc pour couper le son à l'arrêt : après une interruption en plein essai, le buzzer peut rester allumé.

</Vittascience>
