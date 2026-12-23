---
title: 'Allumer une LED par bouton'
sidebar_position: 3
description: 'Chaque appui sur A, B ou Menu allume ou éteint une couleur de la LED.'
---

# Allumer une LED par bouton

Un appui allume une couleur de la LED, le suivant l'éteint : A pour la rouge, B pour la verte, Menu pour la bleue.

![La carte STeaMi V1c avec sa LED allumée](/img/software/io/leds-v1c.webp)

<Blocs sample="io/leds-boutons" alt="Programme en blocs : au démarrage, essayer de répéter tant que vrai : si le bouton A a été appuyé, écrire A_BUTTON pressed et inverser la LED rouge ; si le bouton B a été appuyé, écrire B_BUTTON pressed et inverser la LED verte ; si le bouton Menu a été appuyé, écrire MENU_BUTTON pressed et inverser la LED bleue ; attendre 10 millisecondes ; dans tous les cas éteindre toutes les LED" />

**[LED] inverser la LED** allume une couleur éteinte et éteint une couleur allumée.

**a été appuyé** ne répond vrai qu'une fois par appui, même si le bouton reste enfoncé. Avec **est appuyé**, la LED changerait à chaque tour de boucle, cent fois par seconde.
