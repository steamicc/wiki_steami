---
title: Nommer la couleur dominante
sidebar_position: 3
description: "L'écran nomme la couleur dominante d'un objet tenu près du capteur."
---

<!-- cspell:ignore activites projets -->

# Nommer la couleur dominante

Ce programme demande une V1a ou une V1b.

**Ce qu'on observe** : la couleur dominante d'un objet s'affiche sur l'écran. Au démarrage, la console écrit un titre, `Lampe de couleur`, encadré de lignes de signes `=`, puis `Ctrl-C pour arrêter.` et `Calibration de la lumière ambiante... Laisser le capteur découvert.`. Pendant un peu plus de trois secondes, l'écran affiche `Calibration...` et `Ne pas couvrir`, en blanc sur fond noir : laisser le capteur découvert, dans la lumière habituelle de la pièce. La console écrit ensuite `Calibration terminée. Limite fixée à :` suivi d'un nombre.

L'écran montre alors `Dominante :` en haut, le nom de la couleur qui domine en dessous (`ROUGE`, `VERT`, `BLEU`, `MIXTE` ou `SOMBRE`), puis les quatre canaux sur deux lignes : `R:` et `G:` sur la première, `B:` et `C:` sur la seconde, par exemple `R:151` ou `C:412`. L'image se renouvelle plusieurs fois par seconde. Le fond est gris clair dans la lumière de la pièce ; il s'assombrit quand une main ou un objet fait de l'ombre au capteur, et le texte passe alors du noir au blanc. Un objet coloré tenu tout près du capteur change le nom affiché. Après la calibration, la console n'écrit plus rien. **Arrêter** fait écrire `Lampe de couleur arrêtée.`, éteint la mesure de lumière et laisse l'écran noir.

```python file=.external/micropython-steami-sample/examples/apds9960/color-lamp/main.py

```

**Dossier** : <LienSample id="apds9960/color-lamp" />.

**Comment ça marche** : `Screen()` et `screen.begin()` viennent en premier, tant que la mémoire est encore libre : l'image de l'écran occupe 8 192 octets d'un seul bloc sur une V1a ou une V1b (voir [Si l'écran ne démarre pas](/docs/software/micropython/explorer/ecran#si-lécran-ne-démarre-pas)). Le programme crée ensuite le driver, sur le bus I²C interne `Steami.i2c()`, et lance les mesures de lumière avec `enable_light_sensor()`. Sur une V1c, il s'arrête à la création du driver, avant de rien dessiner.

Les positions du dessin sont données pour l'écran de 128 pixels. La fonction `texte_en()` les convertit avec `screen.u()` (voir [Coordonnées et mise à l'échelle](/docs/software/micropython/explorer/ecran/dessiner#coordonnées-et-mise-à-léchelle)). La fonction `texte_centre()` calcule la position horizontale d'un texte centré à partir de la largeur de l'écran et de `screen.max_chars`, le nombre de caractères qui tiennent dans cette largeur : un caractère fait 8 pixels de large.

La calibration lit 30 fois le canal clair, avec une pause de 100 ms après chaque lecture : elle dure environ trois secondes, suivies d'une pause d'une demi-seconde. La moyenne, entière, donne la limite `clair_max` : cette moyenne plus 10 %. Dans le noir complet, la limite vaudrait 0 ; elle vaut alors 1, pour que le calcul du fond ne divise jamais par zéro.

Dans la boucle, le programme lit les quatre canaux l'un après l'autre. Comme les lectures ne prennent que quelques millisecondes et n'attendent pas de nouvelle mesure, les quatre valeurs viennent en général de la même mesure. Il calcule ensuite le niveau de gris du fond, de 0 (noir) à 15 (blanc) : le canal clair, ramené entre 10 et la limite, multiplié par 15 et divisé par la limite. Dans la lumière de la calibration, le niveau vaut en général 13, un gris clair ; au-delà de la limite, il vaut 15. La couleur du fond est le triplet `(niveau × 17, niveau × 17, niveau × 17)`, un gris que l'écran des V1a et V1b affiche exactement à ce niveau (voir [Les couleurs](/docs/software/micropython/explorer/ecran/dessiner/couleurs)). Le texte s'écrit en noir (`BLACK`) quand le niveau dépasse 7, en blanc (`WHITE`) sinon : il passe au blanc quand le canal clair tombe sous les 8/15 de la limite, soit environ 59 % de la lumière mesurée pendant la calibration. Si la calibration se fait presque dans le noir (limite sous 10), le niveau dépasse 15, hors de l'échelle de gris de l'écran : calibrer dans une pièce éclairée.

Le nom de la couleur suit ces règles :

- `SOMBRE` si le canal clair vaut 10 ou moins (`CLAIR_MIN`), quelle que soit la calibration ;
- `ROUGE` si R dépasse à la fois G et B de plus de 3 (`SEUIL_DOMINANTE`) ; `VERT` et `BLEU` de la même façon ;
- `MIXTE` sinon.

L'écart de 3 est petit devant des valeurs de plusieurs centaines : `MIXTE` ne s'affiche que si les deux plus grands canaux colorés sont presque égaux. Les trois canaux colorés n'ont pas forcément la même sensibilité : une lumière blanche ou un objet gris peut aussi donner `ROUGE`, `VERT` ou `BLEU`.

Chaque tour de boucle refait toute l'image : `screen.clear()` la remplit du gris du fond, `texte_centre()` écrit `Dominante :` et le nom, `texte_en()` écrit les quatre canaux, puis `screen.show()` envoie l'image et le programme attend 100 ms. Le bloc `try` … `finally` éteint la mesure de lumière avec `disable_light_sensor()` et efface l'écran, même quand le programme est interrompu par Ctrl-C ou par **Arrêter**.

Le dessin passe par `steami.Screen` : il conviendrait aussi à l'écran rond de 240 pixels de la V1c, mais sur cette carte l'exemple s'arrête avant, faute de capteur. Le croquis Arduino de la page [Nommer la couleur dominante](/docs/software/arduino/explorer/lumiere/lampe) fait le même dessin, avec les mêmes textes ; il attend une nouvelle mesure pour chaque canal, et ses quatre valeurs viennent donc de quatre mesures successives. Sur une V1c, il écrit `APDS9960 non détecté.` sur la console et sur l'écran, au lieu de s'arrêter sur une erreur.
