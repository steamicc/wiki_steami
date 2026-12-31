---
title: Pour la classe
sidebar_position: 1.7
description: 'Préparer une séance avec la carte STeaMi : choisir une activité selon sa durée et son matériel, faire travailler plusieurs cartes ensemble, préparer les cartes.'
---

<!-- cspell:ignore Novmicro périmentation Tetris -->

# Pour la classe

Cette page aide à préparer une séance : choisir une activité, prévoir le matériel et préparer les cartes. Les activités des tableaux existent en blocs, en MicroPython et en Arduino, avec le même programme.

## Avant la séance

![Quatre étapes avant une séance : mettre les cartes à niveau depuis le navigateur ; calibrer les capteurs si la classe compare ses mesures ; vérifier les ordinateurs, Chrome ou Edge et des câbles de données ; choisir l'activité selon sa durée et son matériel.](/img/diagrams/accueil-classe.svg)

- **Mettre les cartes à niveau** : [Préparer une série de cartes](../preparer/preparer-cartes/index.md) les vérifie l'une après l'autre, depuis le navigateur.
- **Calibrer les capteurs**, si la classe compare ses mesures : [Calibrer une série de cartes](../preparer/calibrer-cartes.md).
- **Vérifier les ordinateurs** : Chrome ou Edge, et des câbles USB qui transportent les données. Sous Linux, une [règle udev](../preparer/linux-udev.md) est à installer une fois.
- **Prévoir les pannes** : [Dépannage](../preparer/depannage.md) part du symptôme.
- **Sans carte pour chacun** : les simulateurs de [MakeCode](../blocs/outils/makecode/simulateur.md), de [Vittascience](../blocs/outils/vittascience/simulateur.md) et de [STeaMi Python](../micropython/outils/steami-python/simulateur/index.md) font tourner les mêmes programmes.

## Choisir une activité

La page du wiki donne le programme, son explication et un défi. La **fiche de classe**, sur le Wiki@LAB, ajoute les objectifs et un déroulé en trois étapes : construire, programmer, améliorer.

### Premiers programmes

| Activité               | Durée  | En plus de la carte | Page du wiki                                                                                                                                                                                                                  | Fiche de classe                                                                  |
| ---------------------- | ------ | ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| Faire clignoter la LED | 15 min | rien                | [blocs](/docs/software/blocs/apprendre/premiers-programmes/led), [MicroPython](/docs/software/micropython/apprendre/premiers-programmes/led), [Arduino](/docs/software/arduino/apprendre/premiers-programmes/led)             | [LAB](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/i01-led)        |
| Lire les boutons       | 25 min | rien                | [blocs](/docs/software/blocs/apprendre/premiers-programmes/boutons), [MicroPython](/docs/software/micropython/apprendre/premiers-programmes/boutons), [Arduino](/docs/software/arduino/apprendre/premiers-programmes/boutons) | [LAB](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/i03-boutons)    |
| Écrire à l'écran       | 30 min | rien                | [blocs](/docs/software/blocs/apprendre/premiers-programmes/texte), [MicroPython](/docs/software/micropython/apprendre/premiers-programmes/texte), [Arduino](/docs/software/arduino/apprendre/premiers-programmes/texte)       | [LAB](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/i10-texte-oled) |

### Mesurer

| Activité                    | Durée  | En plus de la carte | Page du wiki                                                                                                                                                                                                            | Fiche de classe                                                                                 |
| --------------------------- | ------ | ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| Un thermomètre très lisible | 20 min | rien                | [blocs](/docs/software/blocs/apprendre/mesurer/thermometre), [MicroPython](/docs/software/micropython/apprendre/mesurer/thermometre), [Arduino](/docs/software/arduino/apprendre/mesurer/thermometre)                   | [LAB](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/i11-thermometre-lisible)       |
| Mesurer l'inclinaison       | 30 min | rien                | [blocs](/docs/software/blocs/apprendre/mesurer/inclinaison), [MicroPython](/docs/software/micropython/apprendre/mesurer/inclinaison), [Arduino](/docs/software/arduino/apprendre/mesurer/inclinaison)                   | [LAB](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/i09-inclinaison-accelerometre) |
| Collecter des données       | 50 min | rien                | [blocs](/docs/software/blocs/apprendre/mesurer/collecter-donnees), [MicroPython](/docs/software/micropython/apprendre/mesurer/collecter-donnees), [Arduino](/docs/software/arduino/apprendre/mesurer/collecter-donnees) | [LAB](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/i15-collecter-donnees)         |

**Pour les sciences** : les activités [ExAO](./exao/index.md) (expérimentation assistée par ordinateur) mesurent un temps de réaction, un saut, un mouvement, un pendule, un ressort, une éolienne, l'ensoleillement, l'isolation d'une maquette, la météo, l'humidité d'un sol ou la lumière d'une lampe, en MicroPython. Chaque page donne le protocole et l'exploitation des mesures, avec la carte seule ou des modules Jacdac.

### Montages

| Activité                     | Durée  | En plus de la carte                        | Page du wiki                                                                                                                                                                                                         | Fiche de classe                                                                                  |
| ---------------------------- | ------ | ------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| Un premier circuit           | 30 min | 3 LED, 3 résistances                       | [blocs](/docs/software/blocs/apprendre/montages/premier-circuit), [MicroPython](/docs/software/micropython/apprendre/montages/premier-circuit), [Arduino](/docs/software/arduino/apprendre/montages/premier-circuit) | [LAB](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/i02-premier-circuit-breadboard) |
| Régler avec un potentiomètre | 30 min | potentiomètre, LED, résistance             | [blocs](/docs/software/blocs/apprendre/montages/potentiometre), [MicroPython](/docs/software/micropython/apprendre/montages/potentiometre), [Arduino](/docs/software/arduino/apprendre/montages/potentiometre)       | [LAB](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/i05-potentiometre)              |
| Mesurer la lumière           | 35 min | photorésistance, résistance                | [blocs](/docs/software/blocs/apprendre/montages/capteur-lumiere), [MicroPython](/docs/software/micropython/apprendre/montages/capteur-lumiere), [Arduino](/docs/software/arduino/apprendre/montages/capteur-lumiere) | [LAB](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/i04-capteur-lumiere)            |
| Animer un servomoteur        | 30 min | servomoteur, modules Jacdac Servo et Power | [blocs](/docs/software/blocs/apprendre/montages/servomoteur), [MicroPython](/docs/software/micropython/apprendre/montages/servomoteur), [Arduino](/docs/software/arduino/apprendre/montages/servomoteur)             | [LAB](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/i13-servomoteur)                |

### Projets

| Activité                | Durée  | En plus de la carte | Page du wiki                                                                                                                                                                                                   | Fiche de classe                                                                             |
| ----------------------- | ------ | ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| La mélodie de Tetris    | 30 min | rien                | [blocs](/docs/software/blocs/projets/musique/melodie-tetris), [MicroPython](/docs/software/micropython/projets/musique/melodie-tetris), [Arduino](/docs/software/arduino/projets/musique/melodie-tetris)       | [LAB](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/i07-musique)               |
| Envoyer du Morse        | 30 min | rien                | [blocs](/docs/software/blocs/projets/musique/envoyer-du-morse), [MicroPython](/docs/software/micropython/projets/musique/envoyer-du-morse), [Arduino](/docs/software/arduino/projets/musique/envoyer-du-morse) | [LAB](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/i06-code-morse)            |
| Un thérémine            | 30 min | rien                | [blocs](/docs/software/blocs/projets/musique/theremine), [MicroPython](/docs/software/micropython/projets/musique/theremine), [Arduino](/docs/software/arduino/projets/musique/theremine)                      | [LAB](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/i08-theremine)             |
| Une alarme de mouvement | 10 min | rien                | [blocs](/docs/software/blocs/projets/objets/alarme-mouvement), [MicroPython](/docs/software/micropython/projets/objets/alarme-mouvement), [Arduino](/docs/software/arduino/projets/objets/alarme-mouvement)    | [LAB](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/i12-alarme-mouvement)      |
| Un minuteur             | 35 min | rien                | [blocs](/docs/software/blocs/projets/objets/minuteur), [MicroPython](/docs/software/micropython/projets/objets/minuteur), [Arduino](/docs/software/arduino/projets/objets/minuteur)                            | [LAB](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/i14-minuteur-electronique) |

Les durées sont indicatives, pour un élève qui a déjà lancé un premier programme. Les montages demandent aussi une plaque d'essai et un adaptateur pour le connecteur edge.

En MicroPython, les [Bases de Python](/docs/software/micropython/apprendre/bases) proposent dix-huit programmes très courts, un par notion, puis un [mini-projet](/docs/software/micropython/apprendre/bases/mini-projet).

## Faire travailler plusieurs cartes ensemble

Ces activités se font à partir de deux cartes. Chaque carte doit avoir sa [pile radio](../preparer/pile-radio/index.md).

- [À plusieurs cartes](/docs/software/micropython/projets/plusieurs) : patate chaude, lucioles, épidémie, chasse au trésor. Les plus nombreux sont en MicroPython ; d'autres existent [en Arduino](/docs/software/arduino/projets/plusieurs) et [en blocs](/docs/software/blocs/projets/plusieurs).
- [Réseaux de cartes](/docs/software/micropython/parcours/scenarios) : un capteur, des relais et un actionneur, un rôle par élève ou par groupe.
- [Kit cybersécurité](./cybersecurite.md) : écouter, chiffrer et protéger des messages, trois cartes par équipe.

## Mener un travail sur plusieurs séances

- [Calibrer les capteurs](/docs/software/micropython/parcours/calibrer) : comparer à une référence, corriger, vérifier.
- [Mesurer la consommation](/docs/software/micropython/parcours/consommation) : le courant tiré de la batterie par chaque composant.
- [Modules Jacdac](/docs/software/micropython/parcours/jacdac) et [Robot KS4034F](/docs/software/micropython/parcours/robot), avec le matériel correspondant.

## Les autres fiches du Wiki@LAB

Le Laboratoire d'Aix-périmentation et de Bidouille (LAB) publie ces fiches dans le cadre du projet [I-Novmicro #2](https://wiki.labaixbidouille.com/projets/inovmicro-exao), sous licence CC BY-SA 4.0. Certaines ne sont que là-bas :

- [Découvrir la carte STeaMi](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/decouverte-steami) : le matériel, les éditeurs et un premier programme ;
- une fiche par éditeur : [Vittascience](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/t05-vittascience), [STeaMi Python](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/t01-editeur-web-steami), [Thonny](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/t03-decouverte-thonny) et [VS Code](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/t04-vscode) ;
- [Dépanner la STeaMi](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/depannage) : les problèmes courants en classe.
