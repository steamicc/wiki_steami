---
title: Sauvegarder les fichiers de la carte
sidebar_position: 5
description: 'Tout recopier avant une mise à jour.'
---

<!-- cspell:ignore activites projets -->

# Sauvegarder les fichiers de la carte

[Installer MicroPython](/docs/software/micropython/demarrer/installation) efface tout `/flash`, `main.py` et fichiers de mesures compris. Avant, rapatrier ce qui compte dans le dossier courant de l'ordinateur :

```bash
mpremote cp :main.py :mesures.csv .
```

Plusieurs fichiers de la carte se copient d'un coup vers un même dossier de l'ordinateur, ici `.`. Les remettre ensuite avec `mpremote cp main.py :main.py`.
