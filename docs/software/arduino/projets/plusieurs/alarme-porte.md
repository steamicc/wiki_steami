---
title: Une alarme de porte
sidebar_position: 3
description: 'Une carte sur la porte, une autre qui prévient.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Une alarme de porte

Être prévenu quand quelqu'un ouvre une porte. Une carte surveille la porte, l'autre reste avec soi et sonne.

**Matériel** : un aimant et deux cartes, avec ce même croquis et la [pile radio](/docs/software/preparer/pile-radio) sur chacune.

Une carte peut aussi exécuter le [programme en MicroPython](/docs/software/micropython/projets/plusieurs/alarme-porte) : les messages sont les mêmes.

## Installer et essayer

[![La carte de la porte est fixée sur le cadre, l'aimant sur la porte, juste en face. Porte fermée, l'aimant est tout près et la carte annonce 0. Porte ouverte, l'aimant s'éloigne et la carte annonce 1 par radio : la carte gardée avec soi sonne](/img/diagrams/projet-alarme-porte.svg)](pathname:///img/diagrams/projet-alarme-porte.svg)

### Sur la porte

1. Fixer une carte sur le cadre, et l'aimant sur la porte, juste en face.
2. Appuyer sur le **bouton A** de cette carte : elle devient le capteur.
3. L'écran demande « Ouvrir » : ouvrir la porte, puis appuyer sur le **bouton A**.
4. L'écran demande « Fermer » : fermer la porte, puis appuyer sur le **bouton A**.
5. Si l'écran demande de rapprocher l'aimant, le faire, puis recommencer à l'étape 3.

La carte ne doit plus bouger ensuite.

### Avec soi

1. Appuyer sur le **bouton B** de l'autre carte : elle devient l'alarme.
2. Ouvrir la porte : l'alarme sonne. Son **bouton A** la fait taire.

## À l'écran

<video src="/img/software/micropython/projets/alarme-porte-video.webm" poster="/img/software/micropython/projets/alarme-porte-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : deux cartes côte à côte ; la porte s'ouvre, les deux écrans passent de Fermée en vert à Ouverte en rouge et l'alarme sonne, puis la porte se referme"></video>

Les deux cartes affichent « Fermée » en vert ou « Ouverte » en rouge. L'alarme peut aussi afficher « Muet » : elle ne reçoit plus rien du capteur, trop loin ou éteint.

## Le croquis

```cpp file=.external/arduino-steami-sample/examples/projets/alarme-porte/alarme-porte.ino

```

<EssayerExemple id="projets/alarme-porte" source="sample" />

## Comprendre le croquis

- **Comment la carte sait-elle que la porte est ouverte ?** Elle mesure le champ magnétique. Porte fermée, l'aimant est tout près et le change beaucoup ; porte ouverte, son effet disparaît.
- **Pourquoi deux limites ?** La porte est jugée fermée au-dessus de 700 microteslas de changement, et ouverte en dessous de 350. Entre les deux, l'état ne change pas. Avec une seule limite, l'alarme hésiterait quand la mesure tremble autour.
- **Pourquoi mesurer sur trois axes ?** Selon sa place, un aimant peut augmenter ou diminuer la force totale du champ. Comparer chaque direction montre le changement dans tous les cas.
- **Pourquoi l'état « Muet » ?** Le capteur répète sans arrêt `1` (ouverte) ou `0` (fermée). S'il se tait, l'alarme le dit : une panne ne doit pas passer pour une porte fermée.
- **Un autre groupe fait le même projet à côté ?** Changer `NOM` sur ses deux cartes, avec le même nouveau nom.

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
