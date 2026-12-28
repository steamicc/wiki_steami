---
title: "Une alarme d'humidité"
sidebar_position: 3
description: "Deux bips quand l'air devient trop humide."
---

<!-- cspell:ignore humidite -->

# Une alarme d'humidité

![Un personnage prend un bain dans la vapeur ; un autre agite une cloche et ouvre la fenêtre](/img/software/explorer/environnement-alarme-banniere.webp)

Au-dessus de 70 % d'humidité, la moisissure peut s'installer dans une pièce. La carte mesure l'humidité chaque seconde et fait deux bips quand ce seuil est dépassé.

<Blocs sample="wsen-hids/humidity-alert" alt="Programme en blocs : au démarrage, affecter à seuil la valeur 70 ; répéter indéfiniment : affecter à humidite l'humidité arrondie avec 1 décimale, l'écrire dans la console ; si humidite > seuil, écrire Attention : humidité trop haute, puis répéter 2 fois jouer 1500 Hz pendant 200 ms et attendre 300 millisecondes ; attendre 1 seconde" />

## Essayer

[![Courbe de l'humidité au fil du temps : après un souffle, elle dépasse 70 % et chaque mesure donne deux bips ; quand elle repasse sous 70 %, le buzzer se tait](/img/diagrams/environnement-alarme.svg)](pathname:///img/diagrams/environnement-alarme.svg)

1. Lancer le programme : la console écrit l'humidité environ une fois par seconde, par exemple `Humidité : 46.3 %`.
2. Souffler de près sur la carte : l'humidité monte. Au-dessus de 70 %, la console écrit aussi `Attention : humidité trop haute` et le buzzer fait deux bips à chaque mesure.
3. Arrêter de souffler : quand l'humidité repasse sous 70 %, le buzzer se tait.
4. Donner à `seuil`, au démarrage, une valeur juste au-dessus de l'humidité affichée, puis relancer : un souffle léger suffit.

## Comment ça marche

Le seuil est rangé dans une variable, au démarrage : ce nombre se change à un seul endroit.

<Vittascience>

**jouer … Hz pendant 200 ms** lance le son sans attendre sa fin. **attendre 300 millisecondes** laisse finir le bip, avec un court silence avant le suivant.

</Vittascience>

<MakeCode>

**jouer 1500 Hz pendant 200 ms** lance le son sans attendre sa fin. **pause 300 ms** laisse finir le bip, avec un court silence avant le suivant.

</MakeCode>
