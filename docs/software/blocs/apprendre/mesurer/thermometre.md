---
title: Un thermomètre très lisible
sidebar_position: 1
description: 'La température avec une jauge, un grand nombre et un message de confort.'
---

<!-- cspell:ignore thermometre Novmicro -->

# Un thermomètre très lisible

Un réfrigérateur arrête son moteur quand il fait assez froid, un four signale la fin du préchauffage, une station météo annonce 25 °C dans le jardin. Un **capteur de température** se cache dans chacun de ces objets.

La STeaMi en a un aussi. Il reste à rendre la mesure facile à lire : une jauge, un grand nombre et quelques mots.

**Matériel** : la carte seule, aucun montage. **Durée** : environ 20 minutes.

## Le programme

Deux fois par seconde environ, la carte mesure la température. Elle dessine une jauge de 0 à 50 °C, écrit la valeur au centre et un message de confort en bas.

<Blocs sample="inovmicro/i11-thermometre" alt="Programme en blocs qui définit une fonction confort selon la température, puis répète toutes les 500 ms la lecture du capteur et l'affichage de la jauge de 0 à 50 °C, de la valeur arrondie et du message de confort." />

<video src="/img/software/fiches/i11-thermometre.webm" autoPlay loop muted playsInline style={{maxWidth: '280px', width: '100%'}} aria-label="Écran de la STeaMi V1c : la jauge et la température passent de 14 à 28 degrés, et le message de Trop froid à Un peu chaud"></video>

Pour voir la valeur monter, souffler doucement sur la carte ou poser un doigt sur le capteur.

## Comment ça marche

- **La fonction `confort`** reçoit une température et renvoie un message. Elle compare la température à 16, 20, 26 puis 30 °C. Dès qu'une condition est vraie, elle donne le message et s'arrête. Un nombre devient ainsi une information que tout le monde comprend.
- **La mesure** : le bloc de température donne la valeur en degrés Celsius, rangée dans la variable `temperature`.
- **Le dessin** : la jauge, la valeur avec son nom « Température », puis le sous-titre avec le message. La jauge vient en premier pour rester derrière le texte.
- **Arrondir** garde un seul chiffre après la virgule.

<Vittascience>

**Actualiser l'écran** montre le tout. À l'arrêt, le programme efface l'écran.

</Vittascience>

### Pourquoi la valeur est trop haute

Le capteur est soudé sur la carte, et l'électronique chauffe en fonctionnant. Il mesure donc la température **de la carte**, plus chaude que l'air. Sur la V1c, l'écart est d'environ 4,7 °C. Il change un peu d'une carte à l'autre.

## À essayer

1. Changer les seuils pour un réfrigérateur : dans la fonction `confort`, remplacer 16, 20, 26 et 30 par 2, 3, 6 et 8. Le message est alors « Trop froid ! » sous 2 °C, et « Confortable » de 3 à 6 °C.
2. Resserrer la jauge, par exemple de 15 à 35 °C : elle bouge davantage. Les bornes se règlent dans <Selon vittascience="les cases min et max" makecode="les deux derniers nombres" /> du bloc de la jauge. Changer les variables `TEMP_MIN` et `TEMP_MAX` n'a aucun effet : aucun autre bloc ne les utilise.
3. Corriger l'écart. Laisser la carte allumée quelques minutes, puis lire un vrai thermomètre posé à côté. Avec un bloc de calcul, retirer la différence à la température mesurée avant de la ranger dans la variable.

La page [Calibrer la température](/docs/software/blocs/parcours/calibrer/temperature) va plus loin.

**Défi** : montrer la température pendant 2 secondes, puis la pression de l'air pendant 2 secondes, et recommencer. Le bloc <Selon vittascience="[BME280] pression" makecode="pression (hPa)" /> donne la mesure. Elle se situe en général entre 980 et 1040 hPa.

La page [Mesurer la température, l'humidité et la pression](/docs/software/blocs/explorer/environnement/mesurer) présente les trois mesures.

## Pour comprendre

- [Température](https://fr.wikipedia.org/wiki/Temp%C3%A9rature) : ce que mesure un thermomètre, l'agitation des molécules.
- [Effet Joule](https://fr.wikipedia.org/wiki/Effet_Joule) : pourquoi un circuit électrique chauffe.
- [Pression atmosphérique](https://fr.wikipedia.org/wiki/Pression_atmosph%C3%A9rique) : son lien avec le temps qu'il fait.

**Pour la classe, avec MakeCode** : la fiche [Afficher un thermomètre très lisible](https://wiki.labaixbidouille.com/ressources/lets-steam/r1as11-thermometre) du projet Let's STEAM. Elle contient des notes pour l'enseignant, les corrigés et une version à imprimer.

_D'après la fiche [Afficher un thermomètre très lisible](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/i11-thermometre-lisible) du Wiki@LAB, qui propose aussi un déroulé pour la classe. Projet I-Novmicro #2, adapté de Let's STEAM, licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._

**La suite** : [Mesurer l'inclinaison](/docs/software/blocs/apprendre/mesurer/inclinaison)
