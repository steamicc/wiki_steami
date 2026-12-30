---
sidebar_position: 8
title: 'Contraintes'
---

import { Release, ReleaseSelector, ReleaseValue } from '@site/src/components/ReleaseTabs';

# Contraintes environnementales et physiques

Les exigences sont communes aux trois releases de la carte. Quand l'implémentation diffère, la colonne « Implémentation » affiche la release choisie ci-dessous ; les écarts sont détaillés dans [Révisions](../hardware/revisions.md#écarts-aux-exigences).

<ReleaseSelector />

## Exigences environnementales

| ID     | Nom                        | Description                                                                               | Implémentation                                                                                                                                                                                                                     |
| ------ | -------------------------- | ----------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ENV-01 | Temperature                | Le système doit pouvoir fonctionner dans la plage de -20°C à 85°C.                        | <ReleaseValue><Release releases="v1a v1b">Composants grade industriel ; écran OLED limité à 80 °C (écart)</Release><Release releases="v1c">Composants grade industriel ; écran TFT limité à 70 °C (écart)</Release></ReleaseValue> |
| ENV-02 | Lifetime                   | Le système doit pouvoir fonctionner pendant 70 000 heures (environ 8 ans).                | Sélection composants haute fiabilité                                                                                                                                                                                               |
| ENV-03 | ESD Protection             | Les connecteurs d'entrée et de sortie doivent être équipés de protections ESD.            | Protections ESD sur connecteurs                                                                                                                                                                                                    |
| ENV-04 | User Interface Position    | Le système doit intégrer les éléments d'affichage sur la face avant de la carte.          | Écran et LEDs en face avant                                                                                                                                                                                                        |
| ENV-05 | Command Interface Position | Le système doit intégrer l'interface de contrôle (boutons) sur la face avant de la carte. | Boutons en face avant                                                                                                                                                                                                              |

## Exigences physiques

| ID     | Nom                 | Description                                                                                                       | Implémentation                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ------ | ------------------- | ----------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| PHY-01 | Size                | Le système doit être contenu dans un volume inférieur à 100 mm de longueur, 60 mm de largeur et 10 mm de hauteur. | <ReleaseValue><Release releases="v1a">**Écart** : PCB d'environ 61,3 x 91,9 mm à l'indice A (dessin d'assemblage A), soit plus de 60 mm de large ; aucun dessin pour l'indice A1 ; hauteur non mesurée</Release><Release releases="v1b">**Écart** : PCB d'environ 61,3 x 91,9 mm (plan d'assemblage B1), soit plus de 60 mm de large aux languettes Jacdac ; hauteur non mesurée</Release><Release releases="v1c">**Écart** : PCB d'environ 61,3 x 91,9 mm, même contour que la B1 (dessin d'assemblage C), soit plus de 60 mm de large ; 10,3 mm de haut dans le modèle 3D, sans l'écran ni la batterie</Release></ReleaseValue> |
| PHY-02 | Weight              | Le poids doit être inférieur ou égal à 100 g.                                                                     | ≤ 100 g                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| PHY-03 | Battery integration | Le système peut intégrer une batterie à l'arrière.                                                                | LiPo 3,7 V en face arrière, non fournie                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |

## Choix de conception

### Température de fonctionnement (ENV-01)

La plage -20°C à 85°C couvre les applications éducatives en intérieur et en extérieur. Les composants actifs sont sélectionnés en grade industriel. L'écran fait exception : d'après les fiches techniques de Winstar, l'OLED des V1a et V1b fonctionne de -40 °C à 80 °C, et le TFT de la V1c de -20 °C à 70 °C. C'est un écart documenté dans [Révisions](../hardware/revisions.md#écarts-aux-exigences). La tenue de la carte complète à 85 °C reste à établir.

### Durée de vie (ENV-02)

La cible de 70 000 heures (~8 ans) est assurée par la sélection de composants avec une durée de vie garantie supérieure et par l'absence de pièces mécaniques d'usure (hors boutons).

### Protection ESD (ENV-03)

Les connecteurs externes (USB, edge connector, STEMMA/Qwiic, Jacdac) sont équipés de diodes de protection ESD pour protéger les circuits internes contre les décharges électrostatiques.

### Ergonomie (ENV-04, ENV-05)

L'écran, les LEDs et les boutons sont tous placés en face avant pour une utilisation intuitive. La batterie est en face arrière (PHY-03) pour ne pas interférer avec l'interface utilisateur.

### Dimensions et poids (PHY-01, PHY-02)

Le format visé (< 100 x 60 mm, ≤ 100 g) est compatible avec le connecteur edge micro:bit et permet une prise en main facile dans un contexte éducatif.

<img src="/img/diagrams/dimensions-carte.svg" alt="Circuit imprimé vu de face, cotes en millimètres : 61,3 de large aux languettes Jacdac, 91,9 de long, 51,8 au bord du connecteur. Languettes Jacdac de 6,7. Cinq trous de 4 mm à 7 du bord, espacés de 10,2, 11,4, 11,4 et 10,2. Quatre trous de 3 mm : deux espacés de 28, deux espacés de 17,4 à 37,9 du bord, 32,75 entre les deux paires. Huit trous de 1,5 mm à 28 du centre. Vue de côté de la V1c : circuit de 1,6, pavé directionnel de 5 devant, prise batterie de 3,7 derrière." loading="lazy" width="600" height="1023" style={{width: '100%', maxWidth: '600px', height: 'auto'}} />

Les cotes du circuit viennent du [plan d'assemblage de la V1c](https://github.com/steamicc/steami-reference-design/blob/main/V1c-IndC/Assembly/STE01-CarteEducation-Assemblage-VerC.PDF) (pages 9 et 14) et de son [modèle 3D](https://github.com/steamicc/steami-reference-design/blob/main/V1c-IndC/STEP/STE01-Carte_Education-VerC.step). Le plan de la V1b donne les mêmes. Celui de la V1a (indice A) n'est pas coté, mais montre le même contour.

La longueur reste sous les 100 mm, mais la largeur, prise aux languettes Jacdac, dépasse les 60 mm d'environ 1,3 mm : c'est un écart à l'exigence PHY-01. Aucun dessin d'assemblage n'existe pour l'indice A1. Le tracé des Gerber, mesuré au milieu de son trait de 0,2 mm, donne 61,1 x 91,7 mm ; les cotes du plan sont prises au bord extérieur du trait.

L'exigence PHY-01 limite aussi la hauteur à 10 mm. Dans le modèle 3D de la V1c, le pavé directionnel, le circuit et la prise batterie font ensemble 10,3 mm. L'écran et la batterie ne sont pas dans ce modèle, et la hauteur de la carte équipée n'a pas été mesurée.

## Voir aussi

- [Architecture et caractéristiques](../hardware/index.md)
- [Conception : Interface utilisateur](./user-interface.md)
- [Conception : Alimentation](./power.md)
