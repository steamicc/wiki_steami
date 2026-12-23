---
title: "Une alarme d'humidité"
sidebar_position: 3
description: "Deux bips quand l'air devient trop humide."
---

<!-- cspell:ignore humidite -->

# Une alarme d'humidité

Au-dessus de 70 % d'humidité, la moisissure peut s'installer dans une pièce. La carte mesure l'humidité chaque seconde et fait deux bips quand ce seuil est dépassé. Souffler sur la carte suffit pour l'essayer.

<Blocs sample="wsen-hids/humidity-alert" alt="Programme en blocs : au démarrage, affecter à seuil la valeur 70 ; répéter indéfiniment : affecter à humidite l'humidité du BME280 arrondie avec 1 décimale, l'écrire dans la console ; si humidite > seuil, écrire Attention : humidité trop haute, puis répéter 2 fois jouer 1500 Hz pendant 200 ms et attendre 300 millisecondes ; attendre 1 seconde" />

Le seuil est rangé dans une variable, au démarrage : pour en changer, il suffit de modifier ce nombre.

**jouer … Hz pendant 200 ms** lance le son sans attendre sa fin. **attendre 300 millisecondes** laisse finir le bip, avec un court silence avant le suivant.
