---
title: Reconnaître la carte
sidebar_position: 4.5
---

# Reconnaître la carte

Ce programme de la bibliothèque affiche la release reconnue, d'où vient la réponse, puis l'état de chaque composant :

```python file=.external/micropython-steami-lib/lib/steami/examples/board_info.py

```

La release est cherchée une seule fois, dans cet ordre :

1. une release imposée par le programme, avec `Steami.begin("V1c")` (ou `"V1a"`, `"V1b"`) : rien n'est lu sur la carte ;
2. le code de révision enregistré dans la zone de configuration du DAPLink, s'il existe (voir [Identifier sa version](/docs/hardware/revisions#identifier-sa-version)) ;
3. sinon, les capteurs qui répondent sur le bus I²C : un BME280 désigne une V1c, un WSEN-HIDS, un WSEN-PADS ou un APDS-9960 une V1a ou une V1b, sans pouvoir les distinguer.

Sur une V1c, la première ligne affichée ressemble à `[STeaMi] Board V1c (read from the board config, revision 131)`. Dans un programme, `Steami.release_name()` donne la release en texte (`"V1c"`, ou `"unknown"` si aucun capteur n'a répondu), `Steami.is_v1c()` vaut `True` sur une V1c, et `Steami.has(Function.LIGHT)` dit à l'avance si la release possède une fonction (`Steami`, `Function` : `from steami import Function, Steami`).
