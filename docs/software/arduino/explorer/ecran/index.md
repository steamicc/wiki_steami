---
title: Écran
sidebar_position: 3
parite_sections_seules:
  - De MicroPython à Arduino
description: "Dessiner et écrire sur l'écran rond de la carte."
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';
import EssayerExemple from '@site/src/components/EssayerExemple';
import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore colour hline vline -->

# Écran

L'écran rond de la STeaMi change avec la release (voir [Les écrans de la carte](/docs/hardware/main-components/display) et [Révisions](/docs/hardware/revisions)) : un OLED de 128 × 128 pixels en 16 niveaux de gris (contrôleur SSD1327) sur une V1a ou une V1b, un TFT couleur de 240 × 240 pixels (contrôleur GC9A01) sur une V1c. La bibliothèque STeaMi le pilote avec deux classes, qui choisissent elles-mêmes l'écran de la release : le même programme dessine la même image sur les trois cartes.

- `SteamiDisplay` dessine des formes et du texte, en pixels.
- `SteamiScreen` est une `SteamiDisplay` qui place elle-même titres, valeurs et barres sur l'écran rond, et dessine des widgets ronds : jauge, boussole, montre, visages, graphe, avec `SteamiHistory`, et menu.

Le texte de l'écran de la V1c s'écrit dans la police Spleen : des caractères de 8 pixels de large et 16 de haut, avec les lettres accentuées.

Avant de commencer, installer la bibliothèque **STeaMi** depuis le gestionnaire de bibliothèques (voir [Bibliothèques STeaMi](../../demarrer/installation.md)). Si la compilation s'arrête sur un en-tête introuvable, par exemple `SteamiScreen.h: No such file or directory`, ou sur une fonction inconnue, par exemple `has no member named 'gauge'` ou `'SteamiHistory' was not declared in this scope`, la bibliothèque STeaMi installée est trop ancienne : la mettre à jour depuis le même gestionnaire. Les programmes affichent leurs messages d'erreur dans le moniteur série, à 115200 bauds.

Les exemples de la bibliothèque qui utilisent ces classes sont dans **Fichier → Exemples → STeaMi → STEAMI_BOARD** : la page [Exemples STEAMI_BOARD](../../reference/exemples/steami-board/index.md) les explique un par un, avec une photo de l'écran et un bouton pour les envoyer sur la carte.

Les croquis accompagnés d'un bouton **Essayer sur la carte** viennent du dépôt [arduino-steami-sample](https://github.com/steamicc/arduino-steami-sample), où chacun est compilé pour la STeaMi. Ils y sont republiés sous licence GPL-3.0. Le bouton envoie sur la carte le programme compilé.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Premier programme

```cpp file=.external/arduino-steami-sample/examples/ecran/premier-programme/premier-programme.ino

```

<EssayerExemple id="ecran/premier-programme" source="sample" />

**À l'écran**, sur une V1c :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : STeaMi en titre, TEMP au-dessus de 21.5 °C au centre, Bonjour ! en bas](/img/software/arduino/jumelles/ecran-premier-programme-v1c.webp)

</Release>
</ReleaseTabs>

