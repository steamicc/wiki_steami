---
title: 'Quel matériau arrête le mieux le bruit ?'
sidebar_position: 6
description: 'Comparer des isolants avec le microphone.'
---

<!-- cspell:ignore ecart ecarts -->

# Quel matériau arrête le mieux le bruit ?

Placer une radio à une distance fixe. A mesure le bruit sans rien. Entourer la radio d'un matériau, puis B mesure de nouveau : une barre montre le nombre de décibels retirés.

![Écran rond de la carte : Réf. 80 dB, trois barres vertes de hauteurs différentes et No 3 : -22 dB](/img/software/blocs/ecrans/isolant.webp)

<Blocs sample="projets/isolant-phonique" alt="Programme en blocs : au démarrage, affecter à reference la valeur 0 et à ecarts une liste vide, écrire Isolant et A : sans rien ; répéter indéfiniment : si A est appuyé, affecter à reference la mesure Sans rien, vider ecarts et afficher ; si B est appuyé et si reference est positive, ajouter à ecarts la référence moins la mesure Avec isolant, retirer la première valeur s'il y en a plus de 6, et afficher ; définir mesurer avec titre : faire la moyenne de 60 niveaux sonores ; définir afficher avec reference et ecarts : dessiner une barre par écart" />

Le niveau varie sans cesse. **mesurer** fait donc la moyenne de 60 mesures, prises en trois secondes.

Seule la **différence** compte : le niveau lui-même est une estimation, sans étalonnage. Changer une seule chose à la fois, le matériau, et garder la même distance.

**Défi** : montrer le meilleur matériau d'une autre couleur.

<details>
<summary>Une solution</summary>

Dans la boucle de **afficher**, ajouter un **si … sinon** : si **ecart = maximum de la liste ecarts**, dessiner la barre en vert, sinon la même en jaune.

</details>

**Pour comprendre** : [Le niveau sonore](/docs/software/blocs/explorer/son/microphone/niveau).
