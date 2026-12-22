---
title: Utiliser ses propres drivers
sidebar_position: 4
description: "Créer soi-même le driver d'un composant, sur le bus de la carte."
---

<!-- cspell:ignore activites projets -->

# Utiliser ses propres drivers

Les classes de `steami` créent elles-mêmes les drivers dont elles ont besoin. Un programme peut aussi créer lui-même le driver d'un composant, sur le bus interne de la carte, que `Steami.i2c()` fournit (c'est `I2C("I2CINT")`, créé à son premier appel). Ce programme crée ainsi les drivers du fichier du disque USB, que `UsbFile` et `Steami.daplink_flash()` partagent d'ordinaire, et affiche chaque seconde le nom du fichier, sans le modifier :

```python file=.external/micropython-steami-sample/examples/carte/mes-drivers/main.py

```

**Dossier** : <LienSample id="carte/mes-drivers" />.

Si le pont ne répond pas au démarrage, le programme écrit une fois « DAPLink non détecté » et s'arrête ; une lecture qui échoue ensuite n'écrit rien. Tous les drivers I²C de la bibliothèque se créent de la même façon (voir [Conventions de l'API](/docs/software/micropython/reference/conventions)). Le bus interne est unique : un programme ne crée pas un second `I2C` sur les mêmes broches, il passe par `Steami.i2c()`.
