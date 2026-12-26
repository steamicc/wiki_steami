---
title: Une station météo
sidebar_position: 6
description: 'Température, humidité, pression et boussole sur quatre pages.'
---

<!-- cspell:ignore celsius colour dbfs isnan pullup -->

# Une station météo

La carte affiche la température, l'humidité, la pression et le cap de la boussole, une page chacun. RIGHT ou A passe à la page suivante, LEFT ou B revient à la précédente.

**Matériel** : la carte seule.

**Sans carte** : le bouton **Simuler**, au-dessus du programme, lance la station dans la page.

## Ce qu'on observe

<video src="/img/software/micropython/projets/weather-station-video.webm" poster="/img/software/micropython/projets/weather-station-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : le bouton A passe de la température à l'humidité, puis à la courbe de la pression et à la boussole qui tourne"></video>

Quatre pages, en commençant par la première :

- **Température** : `Température` en haut, la température au centre, par exemple `27.0`, et `C` en dessous ;
- **Humidité** : une jauge bleue autour de l'écran, de `0` à `100`, avec `Humidité` en haut, l'humidité, par exemple `28.5`, et `%` en dessous ;
- **Pression** : `Pression` en haut, la dernière pression, sans décimale, par exemple `997`, puis le graphe des dernières pressions entre 950 et 1050 hPa, avec une courbe rouge, et `hPa` en bas ;
- **Boussole** : la rose des vents, seule, sans texte : elle tourne pour que `N` et l'aiguille montrent le nord.

Le bouton RIGHT du D-PAD ou le bouton A passe à la page suivante, et revient à la première après la dernière. LEFT ou B revient à la page précédente. Sur une V1a ou une V1b, une main qui balaie le capteur de gestes vers la droite passe aussi à la page suivante. Sur une V1a ou une V1b, les pages s'affichent en niveaux de gris sur l'écran de 128 pixels ; la jauge y est d'un gris plus clair que son fond.

Au démarrage, sur une V1c, la console reçoit `[STeaMi] Gesture: this STeaMi is a V1c, it has no gesture sensor (APDS-9960 is on V1a/V1b only). read() will return NONE. (E20)` : le programme continue avec les boutons seuls. Elle reçoit ensuite la liste des composants de la carte, comme dans [Reconnaître la carte](/docs/software/micropython/reference/exemples/steami-board/carte/reconnaitre-la-carte) : `OK` pour ceux que l'exemple utilise, `not tried` pour les autres (mouvement, distance, batterie), `, calibrated` après un composant qui a reçu une calibration de la zone de configuration, et `GC9A01 screen OK` (`SSD1327 screen OK` sur une V1a ou une V1b). Si un capteur ne répond pas, sa page affiche `--` à la place de la valeur, la courbe de la pression a des trous, et la rose n'a pas d'aiguille.

## Le programme

```python file=.external/micropython-steami-sample/examples/steami-board/weather-station/main.py simuler consigne="Appuyer sur A pour changer de page. Température, Humidité, Pression et Direction changent les mesures."

```

**Dossier** : <LienSample id="steami-board/weather-station" />.

## Comment ça marche

<!-- cspell:disable-next-line -->

`ecran.begin()` vient en tête du programme, avant les capteurs : l'image de l'écran de la V1c demande un grand bloc de mémoire d'un seul tenant, plus facile à trouver tant que la mémoire est encore vide. Le programme démarre ensuite chaque classe avec `begin()`, puis `Steami.print_info()` écrit la liste des composants.

`page` donne la page affichée, de 0 à 3, et `PAGES` leurs titres. `a_des_gestes` garde le résultat de `gestes.begin()`, `False` sur une V1c. `(page + 1) % 4` passe à la suivante et revient à 0 après 3 ; `(page + 3) % 4` revient à la précédente, et passe de 0 à 3, sans nombre négatif. `dessiner()` refait toute l'image à chaque tour : `clear()`, les widgets de la page, puis `show()`, qui l'envoie à l'écran (voir [Mettre en page avec Screen](/docs/software/micropython/explorer/ecran/widgets#mettre-en-page-avec-screen)) :

<!-- cspell:disable-next-line -->

- la page 0 écrit la valeur avec `value()`. `une_decimale()` prépare le texte, avec un chiffre après le point, ou `--` quand la mesure vaut `nan` ;
- la page 1 trace d'abord la [jauge](/docs/software/micropython/explorer/ecran/widgets/jauge) avec `gauge()`, puis écrit le titre et la valeur par-dessus. `COULEUR_JAUGE` vaut le bleu sur une V1c ; sur l'écran en niveaux de gris, le bleu donnerait le gris du fond de la jauge, et le programme prend un gris plus clair ;
- la page 2 trace le [graphe](/docs/software/micropython/explorer/ecran/widgets/graphe) de la liste `historique` avec `graph()` : la partie entière de la dernière valeur au-dessus du cadre, trois repères (`1050`, `1k` pour 1000, `950`), une ligne pointillée au milieu et la courbe en rouge. Une valeur `nan` laisse un trou ;
- la page 3 dessine la [boussole](/docs/software/micropython/explorer/ecran/widgets/boussole) avec `compass()` : la rose remplit l'écran, sans titre. Le cap n'est juste qu'avec une calibration `cm` enregistrée dans la zone de configuration : cet exemple ne calibre rien.

La pression est mesurée à chaque tour de la boucle, quelle que soit la page affichée : la liste garde les 40 dernières, et `pop(0)` retire la plus ancienne. Un tour dure au moins 200 ms, plus le temps de dessiner l'image : en arrivant sur la page Pression, la courbe montre déjà au moins les 8 dernières secondes. `gestes.read()`, sans délai, ne décode que ce que le capteur a déjà enregistré.

La boucle ne lit les boutons qu'une fois par tour. Un appui bref fait entre deux lectures n'est pas perdu (voir [Ne perdre aucun appui](/docs/software/micropython/explorer/led-boutons/boutons/appuis-brefs)) : la page change à l'image suivante. Le bloc `try` … `finally` efface l'écran quand le programme est interrompu, par Ctrl-C ou par le bouton **Arrêter**.

## En Arduino

Dans le croquis [Une station météo](/docs/software/arduino/projets/instruments/weather-station), l'unité de la température est `°C`, et le graphe n'a que deux repères.

**Pour comprendre** : [Mesurer la température, l'humidité et la pression](/docs/software/micropython/explorer/environnement/mesurer).
