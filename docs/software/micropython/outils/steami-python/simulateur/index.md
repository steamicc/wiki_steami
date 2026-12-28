---
title: Le simulateur
sidebar_position: 4
description: "Essayer un programme MicroPython sans carte dans l'éditeur STeaMi Python : lancer un premier programme, se repérer sur la carte dessinée, puis aller plus loin avec les capteurs, le connecteur, la radio et le Bluetooth."
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

<!-- cspell:ignore dautres jacdac lappareil -->

export const cartes = [
{
titre: "Capteurs et boutons",
texte: "Appuyer sur les boutons, régler les capteurs, secouer ou retourner la carte.",
image: '/img/software/steami-python/vignette-simulateur-capteurs.webp',
alt: "Le bas de la carte dessinée, LED rouge, et les curseurs Distance, Bruit et Fréquence du son",
lien: '/docs/software/micropython/outils/steami-python/simulateur/capteurs-boutons',
ancres: ["utiliser-les-boutons", "essayer-dautres-capteurs"],
},
{
titre: "Observer et corriger un programme",
texte: "Tracer une courbe, voir le signal d'un bouton, trouver une erreur avec les curseurs.",
image: '/img/software/steami-python/vignette-simulateur-courbe.webp',
alt: "Une courbe de température qui monte, descend puis remonte",
lien: '/docs/software/micropython/outils/steami-python/simulateur/observer',
ancres: ["dessiner-une-courbe-avec-le-curseur", "voir-le-signal-dun-bouton", "trouver-une-erreur-avec-les-curseurs"],
},
{
titre: "Connecteur, modules et fichiers",
texte: "Brancher un potentiomètre ou des modules Jacdac, garder des mesures dans un fichier.",
image: '/img/software/steami-python/simulateur-jacdac.webp',
alt: "Le bloc Modules Jacdac : un curseur à 75 % et un anneau de 8 LED bleues",
lien: '/docs/software/micropython/outils/steami-python/simulateur/connecteur-modules',
ancres: ["brancher-sur-le-connecteur", "garder-des-mesures-dans-un-fichier", "brancher-des-modules-jacdac"],
},
{
titre: "Radio et Bluetooth",
texte: "Parler à une autre carte, à un thermomètre Bluetooth ou à un téléphone.",
image: '/img/software/steami-python/vignette-simulateur-telephone.webp',
alt: "Le téléphone virtuel connecté à la carte, avec les textes reçus et le champ Envoyer un texte",
lien: '/docs/software/micropython/outils/steami-python/simulateur/radio-bluetooth',
ancres: ["faire-communiquer-deux-cartes", "avec-une-carte-radio", "avec-un-deuxième-onglet", "ajouter-un-thermomètre-bluetooth", "connecter-un-téléphone", "ajouter-lappareil-dun-enseignant"],
},
{
titre: "Du simulateur à la carte",
texte: "Passer sur la vraie carte, et ce que le simulateur ne fait pas.",
image: '/img/software/steami-python/vignette-simulateur-absent.webp',
alt: "Le message : le module dht n'existe pas dans le simulateur, il lui faut une vraie carte",
lien: '/docs/software/micropython/outils/steami-python/simulateur/vers-la-carte',
ancres: ["passer-sur-la-carte", "simulateur-ou-carte", "ce-qui-nest-pas-simulé"],
},
];

# Le simulateur

Le simulateur lance le programme dans la page, sur une carte STeaMi V1c dessinée à l'écran. Un petit programme suffit pour le prendre en main, sans carte ni câble.

## Lancer un premier programme

Ce programme surveille une serre : il affiche la température et allume la LED en rouge au-dessus de 25 °C.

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
    sleep(0.2)
