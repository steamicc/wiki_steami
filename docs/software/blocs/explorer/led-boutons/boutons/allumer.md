---
title: 'Allumer une LED par bouton'
sidebar_position: 3
description: 'Chaque appui sur A, B ou Menu allume ou éteint une couleur de la LED.'
---

# Allumer une LED par bouton

![Un personnage appuie sur un bouton rouge, un autre sur un vert, et leurs lampes s'allument ; la troisième reste éteinte](/img/software/explorer/boutons-allumer-banniere.webp)

Un appui allume une couleur de la LED, le suivant l'éteint : A pour la rouge, B pour la verte, Menu pour la bleue.

![La carte STeaMi V1c avec sa LED allumée](/img/software/io/leds-v1c.webp)

<Blocs sample="io/leds-boutons" alt="Programme en blocs : répéter sans fin : si le bouton A a été appuyé, écrire A_BUTTON pressed et inverser la LED rouge ; si le bouton B a été appuyé, écrire B_BUTTON pressed et inverser la LED verte ; si le bouton Menu a été appuyé, écrire MENU_BUTTON pressed et inverser la LED bleue ; attendre 10 millisecondes" altMakecode="Programme en blocs : quand le bouton A est appuyé, écrire A_BUTTON pressed et inverser la LED rouge ; quand le bouton B est appuyé, écrire B_BUTTON pressed et inverser la LED verte ; quand le bouton MENU est appuyé, écrire MENU_BUTTON pressed et inverser la LED bleue" />

## Essayer

[![Le bouton A commande la LED rouge, B la verte, MENU la bleue : un appui allume, le suivant éteint. A puis B : du jaune](/img/diagrams/commandes-allumer.svg)](pathname:///img/diagrams/commandes-allumer.svg)

1. Appuyer sur le bouton A : la LED s'allume en rouge, et la console écrit `A_BUTTON pressed`.
2. Appuyer sur le bouton B : la verte s'ajoute à la rouge, et la LED devient jaune.
3. Appuyer sur Menu : les trois couleurs ensemble donnent du blanc.
4. Appuyer sur le bouton A et le garder enfoncé : la rouge s'éteint, une seule fois. Il reste du cyan, le vert et le bleu.
5. Appuyer encore sur B et sur Menu : la LED s'éteint.

<Vittascience>

À l'arrêt du programme, le bloc **dans tous les cas** éteint la LED, quelle que soit sa couleur.

</Vittascience>

## Comment ça marche

<Selon vittascience="[LED] inverser la LED" makecode="inverser l'état de la LED" /> allume une couleur éteinte et éteint une couleur allumée.

<Vittascience>

**a été appuyé** ne répond vrai qu'une fois par appui, même si le bouton reste enfoncé. Avec **est appuyé**, la LED changerait à chaque tour de boucle, cent fois par seconde.

</Vittascience>

<MakeCode>

**quand le bouton A est appuyé** exécute ses blocs une fois par appui, même si le bouton reste enfoncé. Il se pose à part : ce programme n'a pas besoin de **répéter indéfiniment**.

</MakeCode>
