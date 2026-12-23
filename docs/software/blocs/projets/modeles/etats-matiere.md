---
title: 'Solide, liquide, gaz'
sidebar_position: 1
description: 'Des particules qui bougent plus quand il fait chaud.'
---

<!-- cspell:ignore deplacer -->

# Solide, liquide, gaz

Quinze particules réagissent à la température de la carte. Cette matière imaginaire fond à 26 °C et bout à 30 °C : souffler sur la carte, ou la tenir entre ses mains, suffit à la réchauffer. Dans le simulateur, déplacer le curseur de température.

![Trois écrans ronds côte à côte : particules bleues bien rangées pour Solide, blanches au fond du récipient pour Liquide, rouges et dispersées pour Gaz](/img/software/blocs/ecrans/matiere.webp)

<Blocs sample="projets/etats-matiere" alt="Programme en blocs : au démarrage, créer quatre listes de 15 valeurs, les positions les_x et les_y et les vitesses les_vx et les_vy ; répéter indéfiniment : affecter à etat Solide sous 26 °C, Liquide sous 30 °C, sinon Gaz, avec une couleur ; déplacer chaque particule, puis dessiner le récipient, les particules, l'état et la température ; définir deplacer avec i et etat : autour de sa place pour un solide, au hasard au fond pour un liquide, en ligne droite avec des rebonds pour un gaz" />

Solide : chaque particule tremble autour de sa place. Liquide : elles se déplacent au hasard, sans dépasser la surface. Gaz : elles filent tout droit et rebondissent. Leur **nombre** ne change jamais.

Quatre listes décrivent les particules. Le rang `i` désigne la même particule dans chacune.

Le modèle ignore beaucoup de choses : les particules réelles sont bien plus nombreuses, se cognent entre elles et s'attirent.

**Défi** : faire trembler le solide plus fort au-dessus de 20 °C.

<details>
<summary>Une solution</summary>

Au début du cas Solide de **deplacer**, affecter à `force` la valeur 1, puis 3 si **temperature > 20**. Dans les deux tirages au hasard, remplacer −1 par **0 − force** et 1 par **force**.

</details>

**Pour comprendre** : [Mesurer la température, l'humidité et la pression](/docs/software/blocs/explorer/environnement/mesurer).