```

1. Cliquer sur **Ouvrir dans STeaMi Python**, au-dessus du programme.
2. Dans la barre du haut, vérifier que **Simulateur** est choisi, puis cliquer sur **Essayer**. Le premier lancement demande internet et peut prendre quelques secondes.
3. Sous la carte dessinée, faire glisser le curseur **Température** au-dessus de 25 °C : l'écran change et la LED devient rouge.
4. Redescendre sous 25 °C : la LED s'éteint.
5. Cliquer sur **Arrêter**, le carré, pour finir.

Pour aller plus loin, changer le seuil dans la ligne `if t > 25:`, puis cliquer de nouveau sur **Essayer**.

Pour un programme tout prêt, ouvrir un [exemple](../exemples.md) : son aperçu a aussi le choix **Simulateur / Carte** et le bouton **Essayer**, sans créer de projet.

## Aller plus loin

<AccueilCartes cartes={cartes} />

## Repères sur la carte simulée

<img src="/img/software/steami-python/simulateur.webp" alt="Le panneau Simulateur avec 8 pastilles : la carte STeaMi dont l'écran (1) affiche Serre et 27.3 C, la LED (2) rouge, la croix (3), le bouton MENU (4), les boutons A et B (5), le curseur Température à 27,3 °C (6) et la section Autres capteurs dépliée (7), avec tous les autres curseurs et les boutons Retourner, Brancher l'USB, Tourner dans tous les sens, Secouer, Faire tomber, Taper dans les mains et ceux des pads ; en haut à droite, le bouton du son (8)" width="373" />

| N°  | Élément             | À quoi il sert                                                                                                                                                                    |
| --- | ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | **Écran**           | montre ce que dessine le programme                                                                                                                                                |
| 2   | **LED**             | s'allume dans la couleur demandée ; deux couleurs allumées ensemble se mélangent                                                                                                  |
| 3   | **Croix**           | les quatre directions : haut, bas, gauche, droite                                                                                                                                 |
| 4   | **MENU**            | le bouton MENU                                                                                                                                                                    |
| 5   | **A** et **B**      | les deux boutons                                                                                                                                                                  |
| 6   | **Curseurs**        | donnent la valeur que lit un capteur ; ceux que le programme utilise sont en tête (voir [Tous les curseurs et les gestes](./capteurs-boutons.md#tous-les-curseurs-et-les-gestes)) |
| 7   | **Autres capteurs** | déplie les curseurs que le programme n'utilise pas                                                                                                                                |
| 8   | **Activer le son**  | fait entendre le buzzer (voir [Écouter le buzzer](./capteurs-boutons.md#écouter-le-buzzer)) ; le même bouton le coupe                                                             |

Sous la carte dessinée, les réglages se rangent en onglets, qui n'apparaissent que s'ils servent :

- **Capteurs** : les curseurs et les gestes, les [broches](./connecteur-modules/connecteur.md) et les [modules Jacdac](./connecteur-modules/modules-jacdac.md) ;
- **Voisins** : les [appareils avec qui parle la radio](./radio-bluetooth/index.md) ;
- **Stockage** : le [fichier du disque USB et la zone de configuration](./connecteur-modules/fichiers.md).

Avec les capteurs seuls, comme sur l'image, il n'y a pas d'onglets.

Un bouton reste appuyé tant que la souris ou le doigt le tient. Au clavier, l'atteindre avec Tab, puis tenir Espace ou Entrée. Sur un écran tactile, plusieurs doigts tiennent plusieurs boutons à la fois.

Dans une fenêtre large, le simulateur est à droite du code, et le dernier bouton de la barre du haut le masque. Dans une fenêtre étroite, il devient le premier onglet du bas.

## Voir aussi

- [Essayer et envoyer sur la carte](../carte.md) : passer du simulateur à la carte.
- [Les courbes](../courbes.md) : tracer une mesure pendant que le curseur bouge.
- [Dépannage](../depannage.md#le-simulateur-ne-démarre-pas) : quand le simulateur ne démarre pas.
- [Le simulateur des blocs](../../../../blocs/outils/vittascience/simulateur.md) : celui de Vittascience.
