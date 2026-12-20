---
title: Le simulateur
sidebar_position: 2
description: Lancer un programme MicroPython sans carte dans le simulateur de l'éditeur STeaMi Python, appuyer sur ses boutons et régler ses capteurs.
---

import TOCInline from '@theme/TOCInline';

# Le simulateur

Le simulateur lance le programme dans la page, sur une carte STeaMi V1c dessinée à l'écran. Il sert à essayer un programme sans carte, à préparer une séance, ou à vérifier un affichage avant de passer sur la carte.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Un premier essai

Ce programme affiche la température et allume la LED en rouge au-dessus de 25 °C :

```python run
from time import sleep
from steami import Led, Screen, Temperature

ecran = Screen()
ecran.begin()
led = Led()
capteur = Temperature()
capteur.begin()

while True:
    t = round(capteur.read(), 1)
    print("temp:", t)
    if t > 25:
        led.on(Led.RED)
    else:
        led.off()
    ecran.clear()
    ecran.title("Serre")
    ecran.value(t, unit="C")
    ecran.show()
    sleep(1)
```

1. Cliquer sur **Ouvrir dans STeaMi Python**, au-dessus du programme.
2. Dans la barre du haut, vérifier que **Simulateur** est choisi, puis cliquer sur **Essayer**. Le premier lancement charge le simulateur : il demande internet et peut prendre quelques secondes.
3. Faire glisser le curseur **Température** au-dessus de 25 °C : l'écran change et la LED devient rouge.
4. Cliquer sur **Arrêter**, le carré, pour finir.

Le programme n'est pas modifié pour le simulateur : le même tourne ensuite sur la carte.

## La carte simulée

<img src="/img/software/steami-python/simulateur.png" alt="Le panneau Simulateur avec 7 pastilles : la carte STeaMi dont l'écran (1) affiche Serre et 27.3 C, la LED (2) rouge, la croix (3), le bouton MENU (4), les boutons A et B (5), le curseur Température à 27,3 °C (6) et la section Autres capteurs dépliée (7), avec l'humidité et la pression" width="373" />

| N°  | Élément             | À quoi il sert                                                                    |
| --- | ------------------- | --------------------------------------------------------------------------------- |
| 1   | **Écran**           | montre ce que dessine le programme                                                |
| 2   | **LED**             | s'allume dans la couleur demandée ; deux couleurs allumées ensemble se mélangent  |
| 3   | **Croix**           | les quatre directions : haut, bas, gauche, droite                                 |
| 4   | **MENU**            | le bouton MENU                                                                    |
| 5   | **A** et **B**      | les deux boutons                                                                  |
| 6   | **Curseurs**        | donnent la valeur que lit un capteur ; ceux que le programme utilise sont en tête |
| 7   | **Autres capteurs** | déplie les curseurs que le programme n'utilise pas                                |

Un bouton reste appuyé tant que la souris ou le doigt le tient. Au clavier, l'atteindre avec Tab, puis tenir Espace ou Entrée. Sur un écran tactile, plusieurs doigts tiennent plusieurs boutons à la fois.

Trois grandeurs se règlent, à tout moment, même pendant que le programme tourne :

| Curseur         | De      | À        |
| --------------- | ------- | -------- |
| **Température** | −10 °C  | 50 °C    |
| **Humidité**    | 0 %     | 100 %    |
| **Pression**    | 950 hPa | 1050 hPa |

Dans une fenêtre large, le simulateur est à droite du code, et le dernier bouton de la barre du haut le masque. Dans une fenêtre étroite, il devient le premier onglet du bas.

## Simulateur ou carte

Le choix **Simulateur / Carte**, à gauche d'**Essayer**, dit où le programme va tourner :

- sans carte connectée, **Simulateur** est choisi ;
- dès qu'une carte est connectée, le choix passe sur **Carte**. Il revient sur **Simulateur** quand elle est débranchée ;
- un clic change de choix à tout moment.

La console et les courbes montrent la sortie du choix en cours. Celles du simulateur et de la carte ne se mélangent pas.

**Envoyer**, la ligne de commande `>>>`, les fichiers de la carte et l'[analyseur logique](./analyseur.md) concernent toujours la vraie carte.

## Ce qui n'est pas simulé

| Fonction                                                              | Dans le simulateur                                                                    |
| --------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| Distance, proximité, mouvement, boussole, batterie, microphone, radio | pas encore simulés                                                                    |
| Pastilles tactiles, PWM et entrées analogiques du connecteur          | pas encore simulées                                                                   |
| Son                                                                   | le programme continue, sans bruit ; la console le signale une fois                    |
| Lumière, couleur, geste                                               | absents, comme sur la carte V1c (voir [Révisions](../../../../hardware/revisions.md)) |
| Fichiers écrits par le programme                                      | gardés jusqu'à la fin de l'essai ; le suivant repart des seuls fichiers du projet     |

Quand le programme utilise une fonction qui n'est pas simulée, il s'arrête, et la console indique la ligne :

![Un programme qui lit la distance, arrêté dans le simulateur : le message « Ligne 3 : le capteur de distance n'existe pas dans le simulateur. Le programme est juste, mais il lui faut une vraie carte », avec les boutons Voir la ligne 3 de main.py et Essayer sur la carte](/img/software/steami-python/simulateur-absent.png)

**Essayer sur la carte** lance alors le même programme sur la carte branchée.

Un programme qui marche dans le simulateur reste à essayer sur la carte : les mesures réelles varient, et la carte a moins de mémoire qu'un ordinateur.

## En cas de problème

| Message                                                                       | Solution                                                                                               |
| ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| « Impossible de charger le simulateur »                                       | Vérifier la connexion à internet, puis cliquer sur **Réessayer**                                       |
| « Le simulateur ne peut pas démarrer dans une page intégrée à un autre site » | Ouvrir [python.steami.cc](https://python.steami.cc) dans son propre onglet                             |
| « le navigateur a refusé un réglage dont il a besoin »                        | Recharger la page ; si le message revient, quitter la navigation privée ou essayer un autre navigateur |

## Voir aussi

- [Essayer et envoyer sur la carte](./carte.md) : passer du simulateur à la carte.
- [Les courbes](./courbes.md) : tracer une mesure pendant que le curseur bouge.
- [Le simulateur des blocs](../../../blocs/outils/simulateur.md) : celui de Vittascience.
