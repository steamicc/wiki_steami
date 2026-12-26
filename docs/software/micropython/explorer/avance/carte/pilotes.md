---
title: Utiliser ses propres pilotes
sidebar_position: 4
description: "Créer soi-même le pilote d'un composant, sur le bus de la carte."
---

<!-- cspell:ignore activites projets -->

# Utiliser ses propres pilotes

![Un personnage assemble une télécommande sur un établi ; un autre s'en sert pour commander un robot](/img/software/explorer/carte-pilotes-banniere.webp)

Les classes de `steami` créent elles-mêmes les pilotes dont elles ont besoin. Un programme peut aussi créer lui-même le pilote d'un composant, sur le bus interne de la carte, que `Steami.i2c()` fournit (c'est `I2C("I2CINT")`, créé à son premier appel). Ce programme crée ainsi les pilotes du fichier du disque USB, que `UsbFile` et `Steami.daplink_flash()` partagent d'ordinaire, et affiche chaque seconde le nom du fichier, sans le modifier :

```python file=.external/micropython-steami-sample/examples/carte/mes-drivers/main.py

```

**Dossier** : <LienSample id="carte/mes-drivers" />.

## Essayer

[![Le pilote du fichier passe par le pilote du pont, qui parle au DAPLink, adresse 0x3B, sur le bus I²C interne ; le nom du fichier est lu chaque seconde](/img/diagrams/avance-carte-pilotes.svg)](pathname:///img/diagrams/avance-carte-pilotes.svg)

1. Lancer le programme : chaque seconde, la console écrit `Fichier du disque USB :` suivi du nom du fichier, `TEMP.CSV` par exemple, ou `pas encore nommé` si aucun programme ne l'a nommé.
2. Si la console écrit `DAPLink non détecté`, le pont n'a pas répondu et le programme s'arrête. Une lecture qui échoue ensuite n'écrit rien.
3. L'arrêter avec Ctrl-C, ou **Arrêter** sur le wiki. Le fichier n'a pas changé. Pour le nommer et y écrire, voir [Fichier du disque USB](/docs/software/micropython/explorer/fichiers/disque-usb).

## Comment ça marche

Tous les pilotes I²C de la bibliothèque se créent de la même façon (voir [Conventions de l'API](/docs/software/micropython/reference/conventions)). Le bus interne est unique : un programme ne crée pas un second `I2C` sur les mêmes broches, il passe par `Steami.i2c()`.
