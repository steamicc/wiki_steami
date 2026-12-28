---
title: Fichiers et bibliothèques avec mpremote
sidebar_label: Fichiers et bibliothèques
sidebar_position: 5
description: Avec mpremote, installer un programme qui démarre seul sur la carte STeaMi, mettre au point un projet en plusieurs fichiers sans rien copier, installer une bibliothèque, essayer une version modifiée d'un pilote, sauvegarder les fichiers de la carte.
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

export const cartes = [
{
titre: 'Un projet en plusieurs fichiers',
texte: "Ranger son programme en modules, sur l'ordinateur puis sur la carte.",
image: '/img/software/mpremote/mount.webp',
alt: 'mpremote dans un terminal',
lien: '/docs/software/micropython/outils/mpremote/fichiers/projet',
ancres: ['un-projet-en-plusieurs-fichiers'],
},
{
titre: 'Lancer un exemple du wiki',
texte: "Un exemple et ses modules d'aide, sans rien oublier.",
image: '/img/software/mpremote/mount.webp',
alt: 'mpremote dans un terminal',
lien: '/docs/software/micropython/outils/mpremote/fichiers/exemple',
ancres: ['lancer-un-exemple-du-wiki'],
},
{
titre: 'Installer une bibliothèque',
texte: "Ajouter à la carte un module que le firmware n'a pas.",
image: '/img/software/mpremote/mount.webp',
alt: 'mpremote dans un terminal',
lien: '/docs/software/micropython/outils/mpremote/fichiers/bibliotheque',
ancres: ['installer-une-bibliothèque'],
},
{
titre: "Essayer une version modifiée d'un pilote",
texte: "Remplacer un pilote du firmware le temps d'un essai.",
image: '/img/diagrams/mpremote-recherche-modules.svg',
alt: "import ism330dl cherche le module dans quatre endroits, dans l'ordre, et s'arrête au premier trouvé : 1, le dossier courant, /flash au démarrage ou /remote avec mount ; 2, les modules du firmware ; 3, /flash ; 4, /flash/lib. Une copie modifiée posée dans le dossier courant passe donc avant le pilote du firmware ; posée dans /flash/lib, elle est ignorée.",
lien: '/docs/software/micropython/outils/mpremote/fichiers/pilote',
ancres: ['essayer-une-version-modifiée-dun-pilote'],
},
{
titre: 'Sauvegarder les fichiers de la carte',
texte: 'Tout recopier avant une mise à jour.',
image: '/img/software/mpremote/mount.webp',
alt: 'mpremote dans un terminal',
lien: '/docs/software/micropython/outils/mpremote/fichiers/sauvegarder',
ancres: ['sauvegarder-les-fichiers-de-la-carte'],
},
];

<!-- cspell:ignore mesures moyenne xiaomi jacdac -->

# Fichiers et bibliothèques avec mpremote

Ces pages suivent la vie d'un projet : on le met au point depuis l'ordinateur, puis on l'installe sur la carte. Elles supposent connues les commandes de [Premiers pas](../premiers-pas.md).

<AccueilCartes cartes={cartes} />

## Ce que contient la carte

```bash
mpremote tree
```

```text
tree :
:/flash
├── boot.py
└── lib
    ├── jacdac_accelerometer.mpy
    ├── jacdac_envsensor.mpy
    …
    └── jacdac_ultrasonicsensor.mpy
```

Cette carte a reçu les pilotes des modules Jacdac, dans `lib/` (la liste, un fichier par module, est abrégée ici). Une carte qui sort de l'installation de MicroPython contient `boot.py` et un `main.py` vide, à un commentaire près.

La carte range ses fichiers dans `/flash`, environ 240 Ko de sa mémoire flash (voir [Fichiers de la carte](/docs/software/micropython/explorer/fichiers/flash)). Deux noms y ont un rôle particulier :

| Fichier   | Rôle                                                                                             |
| --------- | ------------------------------------------------------------------------------------------------ |
| `boot.py` | exécuté au démarrage, avant tout ; créé par MicroPython, il prépare la carte. Ne pas le modifier |
| `main.py` | exécuté ensuite, à chaque démarrage : c'est le programme de la carte                             |

Les modules de la carte, `steami`, `steami_screen` et les pilotes des capteurs, n'occupent pas de place dans `/flash` : ils sont **intégrés au firmware** MicroPython (voir [Pilotes bas niveau](/docs/software/micropython/reference/pilotes)). Un programme les importe sans rien installer.

## Place et mémoire

```bash
mpremote df
```

```text
filesystem     size     used    avail use% mounted on
<VfsFat>     227840    16896   210944    7 /flash
```

`df` donne la place totale, occupée et libre de `/flash`, en octets. Pour la mémoire vive libre pendant un programme, voir [Mémoire](/docs/software/micropython/explorer/avance/memoire) : `gc.mem_free()`.

## Voir aussi

- [Les commandes](/docs/software/micropython/outils/mpremote/commandes) : toutes les commandes de fichiers
- [Fichiers de la carte](/docs/software/micropython/explorer/fichiers/flash) : lire et écrire des fichiers depuis un programme
- [Pilotes bas niveau](/docs/software/micropython/reference/pilotes) : les pilotes intégrés au firmware
