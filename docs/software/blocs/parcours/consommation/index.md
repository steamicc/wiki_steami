---
title: Mesurer la consommation
sidebar_position: 5
description: "Des activités en blocs qui mesurent le courant que la carte STeaMi tire de sa batterie pendant que les LED, le buzzer, l'écran, un capteur ou la radio travaillent."
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

export const cartes = [
{
titre: 'La consommation des LED',
texte: 'Le courant de chaque couleur.',
image: '/img/software/blocs/batterie-charge-v1c.webp',
alt: 'Jauge de batterie sur l’écran rond',
lien: '/docs/software/blocs/parcours/consommation/leds',
ancres: ['battery-led'],
},
{
titre: 'La consommation du buzzer',
texte: 'Un son coûte-t-il cher ? Cinq fréquences et trois durées.',
image: '/img/software/blocs/batterie-charge-v1c.webp',
alt: 'Jauge de batterie sur l’écran rond',
lien: '/docs/software/blocs/parcours/consommation/buzzer',
ancres: ['battery-buzzer'],
},
{
titre: "La consommation de l'écran",
texte: 'Un écran noir, un texte, puis un écran blanc.',
image: '/img/software/blocs/batterie-charge-v1c.webp',
alt: 'Jauge de batterie sur l’écran rond',
lien: '/docs/software/blocs/parcours/consommation/ecran',
ancres: ['battery-screen'],
},
{
titre: "La consommation du capteur de température et d'humidité",
texte: 'Le capteur au repos, puis lu sans pause.',
image: '/img/software/blocs/batterie-charge-v1c.webp',
alt: 'Jauge de batterie sur l’écran rond',
lien: '/docs/software/blocs/parcours/consommation/environnement',
ancres: ['battery-temp-humidity'],
},
{
titre: 'La consommation des annonces Bluetooth',
texte: 'Une annonce toutes les 100 ms, puis toutes les secondes.',
image: '/img/software/blocs/batterie-charge-v1c.webp',
alt: 'Jauge de batterie sur l’écran rond',
lien: '/docs/software/blocs/parcours/consommation/annonces',
ancres: ['battery-ble-mode'],
},
{
titre: "La consommation de l'écoute et des annonces",
texte: "Le courant pendant l'écoute, puis pendant une annonce.",
image: '/img/software/blocs/batterie-charge-v1c.webp',
alt: 'Jauge de batterie sur l’écran rond',
lien: '/docs/software/blocs/parcours/consommation/ecoute',
ancres: ['battery-ble-scan-adv'],
},
];

<!-- cspell:ignore activites -->

# Mesurer la consommation

![Une batterie géante remplie de liquide vert se vide par un robinet dans un verre mesureur ; un autre personnage surveille le niveau à la loupe](/img/software/parcours/parcours-consommation-banniere.webp)

Ces activités mesurent le courant que la carte tire de sa batterie avec le bloc <Selon vittascience="[BQ27441] état de charge (%), choix courant moyen (mA)" makecode="batterie : courant (mA)" /> (voir [Batterie](/docs/software/blocs/explorer/batterie)), pendant que la carte fait une chose précise : LED allumées, buzzer, écran, capteur, radio. Chaque activité compare un témoin, la carte au repos, aux autres cas.

<ChoixEditeur />

:::note Avant de commencer

- Les mesures ne valent que sur batterie, câble USB débranché : avec l'USB, la jauge voit la charge et le courant est positif. En décharge, le courant est négatif ; les programmes changent son signe pour afficher une consommation positive.
- Le programme envoyé reste sur la carte et repart à chaque démarrage, même loin de l'ordinateur, sur batterie. Envoyer le programme à la carte, débrancher le câble USB, puis lire les résultats à l'écran.
- La jauge donne un entier en mA, moyenné sur environ une seconde : un petit écart, comme celui d'une LED, reste près du bruit de mesure.
- Sans jauge de batterie, chaque programme le dit dans la console et à l'écran au lieu de mesurer 0 mA, puis attend sans rien faire. Le bouton RESET le relance.

<Vittascience>

Le détail de l'envoi est dans [Ce que fait Téléverser](/docs/software/blocs/outils/vittascience/fonctionnement#ce-que-fait-téléverser).

</Vittascience>

<MakeCode>

Le détail de l'envoi est dans [Télécharger](/docs/software/blocs/outils/makecode/telecharger).

</MakeCode>

:::

<AccueilCartes cartes={cartes} />

## Voir aussi

- La même activité [en MicroPython](/docs/software/micropython/parcours/consommation), avec les mesures du capteur de distance et des connexions Bluetooth, et [en Arduino](/docs/software/arduino/parcours/consommation).
- [Batterie](/docs/software/blocs/explorer/batterie) : les blocs de la jauge, un par un.
