---
title: Une alarme de porte
sidebar_position: 3
description: 'Une carte sur la porte, une autre qui prévient.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Une alarme de porte

Deux cartes surveillent une porte. Fixer la première sur le cadre d'une porte, avec un aimant sur la porte juste en face. Y appuyer sur A, puis suivre l'écran : ouvrir la porte et appuyer sur A, la fermer et appuyer sur A. La carte ne doit plus bouger ensuite. Garder la seconde avec soi et y appuyer sur B. Quand la porte s'ouvre, l'aimant s'éloigne et la carte gardée sonne. A arrête la sonnerie.

**Matériel** : un aimant et deux cartes, avec ce même croquis et la [pile radio](/docs/software/preparer/pile-radio) sur chacune. Une carte peut aussi exécuter le [programme en MicroPython](/docs/software/micropython/projets/plusieurs/alarme-porte) : les messages sont les mêmes.

![Écran rond de la carte : Alarme, Ouverte en rouge et A : silence](/img/software/micropython/projets/alarme-porte.webp)

```cpp file=.external/arduino-steami-sample/examples/projets/alarme-porte/alarme-porte.ino

```

<EssayerExemple id="projets/alarme-porte" source="sample" />

La première carte retient le champ magnétique porte **ouverte**, sur les trois axes. Ensuite, la porte est fermée quand ce champ a beaucoup changé, quel que soit le sens de l'aimant, et ouverte quand il est presque revenu. Il y a donc **deux limites**, 700 et 350 microteslas : entre les deux, l'état ne change pas, et l'alarme n'hésite pas.

La force seule ne suffirait pas : selon sa place, un aimant l'augmente ou la diminue.

Elle annonce `1` (ouverte) ou `0` (fermée), sans arrêt. La seconde distingue donc trois cas : ouverte, fermée, ou **plus rien**. Une alarme en panne ne doit pas passer pour une porte fermée. Si d'autres groupes font le même projet à côté, changer `NOM` sur ses deux cartes.

**Défi** : compter les ouvertures sur la carte que l'on garde.

<details>
<summary>Une solution</summary>

Créer le compteur en haut du croquis, à côté de `sonne` :

```cpp norun
int ouvertures = 0;
```

Puis l'augmenter dans `montrerPorte()`, quand la porte s'ouvre :

```cpp norun
    ouvertures++;
    Serial.print("Ouvertures : ");
    Serial.println(ouvertures);
```

</details>

**En MicroPython** : [Une alarme de porte](/docs/software/micropython/projets/plusieurs/alarme-porte).

**Pour comprendre** : [Le champ magnétique](/docs/software/arduino/explorer/mouvement/boussole#mesurer-le-champ-magnétique) et [Messages radio](/docs/software/arduino/explorer/radio/messages-radio).
