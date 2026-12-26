---
title: Une station climat
sidebar_position: 7
description: 'Température, humidité et pression, avec un verdict de confort.'
---

<!-- cspell:ignore ddap celsius minmax pullup -->

# Une station climat

Fait-il bon dans la pièce ? La carte affiche la température, l'humidité et la pression sur un seul écran, avec un verdict de confort et une jauge dont la couleur suit ce verdict. Il n'y a rien à régler : lancer le programme et lire l'écran.

**Matériel** : la carte seule.

**Sans carte** : le bouton **Simuler**, au-dessus du programme, lance la station dans la page.

## Ce qu'on observe

<video src="/img/software/micropython/projets/station-env-video.webm" poster="/img/software/micropython/projets/station-env-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : la température monte et la jauge passe du vert au rouge avec CHAUD, puis elle descend et l'écran affiche FROID"></video>

Une jauge en anneau, ouverte en bas, suit le bord de l'écran, de `0` à `50` : elle se remplit en proportion de la température, dans une couleur qui dépend du confort. À l'intérieur, `CLIMAT` en gris en haut, la température au centre, par exemple `23.4`, avec `C` en dessous, puis deux lignes en gris foncé en bas : l'humidité et la pression, par exemple `H:45%  P:1008hPa`, et le verdict du confort. L'image est refaite chaque seconde. La console écrit au démarrage `Station climat démarrée` et `Ctrl-C pour arrêter.`, puis chaque seconde les trois mesures, par exemple `T:23.4C  H:45.2%  P:1008hPa`.

Le verdict et la couleur de la jauge suivent ces règles, dans cet ordre :

| Verdict   | Couleur de la jauge | Condition                                                                       |
| --------- | ------------------- | ------------------------------------------------------------------------------- |
| `IDEAL`   | vert                | température de 18 à 26 °C, humidité de 40 à 60 % et pression de 1000 à 1025 hPa |
| `CHAUD`   | rouge               | sinon, température au-dessus de 30 °C ou humidité au-dessus de 75 %             |
| `FROID`   | gris                | sinon, température sous 15 °C ou humidité sous 25 %                             |
| `P BASSE` | gris                | sinon, pression sous 1000 hPa                                                   |
| `P HAUTE` | gris clair          | sinon, pression au-dessus de 1025 hPa                                           |
| `OK`      | blanc               | dans les autres cas                                                             |

La pression lue est celle du lieu, et non celle ramenée au niveau de la mer : près du niveau de la mer, elle baisse d'environ 1 hPa tous les 8 m. Au-delà d'une centaine de mètres d'altitude, elle peut donc passer sous 1000 hPa même par beau temps ; à quelques centaines de mètres, elle y reste presque toujours, et le verdict ne vaut presque jamais `IDEAL`.

Si un capteur ne répond pas, la bibliothèque écrit une fois son message codé ; l'écran affiche alors `CLIMAT`, `--` au-dessus de `C` et `pas de mesure` en bas, sans jauge, et la console n'écrit plus de mesures. Au clic sur **Arrêter**, le programme écrit `Station climat arrêtée.` et efface l'écran.

## Le programme

```python file=.external/micropython-steami-sample/examples/steami-screen/station-env/main.py simuler consigne="Changer la Température, l'Humidité ou la Pression : le verdict change."

```

**Dossier** : <LienSample id="steami-screen/station-env" />.

## Comment ça marche

`Temperature`, `Humidity` et `Pressure` utilisent le BME280 sur une V1c ; sur une V1a ou une V1b, la température vient du WSEN-HIDS (ou du WSEN-PADS), l'humidité du WSEN-HIDS et la pression du WSEN-PADS (voir [Température, humidité, pression](/docs/software/micropython/explorer/environnement)). Chaque `read()` renvoie `nan` quand sa mesure manque : `dessiner_absence()` dessine alors l'écran d'absence. Sinon, le programme ramène l'humidité entre 0 et 100 %, puis `dessiner()` dessine l'écran :

- `gauge(int(temp), min_val=0, max_val=50, color=color)` trace l'anneau de 270° près du bord, avec ses deux bornes, `0` et `50`, en petits chiffres gris à ses deux bouts (voir [Jauge](/docs/software/micropython/explorer/ecran/widgets/jauge)). Le fond de l'anneau est gris foncé ; la partie remplie, dans la couleur du verdict, couvre la fraction `int(temp) / 50` de l'anneau : la température y compte en degrés entiers, tronquée. La jauge vient juste après `clear()`, pour que le texte s'écrive par-dessus.
- `value("{:.1f}".format(temp), unit="C")` écrit un texte déjà formaté, avec un chiffre après le point.
- `subtitle(…, label)` écrit les deux lignes du bas, en gris foncé (`DARK`) par défaut : seule la jauge prend la couleur du verdict.

`verdict_confort()` renvoie le verdict et sa couleur, en testant les règles du tableau dans l'ordre : `CHAUD` ne s'affiche que si les conditions d'`IDEAL` ne sont pas toutes remplies. Sur une V1a ou une V1b, la partie remplie de la jauge est éclaircie au besoin pour rester visible sur le fond gris foncé.

## En Arduino

Le croquis [Une station climat](/docs/software/arduino/projets/instruments/station-env) suit les mêmes règles.

**Pour comprendre** : [Mesurer la température, l'humidité et la pression](/docs/software/micropython/explorer/environnement/mesurer).
