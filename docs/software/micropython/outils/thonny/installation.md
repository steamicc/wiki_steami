---
title: Installer Thonny
sidebar_label: Installation
sidebar_position: 1
description: Installer Thonny sous Windows, macOS et Linux pour programmer la carte STeaMi en MicroPython, et régler sa langue au premier lancement.
---

<!-- cspell:ignore pipx uucp -->

# Installer Thonny

Le site [thonny.org](https://thonny.org/) propose un installateur pour **Windows** et pour **macOS**. Il installe Thonny avec son propre Python : rien d'autre à installer.

Sous **Linux**, deux possibilités :

- le paquet de la distribution (`sudo apt install thonny` sous Debian et Ubuntu), simple mais parfois ancien ;
- la dernière version, avec [pipx](https://pipx.pypa.io/), qui demande Python 3 et Tk (paquet `python3-tk` sous Debian et Ubuntu) :

```bash
pipx install thonny
```

Le port série de la carte appartient au groupe `dialout` (Debian, Ubuntu, Fedora) ou `uucp` (Arch Linux). Ajouter l'utilisateur à ce groupe, une seule fois, puis rouvrir la session (voir [Linux : accès à la carte](../../../preparer/linux-udev.md#le-port-série)) :

```bash
sudo usermod -aG dialout $USER
```

Sans cela, Thonny ne peut pas ouvrir le port (voir [Dépannage](./depannage.md#permission-denied)).

Thonny ne demande rien d'autre : le firmware MicroPython de la carte contient déjà les pilotes des composants et le paquet `steami`. Si la carte n'a pas encore MicroPython, l'installer d'abord (voir [Installer MicroPython](../../demarrer/installation.md)).

## Premier lancement

Au premier lancement, Thonny demande la langue et le réglage de départ. Choisir **Français** et le réglage **Standard**, puis cliquer sur **Let's go!**.

![La fenêtre du premier lancement de Thonny : une liste Language réglée sur Français, une liste Initial settings réglée sur Standard et un bouton Let's go!](/img/software/thonny/premier-lancement.webp)

La langue se change ensuite dans **Outils › Options › Général** ; Thonny doit être redémarré pour l'appliquer.

## Voir aussi

- [Connecter la carte](./connecter.md) : l'étape suivante
- [Dépannage](./depannage.md) : quand Thonny ne s'ouvre pas ou ne voit pas la carte
