---
title: 'Quelle puissance une éolienne fournit-elle pour soulever 50 g ?'
sidebar_label: Puissance d'une éolienne
sidebar_position: 5
description: "Mesurer la puissance mécanique d'une éolienne qui enroule un fil et soulève une masse, avec le capteur de distance de la carte."
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore Jacdac jacdac KittenBot Dexter néodyme Betz releve -->

# Quelle puissance une éolienne fournit-elle pour soulever 50 g ?

Une petite éolienne enroule un fil et soulève une masse. La carte suit la hauteur de la masse, chronomètre la montée et calcule la puissance utile.

:::info En bref

- **Disciplines** : physique-chimie, technologie.
- **Niveau indicatif** : fin de collège et lycée.
- **Durée** : environ 1 h 30, avec une éolienne déjà construite.
- **Matériel** : une carte STeaMi, le module Magnet Sensor (capteur d'aimant) du kit Jacdac A de KittenBot et son câble, un petit aimant, une éolienne dont l'axe enroule un fil, une masse de 50 g avec son crochet, un carton clair et plat, un ventilateur, une balance, une règle, un tableur.

:::

<TOCInline toc={toc} maxHeadingLevel={2} />

La construction de l'éolienne et de son treuil (le tambour qui enroule le fil) est décrite dans la fiche [Construire une machine éolienne à 50 g](https://wiki.labaixbidouille.com/ressources/thedexterlab/machine-vent-poids) du Wiki@LAB.

## Le montage

:::danger Pales, ventilateur et masse suspendue

- Utiliser un ventilateur muni de sa grille.
- Garder les doigts loin des pales, du fil et du tambour. Attacher les cheveux longs, retirer écharpes et cordons.
- Se tenir sur le côté, jamais dans le plan où tournent les pales : une pièce mal fixée peut être projetée.
- Ne rien laisser de fragile sous la masse. Couper le ventilateur et attendre l'arrêt complet avant de toucher au montage.

:::

<!-- EN ATTENTE : photo du montage -->

<!-- EN ATTENTE : taille du carton qui suffit à 50 cm, à essayer -->

1. Fixer le carton clair sous la masse, bien à plat. Le capteur de distance envoie de la lumière infrarouge et mesure son retour : il voit mal une petite masse seule.
2. Poser la carte à plat sous la masse, écran vers le haut. Le [capteur de distance](../../../hardware/main-components/sensors/vl53l1x.md) est sur la face avant, du côté de l'écran. Il voit une zone qui s'élargit avec la distance, comme un cône d'environ 27° d'ouverture : à 50 cm, le calcul donne environ 24 cm de large. Garder le fil, le support et les mains hors de cette zone, sur toute la montée.
3. Protéger la carte d'une chute : deux cales plus hautes qu'elle, de chaque côté, peuvent arrêter le carton. Elles ne doivent pas passer devant le capteur.
4. Prévoir une **butée** en haut, qui arrête la masse au bout d'environ 50 cm de montée. Le programme attend cet arrêt pour finir l'essai.
5. Coller l'aimant sur l'axe qui enroule le fil, et fixer le Magnet Sensor à un support immobile, juste à côté : un passage de l'aimant compte pour un tour. Le brancher sur le connecteur Jacdac de la carte. [Jacdac](../../micropython/parcours/jacdac/index.md#brancher) est un système de modules qui se branchent par un simple câble, sans plaque d'essai.
6. **Peser ensemble** tout ce qui est soulevé : masse, crochet et carton. Le programme est réglé pour 50 g ; pour une autre valeur, voir [Changer la masse](#changer-la-masse).

La carte peut aussi se fixer au-dessus de la masse, capteur vers le bas. Le programme accepte les deux sens, mais l'écran est alors plus difficile à lire.

Un petit aimant puissant (néodyme) est dangereux s'il est avalé, et ne doit pas s'approcher d'un appareil médical implanté.

## Le programme

La carte mesure la hauteur de la masse et compte les tours de l'axe pendant la montée. Quand la masse s'arrête, elle calcule la puissance utile.

```python file=.external/micropython-steami-sample/examples/exao/eolienne-levage/main.py confirm="Nomme le fichier du disque USB LEVAGE.CSV et y ajoute les mesures à la fin de chaque essai ; avec le bouton B tenu au démarrage, efface d'abord son contenu"

```

**Dossier** : <LienSample id="exao/eolienne-levage" />.

Le bouton **Essayer sur la carte** installe aussi la bibliothèque `jacdac`, qui fait dialoguer la carte et le module. Avec un autre outil, l'[installer](../../micropython/parcours/jacdac/index.md#installer) d'abord.

### Changer la masse {#changer-la-masse}

Si l'ensemble pesé fait 50 g, il n'y a rien à changer. Sinon, la puissance affichée serait fausse : indiquer la vraie masse dans le programme.

1. Cliquer sur **Ouvrir dans STeaMi Python**, au-dessus du code. Cet [éditeur en ligne](../../micropython/outils/steami-python/index.md) montre un aperçu du programme.
2. Cliquer sur **Ouvrir dans un nouveau projet** : le programme devient modifiable.
3. Au début des réglages, après les lignes `import`, donner à `MASSE_KG` la masse pesée, **en kilogrammes** : `0.062` pour 62 g, avec un point.
4. Connecter la carte, puis lancer le programme avec **Essayer**, en choisissant **Carte** à côté de ce bouton, ou l'enregistrer sur la carte avec **Envoyer** (voir [Essayer ou envoyer](../../micropython/outils/steami-python/carte.md#essayer-ou-envoyer)). Le bouton de cette page lance toujours le programme réglé pour 50 g : après un changement, relancer depuis l'éditeur.

Deux autres réglages servent si le capteur donne une hauteur agitée : `TOLERANCE_MM` (10 mm), la variation en dessous de laquelle la masse est considérée comme immobile, et `SEUIL_DEPART_MM` (30 mm), la hauteur à partir de laquelle la montée a commencé. Le second doit rester plus de deux fois plus grand que le premier.

:::warning Un seul fichier de mesures sur la carte

Les mesures vont dans `LEVAGE.CSV`. Si l'écran affiche « Autre fichier », la carte contient encore les mesures d'une autre activité : **B** les efface pour de bon, **A** continue sans rien enregistrer. Les [récupérer](./index.md#recuperer-les-mesures) avant de les effacer.

:::

## Le protocole

1. Démarrer le programme en tenant **B** jusqu'au message « Effacement » (voir [Les gestes communs](./index.md#les-gestes-communs)), pour partir d'un fichier vide.
2. Vérifier d'abord à la main, ventilateur éteint : appuyer sur **A**, attendre « Lancer le vent », puis tourner l'axe pour soulever la masse. L'écran montre les tours une fois la masse montée de 3 cm : leur nombre doit ensuite augmenter de un à chaque tour. Appuyer sur **A** pour abandonner cet essai.
3. Laisser la masse en bas, immobile, le fil à peine tendu.
4. Appuyer sur **A**. Ne pas toucher la masse pendant « Ne pas bouger » : sa position devient la hauteur 0.
5. Quand l'écran affiche « Lancer le vent », allumer le ventilateur. L'écran suit la hauteur en millimètres, puis aussi le nombre de tours.
6. Laisser le ventilateur allumé quand la masse atteint la butée : si elle redescendait de plus de 3 cm, l'essai serait à refaire. L'essai s'arrête seul après 2 secondes d'immobilité.
7. Attendre la fin de l'enregistrement, qui prend plusieurs secondes : le bouton **A** ne répond pas pendant ce temps.
8. Noter la puissance en milliwatts, la hauteur, la durée et les tours. **La puissance n'est pas dans le fichier.**
9. Couper le ventilateur, attendre l'arrêt des pales, puis redescendre la masse. Faire au moins trois essais.

### Ce que dit l'écran

| Message                   | Signification                                                                                                                                                                                                     |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Magnet Sensor non branché | l'essai ne démarre pas : brancher le module, puis appuyer sur **A**                                                                                                                                               |
| Pas de cible              | le capteur ne voit pas le carton : le placer bien au-dessus de lui                                                                                                                                                |
| Pas de montée             | la masse n'a pas monté de 3 cm en 60 secondes ; rien n'est écrit                                                                                                                                                  |
| À recommencer             | la masse est redescendue avant de s'arrêter, ou le départ n'a pas été vu                                                                                                                                          |
| Durée max.                | l'essai n'était pas fini 60 secondes après « Lancer le vent » : allumer le ventilateur plus tôt, réduire la hauteur ou augmenter le vent ; si la masse était arrêtée, mieux fixer le carton, qui se balance       |
| tours : --                | le module a été débranché pendant l'essai ; les mesures faites sans lui ne sont pas dans le fichier                                                                                                               |
| sans fichier              | la puissance s'affiche, mais l'essai n'est pas enregistré, ou pas en entier                                                                                                                                       |
| fichier plein             | après une vingtaine d'essais d'une douzaine de secondes ; la fin du dernier essai manque dans le fichier et les suivants s'affichent sans être écrits : copier le fichier, puis l'effacer avec **B** au démarrage |

## Les résultats

<!-- EN ATTENTE : courbe et CSV relevés -->

Le fichier `LEVAGE.CSV` a trois colonnes :

| Colonne      | Contenu                                                                        |
| ------------ | ------------------------------------------------------------------------------ |
| `temps_ms`   | le temps en millisecondes ; il repart de 0 à chaque essai                      |
| `hauteur_mm` | la hauteur en millimètres ; une valeur négative est sous la position de départ |
| `tours`      | les tours de l'axe depuis le début de l'essai                                  |

Le fichier garde tout l'essai, y compris l'attente du vent et l'arrêt final. Les essais « À recommencer » et « Durée max. » y sont écrits aussi, sans marque particulière : noter l'ordre de tous les essais, même ratés, pour retrouver les bons. Un essai abandonné avec **A** et un essai « Pas de montée » n'y sont pas.

Pour ouvrir ce fichier sur l'ordinateur, voir [Récupérer les mesures](./index.md#recuperer-les-mesures).

## Exploiter les mesures

**La loi.** Soulever une masse m d'une hauteur h demande une énergie m × g × h. La puissance est cette énergie divisée par la durée :

```text
P = m × g × h / Δt
```

P est en watts, m en kilogrammes, h en mètres, Δt en secondes, et g = 9,81 N/kg est l'intensité de la pesanteur.

**Ordre de grandeur**, par le calcul : soulever 50 g de 50 cm demande 0,050 × 9,81 × 0,50 ≈ 0,25 J. En 10 secondes, la puissance est d'environ 0,025 W, soit 25 mW.

Dans le tableur, tracer `hauteur_mm` en fonction de `temps_ms` pour un seul essai. Sur la partie droite de la montée, ajouter une droite de tendance : sa pente, en millimètres par milliseconde, est la vitesse v en mètres par seconde. La puissance vaut alors P = m × g × v.

### Questions pour la classe

1. Quelles formes d'énergie se succèdent, du vent à la masse ?
2. Que devient la puissance si la même masse monte deux fois plus vite ?
3. La puissance trouvée avec la pente est-elle celle de l'écran ?
4. Comment retrouver le rayon du tambour avec les tours comptés ?
5. Toute l'énergie prise au vent sert-elle à soulever la masse ?

<details>
<summary>Réponses attendues</summary>

1. L'énergie cinétique de l'air devient l'énergie cinétique de rotation de l'éolienne, puis l'énergie potentielle de pesanteur de la masse qui monte. Les frottements en changent une partie en chaleur.
2. Elle double : la même énergie est fournie en deux fois moins de temps.
3. Elle en est proche. L'écran donne une moyenne sur toute la montée, démarrage compris ; la pente ne garde que la partie régulière, et peut donner une valeur un peu plus grande.
4. À chaque tour, le fil s'enroule de 2πr. Pour N tours, r = h / (2πN). Par exemple, 16 tours pour 50 cm donnent un rayon d'environ 5 mm. Le rayon grandit un peu quand le fil se superpose.
5. Non. La puissance mesurée est la puissance **utile**. Les frottements de l'axe et du fil en prennent une part, qui n'est pas mesurée.

</details>

## Limites et incertitudes

- **La hauteur affichée** est un peu plus petite que la montée totale : le programme laisse de côté les premiers et les derniers millimètres (`TOLERANCE_MM`, 10 mm au plus de chaque côté), en hauteur comme en durée, car le bruit du capteur y cache le mouvement. La comparer à la règle.
- **La durée** : avec environ 5 mesures par seconde, une montée rapide est mal chronométrée. Viser une montée de plusieurs secondes, mais de plus de 1 cm par seconde : plus lente, elle peut passer pour un arrêt.
- **La masse qui se balance** brouille la mesure. Si l'essai ne s'arrête pas seul, ou si la durée affichée dépasse celle observée, la puissance est trop faible : mieux fixer le carton, ou augmenter `TOLERANCE_MM`.
- **La masse** : une erreur de 5 g sur 50 g fausse la puissance de 10 %. Bien peser l'ensemble.
- **Les tours** peuvent être manqués si l'axe tourne vite. La puissance n'en dépend pas.
- **Le Magnet Sensor débranché pendant un essai** : le compte reprend au rebranchement, mais les tours manqués ne sont pas rattrapés. Une coupure de moins de 2 secondes environ n'est pas vue et fausse le compte sans message : refaire l'essai si les tours servent. La puissance reste valable.
- **Répéter** : donner la moyenne d'au moins trois essais et l'écart entre le plus petit et le plus grand.

<!-- EN ATTENTE : bruit du capteur de distance sur une masse qui se balance, exactitude à la règle, tours par seconde suivis par le Magnet Sensor -->

## Pour aller plus loin

- **La meilleure charge** : refaire l'essai avec d'autres masses, par exemple 20 g, 50 g et 100 g, en changeant [`MASSE_KG`](#changer-la-masse) à chaque fois. Tracer la puissance en fonction de la masse. Elle est nulle sans masse, et nulle aussi quand la masse est trop lourde pour monter : elle passe donc par un maximum entre les deux.
- **Le rendement** : la puissance du vent qui traverse le disque balayé par les pales est ½ × ρ × S × v³, avec ρ ≈ 1,2 kg/m³ pour l'air, S la surface du disque en m² et v la vitesse du vent en m/s, lue sur un anémomètre. Diviser la puissance utile par cette valeur, dans la même unité. Aucune éolienne ne peut dépasser environ 59 % (limite de Betz).
- **La vitesse de rotation** : l'activité [Vitesse d'une éolienne](./eolienne-tours.md) compare plusieurs vents.

_Adapté de la fiche [Construire une machine éolienne à 50 g](https://wiki.labaixbidouille.com/ressources/thedexterlab/machine-vent-poids) du projet The Dexter Lab (Erasmus+), licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._
