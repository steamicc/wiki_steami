---
title: Programmation
sidebar_position: 1
---

# Programmation

La carte STeaMi se programme en MicroPython, en Arduino (C++) ou en blocs, avec Vittascience. Cette section documente les environnements de développement, les drivers et les exemples d'utilisation pour chaque composant.

## Premiers pas

Nouveau sur la carte STeaMi ? Commencez ici :

- [**Premiers pas avec mpremote**](./getting-started) : connecter la carte, installer mpremote, lancer un premier programme, lire un capteur

## Langages

| Langage                           | Maturité  | Description                                             |
| --------------------------------- | --------- | ------------------------------------------------------- |
| [**MicroPython**](./micropython/) | Complète  | 18 drivers, 111 exemples, framework de test             |
| [**Arduino**](./arduino/)         | Partielle | Arduino IDE (STM32duino), 15 drivers STeaMi             |
| [**Blocs**](./blocs/)             | Partielle | Vittascience dans le navigateur, produit du MicroPython |

MicroPython, Arduino et les blocs sont les environnements maintenus. CODAL et MakeCode ne sont plus suivis pour la STeaMi : leur page [CODAL et MakeCode](./codal/) est conservée à titre historique.

## Outils et éditeurs

- [**mpremote**](./micropython/outils/mpremote) : outil en ligne de commande officiel MicroPython
- [**Thonny**](./micropython/outils/thonny) : éditeur graphique avec REPL intégré
- [**Vittascience**](./blocs/) : éditeur en ligne, en blocs ou en MicroPython
- [**Arduino IDE**](./arduino/outils/arduino-ide) : programmation en C++ avec l'environnement Arduino

## Firmware et infrastructure

- [**DAPLink**](./daplink) : firmware du STM32F103 (protocole I2C, flash externe, config persistante, installation)
- [**Compatibilité par composant**](./compatibility) : matrice détaillée du support par langage

## Ressources

- [micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib) : drivers MicroPython (18 drivers, 111 exemples)
- [arduino-steami-lib](https://github.com/steamicc/arduino-steami-lib) : drivers Arduino
- [DAPLink](https://github.com/steamicc/DAPLink) : firmware du STM32F103 (branche `release_letssteam`)
- [MicroPython](https://docs.micropython.org/en/latest/) : documentation officielle MicroPython
- [stm32python.gitlab.io](https://stm32python.gitlab.io/fr/) : tutoriels STM32 + MicroPython
- [Activités STeaMi du Wiki@LAB](https://wiki.labaixbidouille.com/projets/inovmicro-exao) : fiches pédagogiques MicroPython et ExAO du LAB (projet I-NOVMICRO #2)
