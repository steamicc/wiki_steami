---
title: Écran
sidebar_position: 3
description: "Dessiner et écrire sur l'écran rond de la carte."
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';
import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore blit framebuf viper -->

# Écran

L'écran rond de la STeaMi change avec la release (voir [Les écrans de la carte](/docs/hardware/main-components/display) et [Révisions](/docs/hardware/revisions)) : un OLED de 128 × 128 pixels en 16 niveaux de gris (contrôleur SSD1327) sur une V1a ou une V1b, un TFT couleur de 240 × 240 pixels (contrôleur GC9A01) sur une V1c. En MicroPython, la classe `Screen` du paquet [`steami`](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami) reconnaît la release et pilote l'écran de la carte : le même programme dessine la même image sur les deux écrans, mise à l'échelle.

`steami.Screen` offre toute l'interface de la bibliothèque [`steami_screen`](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami_screen) : des formes et du texte en pixels, et des widgets qui se placent seuls sur l'écran rond (titre, valeur, barre, jauge, graphe, menu, boussole, montre, visages). Les pilotes `ssd1327` et `gc9a01`, présentés dans [Pilotes SSD1327 et GC9A01](./pilotes/index.md), ne servent que pour ce que la classe n'offre pas.

Si un programme s'arrête sur une fonction inconnue, par exemple `text_height()`, le firmware MicroPython de la carte est trop ancien : le bouton **Essayer sur la carte** propose au besoin d'installer la version suivie par le wiki (voir [Installer MicroPython, si la carte le demande](../../demarrer/premier-essai.md#3-installer-micropython-si-la-carte-le-demande)). Un programme qui utilise directement le pilote `ssd1327` reste réservé aux V1a et V1b.

Les exemples de la bibliothèque `steami_screen` sont expliqués un par un sur la page [Exemples STEAMI_SCREEN](../../reference/exemples/steami-board/ecran/index.md), avec un bouton pour les essayer sur la carte.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Premier programme

```python file=.external/micropython-steami-sample/examples/ecran/premier-programme/main.py

```

**Dossier** : <LienSample id="ecran/premier-programme" />.

**À l'écran**, sur une V1c :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1a ou V1b : STeaMi en titre, TEMP au-dessus de 21.5 °C au centre, Bonjour ! en gris en bas](/img/software/micropython/jumelles/ecran-premier-programme-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : STeaMi en titre, TEMP en petit au-dessus de 21.5 °C au centre, Bonjour ! en gris en bas](/img/software/micropython/jumelles/ecran-premier-programme-v1c.webp)

</Release>
</ReleaseTabs>

`Screen()` ne touche pas au matériel. `begin()` reconnaît la release, démarre l'écran et réserve en mémoire vive l'image dans laquelle le programme dessine ; si le programme ne l'appelle pas, le premier dessin le fait. Toutes les instances de `Screen` dessinent sur le même écran.

Le dessin se fait dans cette image, et rien n'apparaît avant l'appel à `show()`, qui l'envoie en entier à l'écran. Ce qui dépasse de l'écran est coupé, sans erreur. `clear()` remplit l'image de noir, ou d'une autre couleur passée en argument, et les fonctions dessinent dans l'ordre des appels : un dessin plus tardif passe par-dessus les précédents.

### Si l'écran ne démarre pas

`begin()` renvoie `True` quand l'écran est prêt. Sinon, la bibliothèque écrit un message codé dans la console, `error()` le résume, et les fonctions de dessin et `show()` ne font plus rien, sans erreur Python :

- `E30`, quand la release reste inconnue : `error()` vaut `"unknown board"`. Forcer alors la release au début du programme avec `Steami.begin("V1c")` (ou `"V1b"`), après `from steami import Steami`.
- `E31`, quand l'image ne trouve pas assez de mémoire vive d'un seul bloc : 28 800 octets sur une V1c, 8 192 sur une V1a ou une V1b. `error()` vaut `"no memory"`.

C'est pourquoi `begin()` s'appelle au tout début du programme, avant que la mémoire ne soit morcelée par d'autres objets. Le premier programme et ceux des formes, du texte et des couleurs testent ce retour : sans écran, ils écrivent « Pas d'écran : » suivi de la cause et ne dessinent rien.

```python run
from steami import Screen

screen = Screen()
if not screen.begin():
    print("Écran indisponible :", screen.error())
print("Écran :", screen.chip())  # GC9A01 sur une V1c, SSD1327 sur une V1a ou une V1b
```

## Rafraîchir l'écran

`show()` envoie toute l'image à l'écran, même si un seul pixel a changé. Dans une boucle, le plus simple est de refaire toute l'image à chaque tour, comme les programmes de cette catégorie : `clear()`, les dessins, puis `show()`. Pour ne changer qu'une zone, l'effacer d'abord avec un rectangle plein de la couleur du fond, `rect(x, y, w, h, BLACK, fill=True)`, puis la redessiner : `show()` envoie quand même toute l'image. Pour une animation qui ne touche qu'une bande de l'écran, deux solutions sont plus rapides : `scroll()` pour un [texte défilant](./widgets/texte-defilant.md), ou `show_rows(y, h)`, qui n'envoie que les `h` lignes à partir de la ligne `y`.

La durée de `show()` limite la vitesse d'une animation :

<ReleaseTabs>
<Release releases="v1a v1b">

L'image fait 8 192 octets (deux pixels par octet), envoyés sur le bus SPI à 10 MHz : le transfert seul dure environ 6,6 ms.

</Release>
<Release releases="v1c">

`show()` prend environ 74 ms, mesurées sur la carte : une animation redessinée à chaque image dépasse donc à peine 13 images par seconde, moins le temps du dessin. L'image de 28 800 octets est convertie en couleurs de l'écran 16 lignes à la fois, puis envoyée sur le bus SPI à 32 MHz, le maximum du bus sur la STeaMi.

`show()` n'est pas synchronisé avec le balayage de l'écran, dont le signal de synchronisation n'est pas câblé sur la carte : dans une animation rapide, une image peut s'afficher à moitié ancienne et à moitié nouvelle (déchirement).

</Release>
</ReleaseTabs>

## Performances

- **Mémoire vive** : l'image occupe 28 800 octets sur une V1c (plus 7 680 octets pour la conversion vers l'écran), 8 192 sur une V1a ou une V1b. `begin()` la réserve d'un seul bloc : l'appeler au début du programme évite l'erreur `E31` (voir [Si l'écran ne démarre pas](#si-lécran-ne-démarre-pas)).
- **Code natif** : les parties lentes de la bibliothèque sont écrites avec l'émetteur `@micropython.viper`, qui compile une fonction Python en code machine : la conversion de l'image de la V1c pour l'écran (3,6 ms par bande de 16 lignes, contre 7,1 ms auparavant) et l'écriture du texte Spleen. Les détails et les mesures sont dans le [README du pilote gc9a01](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/gc9a01/README.md#memory) et dans celui de [`steami_screen`](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/steami_screen/README.md#gc9a01-round-colour-screen).
- **Dans un programme** : une boucle Python qui appelle `pixel()` pour chaque point est lente ; préférer `rect(…, fill=True)`, `line()` ou `circle()`, qui tracent des lignes entières. Pour un calcul de pixels vraiment lourd, la documentation MicroPython explique [comment accélérer un programme](https://docs.micropython.org/en/latest/reference/speed_python.html), avec `@micropython.native` et `@micropython.viper`.
- **Cadence** : une boucle qui redessine l'écran plus vite que `show()` ne l'envoie ne gagne rien ; une pause de 100 à 500 ms, comme dans les programmes de cette catégorie, suffit pour afficher une mesure.

## Les pages de cette catégorie

- [Dessiner](./dessiner/index.md) : coordonnées et mise à l'échelle, formes, texte et couleurs, en pixels.
- [Widgets](./widgets/index.md) : mettre en page sans coordonnées, puis une page par widget : titre, valeur et barre, jauge, graphe, menu, boussole, montre, visages, texte défilant.
- [Pilotes SSD1327 et GC9A01](./pilotes/index.md) : les pilotes des deux écrans, pour ce que `Screen` n'offre pas.

**En faire un projet** : [Une tortue qui dessine](/docs/software/micropython/projets/objets/tortue), [Snake](/docs/software/micropython/projets/jeux/snake), [Dino Steam](/docs/software/micropython/projets/jeux/dino-steam).

## Voir aussi

- La même page [en Arduino](../../../arduino/explorer/ecran/index.md) et [en blocs](../../../blocs/explorer/ecran/index.md).
- [Premier essai pas à pas](../../demarrer/premier-essai.md) : le bouton **Essayer sur la carte**.
- [Écran en Arduino](../../../arduino/explorer/ecran/index.md) : les mêmes widgets avec `SteamiScreen`, et la [correspondance entre MicroPython et Arduino](../../../arduino/explorer/ecran/index.md#de-micropython-à-arduino).
- [Exemples STEAMI_SCREEN](../../reference/exemples/steami-board/ecran/index.md) : les exemples de `steami_screen`, expliqués un par un.
- [Les écrans de la carte](/docs/hardware/main-components/display) : le matériel des deux écrans.
- [README de `steami_screen`](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/steami_screen/README.md) : la référence complète de l'interface, en anglais.
