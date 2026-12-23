---
title: Le niveau à bulle
sidebar_position: 9
description: 'Une bulle qui se centre quand la carte est à plat.'
---

<!-- cspell:ignore activites projets -->

# Le niveau à bulle

Poser la carte sur un meuble pour savoir s'il est horizontal : la bulle se place au centre de l'écran quand la carte est à plat. Au démarrage, laisser la carte immobile une seconde sur une surface horizontale, qui sert de référence.

**Ce qu'on observe** : la console écrit un titre, `Niveau à bulle`, puis `Calibration... garder la carte à plat et immobile.` : pendant une seconde, la carte doit rester posée à plat, immobile. La console écrit ensuite le décalage mesuré, sous la forme `Décalage : ax=-0.031 g, ay=-0.012 g`, puis les deux lignes `Incliner la carte pour déplacer la bulle.` et `Ctrl-C pour arrêter.` L'écran montre une croix au centre, un carré autour du centre et une bulle ronde. Pencher la carte déplace la bulle ; d'après le commentaire de l'exemple, elle va vers le côté le plus haut, comme la bulle d'air d'un niveau. Quand la carte revient à plat, la bulle se place dans le carré et le fond passe du noir au gris foncé.

```python file=.external/micropython-steami-sample/examples/ism330dl/spirit-level/main.py

```

**Dossier** : <LienSample id="ism330dl/spirit-level" />.

**Comment ça marche** : au démarrage, le programme fait la moyenne de 20 lectures de l'accélération, à 50 ms d'intervalle, sur les axes x et y. Cette moyenne est le décalage de la carte au repos ; chaque lecture suivante le retranche. Le « à plat » du niveau est donc la position de la carte au démarrage : sur une table penchée, la bulle se centre sur la pente de la table. C'est une calibration propre au programme, oubliée à son arrêt ; elle n'a rien à voir avec celle de la zone de configuration.

<!-- cspell:disable-next-line -->

La carte est jugée à plat quand x et y restent tous deux à moins de 0,05 g, soit une pente de 3° environ. La bulle s'écarte du centre en proportion de l'accélération, limitée à ±1 g : 1 g la porte à 50 pixels du centre sur l'écran de 128 pixels. Le programme échange les axes x et y et change le signe de y pour que la bulle suive l'orientation de l'écran. Toutes les distances sont écrites pour un écran de 128 pixels et mises à l'échelle par `ecran.u()` : sur l'écran de 240 pixels de la V1c, la bulle mesure 15 pixels de rayon et s'écarte de 93 pixels au plus, et `ecran.k` double l'épaisseur des traits. Le gris du fond est `(68, 68, 68)`, le niveau 4 sur 15 de l'écran SSD1327 des V1a et V1b.

<!-- cspell:disable-next-line -->

L'écran est redessiné en entier toutes les 20 ms environ, plus le temps du dessin : effacé, puis la croix, le carré et la bulle. `ecran.begin()`, appelé tout au début, réserve la mémoire de l'image avant que le reste du programme n'en occupe.

À l'arrêt, par **Arrêter** ou par Ctrl-C, le programme écrit `Niveau à bulle arrêté.` ; son bloc `finally` efface l'écran et met l'ISM330DL en veille avec `power_off()`.

**En Arduino** : [Le niveau à bulle](/docs/software/arduino/projets/instruments/spirit-level) attend un appui sur A pour se mettre à zéro, et affiche l'angle.

**Pour comprendre** : [Accélération et vitesse de rotation](/docs/software/micropython/explorer/mouvement/acceleration).
