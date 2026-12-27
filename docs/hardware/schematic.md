---
sidebar_position: 5
title: 'Schémas'
---

# Schémas et reference design

## Schéma complet

Le schéma électronique complet de la carte V1c (indice C) est disponible au format PDF :

- [STE01-Carte_Education-IndC-Schématique.PDF](https://github.com/steamicc/steami-reference-design/blob/main/V1c-IndC/Schematic/STE01-Carte_Education-IndC-Sch%C3%A9matique.PDF)

Les schémas des autres releases sont dans le [reference design](https://github.com/steamicc/steami-reference-design) : [V1a](https://github.com/steamicc/steami-reference-design/tree/main/V1a-IndA/Schematic) (indices A et A1) et [V1b](https://github.com/steamicc/steami-reference-design/blob/main/V1b-IndB1/Schematic/STeaMi-Schematic.PDF) (indice B1).

## Schémas par bloc fonctionnel

Le schéma est organisé en feuilles, une par bloc fonctionnel. Dans le PDF de l'indice C, la page 1 est le synoptique et la feuille FPn est à la page n + 1. Les sources Altium publiées (`.SchDoc`) ne concernent que l'indice B1 (V1b).

[![Face arrière d'une V1c, avec la feuille du schéma où se trouve chaque composant. FP1 : connecteur de batterie J1. FP2 : chargeur U1. FP3 : jauge U2. FP6 : STM32WB55, U6. FP7 : MCP23009E, U8. FP10 : buzzer LS1. FP12 : capteurs U9 et U10. FP13 : connecteurs J3 et J4. FP14 : STM32F103, U17. FP15 : mémoire flash U20.](/img/hardware/reperes/feuilles.webp)](pathname:///img/hardware/reperes/feuilles.webp)

| Bloc                           | Schéma V1c (PDF)                                                                                                                               | Source Altium B1 (V1b)                                                                                                                                                      |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| FP1 Batterie                   | [Page 2/16](https://github.com/steamicc/steami-reference-design/blob/main/V1c-IndC/Schematic/STE01-Carte_Education-IndC-Sch%C3%A9matique.PDF)  | [STeaMi-FP1-Batterie.SchDoc](https://github.com/steamicc/steami-reference-design/blob/main/V1b-IndB1/Altium/STeaMi-FP1-Batterie.SchDoc)                                     |
| FP2 Chargeur de batterie       | [Page 3/16](https://github.com/steamicc/steami-reference-design/blob/main/V1c-IndC/Schematic/STE01-Carte_Education-IndC-Sch%C3%A9matique.PDF)  | [STeaMi-FP2-Chargeur_de_batterie.SchDoc](https://github.com/steamicc/steami-reference-design/blob/main/V1b-IndB1/Altium/STeaMi-FP2-Chargeur_de_batterie.SchDoc)             |
| FP3 Jauge batterie             | [Page 4/16](https://github.com/steamicc/steami-reference-design/blob/main/V1c-IndC/Schematic/STE01-Carte_Education-IndC-Sch%C3%A9matique.PDF)  | [STeaMi-FP3-Jauge_Batterie.SchDoc](https://github.com/steamicc/steami-reference-design/blob/main/V1b-IndB1/Altium/STeaMi-FP3-Jauge_Batterie.SchDoc)                         |
| FP4 Alimentation               | [Page 5/16](https://github.com/steamicc/steami-reference-design/blob/main/V1c-IndC/Schematic/STE01-Carte_Education-IndC-Sch%C3%A9matique.PDF)  | [STeaMi-FP4-Alimentation.SchDoc](https://github.com/steamicc/steami-reference-design/blob/main/V1b-IndB1/Altium/STeaMi-FP4-Alimentation.SchDoc)                             |
| FP5 Microphone                 | [Page 6/16](https://github.com/steamicc/steami-reference-design/blob/main/V1c-IndC/Schematic/STE01-Carte_Education-IndC-Sch%C3%A9matique.PDF)  | [STeaMi-FP5-Microphone.SchDoc](https://github.com/steamicc/steami-reference-design/blob/main/V1b-IndB1/Altium/STeaMi-FP5-Microphone.SchDoc)                                 |
| FP6 Microcontrôleur applicatif | [Page 7/16](https://github.com/steamicc/steami-reference-design/blob/main/V1c-IndC/Schematic/STE01-Carte_Education-IndC-Sch%C3%A9matique.PDF)  | [STeaMi-FP6-Microcontroleur.SchDoc](https://github.com/steamicc/steami-reference-design/blob/main/V1b-IndB1/Altium/STeaMi-FP6-Microcontroleur.SchDoc)                       |
| FP7 Extension GPIO             | [Page 8/16](https://github.com/steamicc/steami-reference-design/blob/main/V1c-IndC/Schematic/STE01-Carte_Education-IndC-Sch%C3%A9matique.PDF)  | [STeaMi-FP7-Port_extention.SchDoc](https://github.com/steamicc/steami-reference-design/blob/main/V1b-IndB1/Altium/STeaMi-FP7-Port_extention.SchDoc)                         |
| FP8 Display et LEDs            | [Page 9/16](https://github.com/steamicc/steami-reference-design/blob/main/V1c-IndC/Schematic/STE01-Carte_Education-IndC-Sch%C3%A9matique.PDF)  | [STeaMi-FP8-Display_et_LED_statuts.SchDoc](https://github.com/steamicc/steami-reference-design/blob/main/V1b-IndB1/Altium/STeaMi-FP8-Display_et_LED_statuts.SchDoc)         |
| FP9 Boutons de contrôle        | [Page 10/16](https://github.com/steamicc/steami-reference-design/blob/main/V1c-IndC/Schematic/STE01-Carte_Education-IndC-Sch%C3%A9matique.PDF) | [STeaMi-FP9-Bouton_de_controle.SchDoc](https://github.com/steamicc/steami-reference-design/blob/main/V1b-IndB1/Altium/STeaMi-FP9-Bouton_de_controle.SchDoc)                 |
| FP10 Sortie audio              | [Page 11/16](https://github.com/steamicc/steami-reference-design/blob/main/V1c-IndC/Schematic/STE01-Carte_Education-IndC-Sch%C3%A9matique.PDF) | [STeaMi-FP10-Sortie_Audio.SchDoc](https://github.com/steamicc/steami-reference-design/blob/main/V1b-IndB1/Altium/STeaMi-FP10-Sortie_Audio.SchDoc)                           |
| FP11 Port JTAG/SWD             | [Page 12/16](https://github.com/steamicc/steami-reference-design/blob/main/V1c-IndC/Schematic/STE01-Carte_Education-IndC-Sch%C3%A9matique.PDF) | [STeaMi-FP11-Port_JTAG.SchDoc](https://github.com/steamicc/steami-reference-design/blob/main/V1b-IndB1/Altium/STeaMi-FP11-Port_JTAG.SchDoc)                                 |
| FP12 Capteurs internes         | [Page 13/16](https://github.com/steamicc/steami-reference-design/blob/main/V1c-IndC/Schematic/STE01-Carte_Education-IndC-Sch%C3%A9matique.PDF) | [STeaMi-FP12-Capteur_interne.SchDoc](https://github.com/steamicc/steami-reference-design/blob/main/V1b-IndB1/Altium/STeaMi-FP12-Capteur_interne.SchDoc)                     |
| FP13 Ports spécifiques         | [Page 14/16](https://github.com/steamicc/steami-reference-design/blob/main/V1c-IndC/Schematic/STE01-Carte_Education-IndC-Sch%C3%A9matique.PDF) | [STeaMi-FP13-Port_Specifique.SchDoc](https://github.com/steamicc/steami-reference-design/blob/main/V1b-IndB1/Altium/STeaMi-FP13-Port_Specifique.SchDoc)                     |
| FP14 Microcontrôleur interface | [Page 15/16](https://github.com/steamicc/steami-reference-design/blob/main/V1c-IndC/Schematic/STE01-Carte_Education-IndC-Sch%C3%A9matique.PDF) | [STeaMi-FP14-Microcontroleur_interface.SchDoc](https://github.com/steamicc/steami-reference-design/blob/main/V1b-IndB1/Altium/STeaMi-FP14-Microcontroleur_interface.SchDoc) |
| FP15 Mémoire flash             | [Page 16/16](https://github.com/steamicc/steami-reference-design/blob/main/V1c-IndC/Schematic/STE01-Carte_Education-IndC-Sch%C3%A9matique.PDF) | [STeaMi-FP15-Memoire_flash.SchDoc](https://github.com/steamicc/steami-reference-design/blob/main/V1b-IndB1/Altium/STeaMi-FP15-Memoire_flash.SchDoc)                         |

## Reference design

Les fichiers de conception de la carte sont publiés sur GitHub :

- [steamicc/steami-reference-design](https://github.com/steamicc/steami-reference-design)

Les [choix de conception et leurs exigences](../design/index.md) sont documentés par bloc fonctionnel. Le dépôt contient un dossier par révision :

- [`V1c-IndC/`](https://github.com/steamicc/steami-reference-design/tree/main/V1c-IndC) : schéma PDF, nomenclature, placement des composants, plan d'assemblage ([STE01-CarteEducation-Assemblage-VerC.PDF](https://github.com/steamicc/steami-reference-design/blob/main/V1c-IndC/Assembly/STE01-CarteEducation-Assemblage-VerC.PDF)), vue 3D ([STE01-Carte-Education-indC.pdf](https://github.com/steamicc/steami-reference-design/blob/main/V1c-IndC/3D/STE01-Carte-Education-indC.pdf)) et modèle STEP ;
- [`V1b-IndB1/`](https://github.com/steamicc/steami-reference-design/tree/main/V1b-IndB1) : sources Altium (`.SchDoc`, `.PcbDoc`), fichiers de fabrication (Gerber, perçage, placement), schéma PDF, nomenclature, plan d'assemblage, vue 3D et modèle STEP ;
- [`V1a-IndA/`](https://github.com/steamicc/steami-reference-design/tree/main/V1a-IndA) : fichiers de fabrication, schémas des indices A et A1, nomenclature, plan d'assemblage et vue 3D.
