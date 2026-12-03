---
title: Programmation
sidebar_position: 1
---

# Programmation

La carte STeaMi se programme en MicroPython ou en Arduino (C++). Cette section documente les environnements de développement, les drivers et les exemples d'utilisation pour chaque composant.

## Premiers pas

Nouveau sur la carte STeaMi ? Commencez ici :

- [**Premiers pas**](./getting-started) — Connecter la carte, installer mpremote, lancer un premier programme, lire un capteur

## Langages

| Langage                           | Maturité  | Description                                 |
| --------------------------------- | --------- | ------------------------------------------- |
| [**MicroPython**](./micropython/) | Complète  | 18 drivers, 111 exemples, framework de test |
| [**Arduino**](./arduino/)         | Partielle | Arduino IDE (STM32duino), 15 drivers STeaMi |

MicroPython et Arduino sont les deux environnements maintenus. CODAL et MakeCode ne sont plus suivis pour la STeaMi : leur page [CODAL et MakeCode](./codal/) est conservée à titre historique.

## Outils et éditeurs

- [**mpremote**](./micropython/outils/mpremote) — Outil en ligne de commande officiel MicroPython
- [**Thonny**](./micropython/outils/thonny) — Éditeur graphique avec REPL intégré
- [**Vittascience**](./micropython/outils/vittascience) — IDE en ligne avec programmation par blocs
- [**Arduino IDE**](./arduino/outils/arduino-ide) — Programmation en C++ avec l'environnement Arduino

## Firmware et infrastructure

- [**DAPLink**](./daplink) — Firmware du STM32F103 : protocole I2C, flash externe, config persistante, installation
- [**Compatibilité par composant**](./compatibility) — Matrice détaillée du support par langage

## Ressources

- [micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib) — Drivers MicroPython (18 drivers, 111 exemples)
- [arduino-steami-lib](https://github.com/steamicc/arduino-steami-lib) — Drivers Arduino
- [DAPLink](https://github.com/steamicc/DAPLink) — Firmware du STM32F103 (branche `release_letssteam`)
- [MicroPython](https://docs.micropython.org/en/latest/) — Documentation officielle MicroPython
- [stm32python.gitlab.io](https://stm32python.gitlab.io/fr/) — Tutoriels STM32 + MicroPython
- [Wiki@LAB — Activités STeaMi](https://wiki.labaixbidouille.com/projets/inovmicro-exao) — Fiches pédagogiques MicroPython et ExAO du LAB (projet I-NOVMICRO #2)
