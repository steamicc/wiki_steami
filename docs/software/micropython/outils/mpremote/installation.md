---
title: Installer mpremote
sidebar_label: Installation
sidebar_position: 1
description: Installer mpremote avec pip, pipx ou uv pour piloter la carte STeaMi depuis un terminal, le mettre à jour et ouvrir l'accès au port série sous Linux.
---

<!-- cspell:ignore pipx uucp -->

# Installer mpremote

mpremote est un programme Python : il faut [Python 3](https://www.python.org/downloads/) sur l'ordinateur. Dans un terminal :

```bash
pip install mpremote
```

Sur un système qui refuse `pip install` hors d'un environnement virtuel (Debian, Ubuntu récents), installer plutôt avec [pipx](https://pipx.pypa.io/) ou [uv](https://docs.astral.sh/uv/), qui mettent la commande `mpremote` à disposition sans toucher au Python du système :

```bash
pipx install mpremote
```

Vérifier l'installation :

```bash
mpremote version
```

```text
mpremote 1.29.0
```

Le numéro dépend de la version installée. Pour mettre à jour : `pip install --upgrade mpremote`, ou `pipx upgrade mpremote`.

Sous **Linux**, le port série appartient au groupe `dialout` (Debian, Ubuntu, Fedora) ou `uucp` (Arch Linux). Ajouter l'utilisateur à ce groupe, une seule fois, puis rouvrir la session (voir [Linux : accès à la carte](../../../preparer/linux-udev.md#le-port-série)) :

```bash
sudo usermod -aG dialout $USER
```

## Voir aussi

- [Connecter la carte](./connecter.md) : l'étape suivante
- [Premiers pas](./premiers-pas.md) : un premier programme
