---
title: 'Station météo'
sidebar_position: 4
description: "Programme weather-station de micropython-steami-sample : une station météo sur quatre pages de l'écran (température, humidité, pression, boussole), changées avec les boutons."
---

<!-- cspell:ignore celsius colour dbfs isnan pullup -->

# Station météo

Programme `weather-station` du dépôt [micropython-steami-sample](https://github.com/steamicc/micropython-steami-sample), écrit avec la couche `steami` ([micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami/examples)).

**Objectif** : afficher sur l'écran de la carte la température, l'humidité, la pression et le cap de la boussole, une page chacun, avec le même programme sur toutes les releases.

## Ce qu'on observe

Une station météo sur quatre pages de l'écran, en commençant par la première :

- **Température** : `Température` en haut, la température au centre, par exemple `27.0`, et `C` en dessous ;
- **Humidité** : une jauge bleue autour de l'écran, de `0` à `100`, avec `Humidité` en haut, l'humidité, par exemple `28.5`, et `%` en dessous ;
- **Pression** : `Pression` en haut, la dernière pression, sans décimale, par exemple `997`, puis le graphe des dernières pressions entre 950 et 1050 hPa, avec une courbe rouge, et `hPa` en bas ;
- **Boussole** : la rose des vents, seule, sans texte : elle tourne pour que `N` et l'aiguille montrent le nord.

Le bouton RIGHT du D-PAD ou le bouton A passe à la page suivante, et revient à la première après la dernière. LEFT ou B revient à la page précédente. Sur une V1a ou une V1b, une main qui balaie le capteur de gestes vers la droite passe aussi à la page suivante. Sur une V1a ou une V1b, les pages s'affichent en niveaux de gris sur l'écran de 128 pixels ; la jauge y est d'un gris plus clair que son fond.

Au démarrage, sur une V1c, la console reçoit `[STeaMi] Gesture: this STeaMi is a V1c, it has no gesture sensor (APDS-9960 is on V1a/V1b only). read() will return NONE. (E20)` : le programme continue avec les boutons seuls. Elle reçoit ensuite la liste des composants de la carte, comme dans [board_info](./reconnaitre-la-carte.md) : `OK` pour ceux que l'exemple utilise, `not tried` pour les autres (mouvement, distance, batterie), `, calibrated` après un composant qui a reçu une calibration de la zone de configuration, et `GC9A01 screen OK` (`SSD1327 screen OK` sur une V1a ou une V1b). Si un capteur ne répond pas, sa page affiche `--` à la place de la valeur, la courbe de la pression a des trous, et la rose n'a pas d'aiguille.

## Le programme

```python file=.external/micropython-steami-sample/examples/steami-board/weather-station/main.py

```

**Dossier** : <LienSample id="steami-board/weather-station" />.

## Comment ça marche

<!-- cspell:disable-next-line -->

`ecran.begin()` vient en tête du programme, avant les capteurs : l'image de l'écran de la V1c demande un grand bloc de mémoire d'un seul tenant, plus facile à trouver tant que la mémoire est encore vide. Le programme démarre ensuite chaque classe avec `begin()`, puis `Steami.print_info()` écrit la liste des composants.

`page` donne la page affichée, de 0 à 3, et `PAGES` leurs titres. `a_des_gestes` garde le résultat de `gestes.begin()`, `False` sur une V1c. `(page + 1) % 4` passe à la suivante et revient à 0 après 3 ; `(page + 3) % 4` revient à la précédente, et passe de 0 à 3, sans nombre négatif. `dessiner()` refait toute l'image à chaque tour : `clear()`, les widgets de la page, puis `show()`, qui l'envoie à l'écran (voir [Mettre en page avec Screen](../../../../explorer/ecran/widgets/index.md#mettre-en-page-avec-screen)) :

<!-- cspell:disable-next-line -->

- la page 0 écrit la valeur avec `value()`. `une_decimale()` prépare le texte, avec un chiffre après le point, ou `--` quand la mesure vaut `nan` ;
- la page 1 trace d'abord la [jauge](../../../../explorer/ecran/widgets/jauge.md) avec `gauge()`, puis écrit le titre et la valeur par-dessus. `COULEUR_JAUGE` vaut le bleu sur une V1c ; sur l'écran en niveaux de gris, le bleu donnerait le gris du fond de la jauge, et le programme prend un gris plus clair ;
- la page 2 trace le [graphe](../../../../explorer/ecran/widgets/graphe.md) de la liste `historique` avec `graph()` : la partie entière de la dernière valeur au-dessus du cadre, trois repères (`1050`, `1000`, `950`), une ligne pointillée au milieu et la courbe en rouge. Une valeur `nan` laisse un trou ;
- la page 3 dessine la [boussole](../../../../explorer/ecran/widgets/boussole.md) avec `compass()` : la rose remplit l'écran, sans titre. Le cap n'est juste qu'avec une calibration `cm` enregistrée dans la zone de configuration : cet exemple ne calibre rien.

La pression est mesurée à chaque tour de la boucle, quelle que soit la page affichée : la liste garde les 40 dernières, et `pop(0)` retire la plus ancienne. Un tour dure au moins 200 ms, plus le temps de dessiner l'image : en arrivant sur la page Pressure, la courbe montre déjà au moins les 8 dernières secondes. `gesture.read()`, sans délai, ne décode que ce que le capteur a déjà enregistré.

La boucle ne lit les boutons qu'une fois par tour. Un appui bref fait entre deux lectures n'est pas perdu (voir [Les appuis brefs entre deux appels](../../../../explorer/led-boutons/boutons.md#les-appuis-brefs-entre-deux-appels)) : la page change à l'image suivante. Le bloc `try` … `finally` efface l'écran quand le programme est interrompu, par Ctrl-C ou par le bouton **Arrêter**.

## En Arduino

Le même exemple s'appelle [WeatherStation](../../../../../arduino/reference/exemples/steami-board/carte/station-meteo.md) dans la bibliothèque Arduino, où le croquis vient du dépôt arduino-steami-sample : l'unité de la température y est `°C`, et son graphe n'a que deux repères.
