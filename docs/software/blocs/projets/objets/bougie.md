---
title: 'Une bougie à souffler'
sidebar_position: 2
description: 'Le microphone entend le souffle.'
---

# Une bougie à souffler

Une flamme danse sur l'écran. Souffler sur la carte l'éteint, A la rallume.

![Écran rond de la carte : une bougie grise et sa flamme rouge et jaune](/img/software/blocs/ecrans/bougie.webp)

<Blocs sample="projets/bougie" alt="Programme en blocs : au démarrage, affecter à allumee vrai et à souffle 0 ; définir dessiner avec allumee et pointe : dessiner la cire, puis la flamme si allumee, sinon le titre A : rallumer ; répéter indéfiniment : si allumee, et si le son est plus fort que 75 dB, ajouter 1 à souffle et dessiner la flamme couchée, sinon remettre souffle à 0 et dessiner la flamme avec une pointe au hasard entre -3 et 3 ; si souffle = 4, affecter à allumee faux et dessiner ; sinon si le bouton A a été appuyé, rallumer ; attendre 60 millisecondes" />

Un claquement de mains est fort aussi, mais bref. La variable `souffle` compte les tours de bruit **à la suite** : la flamme ne s'éteint qu'au quatrième.

La pointe de la flamme se déplace au hasard à chaque dessin. C'est ce qui la fait danser.

**Défi** : demander un souffle deux fois plus long.

<details>
<summary>Une solution</summary>

Remplacer 4 par 8 dans **souffle = 4**.

</details>

**Différence avec MicroPython** : le programme en texte dessine aussi la fumée. Voir la page [en MicroPython](/docs/software/micropython/projets/objets/bougie).

**Pour comprendre** : [Le niveau sonore](/docs/software/blocs/explorer/son/microphone/niveau).