`begin()` reconnaît la release, démarre l'écran et réserve en mémoire vive l'image dans laquelle le programme dessine. `title()`, `value()` et `subtitle()` placent le texte sans coordonnées (voir [Mettre en page avec SteamiScreen](./widgets/index.md#mettre-en-page-avec-steamiscreen)) : `value(21.5f, "°C", SteamiAt::CENTER, "TEMP")` écrit 21,5 au centre, l'unité en dessous et l'étiquette `TEMP` au-dessus.

### Si l'écran ne démarre pas

Si `begin()` échoue, la bibliothèque écrit un message codé dans le moniteur série (voir [Les messages](/docs/software/arduino/explorer/avance/carte/messages)), `error()` le résume, et les fonctions de dessin et `show()` ne font plus rien :

- `E30`, quand la release reste inconnue : `[STeaMi] SteamiDisplay: cannot tell if this board is a V1a/V1b or a V1c. Add #define STEAMI_BOARD_V1C (or V1B) before #include <STeaMi.h>. (E30)`, et `error()` vaut `unknown board`. Forcer alors la release (voir [Forcer la release](/docs/software/arduino/explorer/avance/carte/forcer)).
- `E31`, sur une V1c, quand l'image de l'écran couleur ne trouve pas 115 200 octets de mémoire vive d'un seul bloc : `[STeaMi] SteamiDisplay: not enough RAM for the colour screen (115200 bytes in one block). Call screen.begin() first in setup(). (E31)`, et `error()` vaut `no memory`. Une V1a ou une V1b, dont l'image ne fait que 8 192 octets, n'écrit jamais ce message.

C'est pourquoi `begin()` s'appelle au tout début de `setup()`, tant que la mémoire est encore libre, et jamais dans l'initialisation d'une variable globale. Si le programme dessine sans avoir appelé `begin()`, le premier dessin démarre l'écran. Avec `SteamiScreen`, les messages commencent par `SteamiScreen:` au lieu de `SteamiDisplay:`.

## De MicroPython à Arduino

Les widgets de `SteamiScreen` reprennent ceux de la [bibliothèque MicroPython de la STeaMi](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami_screen), avec les mêmes noms et les mêmes rôles. Seule l'écriture change :

| MicroPython                                               | Arduino                                                                 |
| --------------------------------------------------------- | ----------------------------------------------------------------------- |
| `screen = Screen(display)`                                | `SteamiScreen screen;` puis `screen.begin();` au début de `setup()`     |
| `screen.value(v, unit="%", at="W", label="HUM", color=C)` | `screen.value(v, "%", SteamiAt::W, "HUM", C)`                           |
| `screen.subtitle("a", "b", color=C)`                      | `screen.subtitle("a", "b", C)` (trois lignes au plus)                   |
| `screen.bar(v, max_val=100, color=C)`                     | `screen.bar(v, 100, C)`                                                 |
| `screen.text("x", at="NE", scale=2)`                      | `screen.text("x", SteamiAt::NE, STEAMI_WHITE, 2)`                       |
| `screen.scroll("x", delay_ms=30, color=C)`                | `screen.scroll("x", 30, C)`                                             |
| `screen.gauge(v, min_val, max_val, color=C)`              | `screen.gauge(v, min, max, C)`                                          |
| `screen.graph(data, min_val, max_val)`                    | `screen.graph(historique, min, max)` avec un `SteamiHistory<N>`         |
| `screen.menu(items, selected=i)`                          | `i = screen.menu(ITEMS, i);` (taille du tableau déduite, indice ramené) |
| `screen.face("happy", color=C)`                           | `screen.face(SteamiFace::HAPPY, C)`                                     |
| `"N"`, `"NE"`… `"CENTER"` ; `BLACK`… `YELLOW`             | `SteamiAt::N`… `SteamiAt::CENTER` ; `STEAMI_BLACK`… `STEAMI_YELLOW`     |
| `screen.center`, `screen.radius`, `screen.width`          | `centerX()`, `centerY()`, `radius()`, `width()`                         |

## Les pages de cette catégorie

- [Dessiner](./dessiner/index.md) : `SteamiDisplay`, les formes, les couleurs et le texte, en pixels.
- [Widgets](./widgets/index.md) : mettre en page avec `SteamiScreen`, puis une page par widget : titre, valeur et barre, jauge, graphe et historique, menu, boussole, montre, visages, texte défilant.
- [Pilotes SSD1327 et GC9A01](./pilotes/index.md) : les pilotes des deux écrans, pour ce que la classe n'offre pas.

**En faire un projet** : [Snake](/docs/software/arduino/projets/jeux/snake), [Dino Steam](/docs/software/arduino/projets/jeux/dino-steam).

## Voir aussi

- La même page [en MicroPython](../../../micropython/explorer/ecran/index.md) et [en blocs](../../../blocs/explorer/ecran/index.md).
- [Explorer la carte](../index.md) : un programme minimal pour chaque capteur de la carte.
- [Reconnaître la carte](../avance/carte/index.md) : la reconnaissance de la release, les calibrations et les messages.
- [Exemples STEAMI_BOARD](../../reference/exemples/steami-board/index.md) : les exemples de `SteamiDisplay` et `SteamiScreen`, avec une capture de l'écran.
- [Les écrans de la carte](/docs/hardware/main-components/display) : le matériel des deux écrans.
