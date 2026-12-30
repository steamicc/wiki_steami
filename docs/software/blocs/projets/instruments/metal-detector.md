---
title: 'Un détecteur de métaux'
sidebar_position: 10
description: 'Le métal change le champ magnétique mesuré par la carte.'
---

<!-- cspell:ignore ecart -->

# Un détecteur de métaux

Chercher des objets en fer cachés. Plus la carte s'en approche, plus le bip est aigu.

**Matériel** : la carte et un objet en fer ou en acier (ciseaux, tournevis, clé de serrage) ou un aimant.

## Essayer

[![Sans objet, le champ magnétique garde sa valeur de repos. Près d'un objet en fer, il s'en écarte. La carte bipe quand l'écart dépasse 8 microteslas](/img/diagrams/projet-metaux.svg)](pathname:///img/diagrams/projet-metaux.svg)

1. Poser la carte loin de tout métal, puis démarrer le programme. Ne pas la bouger pendant 2 secondes : elle mesure le champ normal.
2. Approcher l'objet tout près de la carte, à quelques centimètres : elle bipe.
3. Essayer d'autres objets. Lesquels sont détectés ?

Garder la carte dans le même sens : la pencher peut suffire à la faire biper.

## À l'écran

<video src="/img/software/blocs/projets/metal-detector-video.webm" poster="/img/software/blocs/projets/metal-detector-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : un objet en fer s'approche ; la jauge se remplit et la carte sonne, puis tout redescend quand il s'éloigne"></video>

Une jauge et l'écart avec le champ normal, en microteslas (µT), l'unité du champ magnétique.

## Le programme

<Blocs sample="lis2mdl/metal-detector" alt="Programme en blocs : au démarrage, écrire Garder la carte loin de tout métal, faire la moyenne de 20 mesures de la force totale du magnétomètre dans repos et l'écrire dans la console ; répéter indéfiniment : affecter à ecart la valeur absolue de la force totale moins repos, afficher la jauge et la valeur en uT ; si ecart > 8, jouer 800 + 35 × ecart Hz, avec ecart limité à 60, pendant 60 ms ; attendre 150 millisecondes" />

## Comprendre le programme

- **La carte sent-elle le métal ?** Non, elle mesure le **champ magnétique**. La Terre en crée un partout. Un aimant ajoute le sien, et un objet en fer déforme celui de la Terre autour de lui.
- **Pourquoi l'aluminium et le cuivre ne sont-ils pas détectés ?** Ils ne changent presque pas le champ magnétique. C'est aussi le cas de l'inox de certains couverts.
- **À quoi sert `repos` ?** C'est le champ normal, mesuré au début. Le programme ne regarde que l'**écart** avec cette valeur.
- **Pourquoi prendre le minimum entre `ecart` et 60 ?** Pour ne jamais dépasser 60 : la jauge ne déborde pas, et le bip ne devient pas trop aigu.

**Défi** : allumer la LED rouge pendant l'alerte.

<details>
<summary>Une solution</summary>

Ajouter <Selon vittascience="[LED] allumer la LED rouge" makecode="allumer la LED en rouge" /> dans le bloc **si ecart > 8**, et <Selon vittascience="[LED] éteindre toutes les LED" makecode="éteindre la LED" /> dans une branche **sinon**.

</details>

**Différence avec MicroPython** : le programme en texte écrit ses mesures dans la console, avec une barre de texte. Voir la page [en MicroPython](/docs/software/micropython/projets/instruments/metal-detector).

**Pour comprendre** : [Boussole](/docs/software/blocs/explorer/mouvement/boussole).
