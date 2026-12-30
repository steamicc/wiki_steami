---
title: 'Une alarme de porte'
sidebar_position: 3
description: 'Une carte sur la porte, une autre qui prévient.'
---

<!-- cspell:ignore projets ecouter ecart ferme -->

# Une alarme de porte

Être prévenu quand quelqu'un ouvre une porte. Une carte surveille la porte, l'autre reste avec soi et sonne.

**Matériel** : un aimant et deux cartes, avec ce même programme et la [pile radio](/docs/software/preparer/pile-radio) sur chacune.

<Vittascience>

Sans carte, ouvrir le programme dans la [page à deux éditeurs](/docs/software/blocs/explorer/radio/annonces-radio#essayer-sans-deuxieme-carte). Les curseurs du champ magnétique remplacent l'aimant, en bien plus faible : affecter 30 à `limite`, puis monter **X** et **Z** à 100 pour fermer la porte, et les remettre à 0 pour l'ouvrir.

</Vittascience>

<MakeCode>

Sans carte, le simulateur suffit : une ligne, sous la carte simulée, joue une deuxième carte. Pour essayer l'alarme, appuyer sur **B**, puis écrire `Porte=1` sur cette ligne et valider avec **Entrée** : la porte est ouverte. `Porte=0` la ferme.

Pour essayer le capteur, le curseur de la boussole remplace l'aimant, en bien plus faible : donner la valeur 15 à `limite`, puis mettre le curseur à 180° pour fermer la porte, et à 0° pour l'ouvrir.

</MakeCode>

## Installer et essayer

[![La carte de la porte est fixée sur le cadre, l'aimant sur la porte, juste en face. Porte fermée, l'aimant est tout près et la carte annonce 0. Porte ouverte, l'aimant s'éloigne et la carte annonce 1 par radio : la carte gardée avec soi sonne](/img/diagrams/projet-alarme-porte.svg)](pathname:///img/diagrams/projet-alarme-porte.svg)

### Sur la porte

1. Fixer une carte sur le cadre, et l'aimant sur la porte, juste en face.
2. Appuyer sur le **bouton A** de cette carte : elle devient le capteur.
3. L'écran demande « Ouvrir » : ouvrir la porte, puis appuyer sur le **bouton A**.
4. L'écran demande « Fermer » : fermer la porte, puis appuyer sur le **bouton A**.
5. Si l'écran affiche « Trop loin », rapprocher l'aimant, puis recommencer à l'étape 3.

La carte ne doit plus bouger ensuite.

### Avec soi

1. Appuyer sur le **bouton B** de l'autre carte : elle devient l'alarme.
2. Ouvrir la porte : l'alarme sonne. Son **bouton A** la fait taire.

## À l'écran

<video src="/img/software/blocs/projets/alarme-porte-video.webm" poster="/img/software/blocs/projets/alarme-porte-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : deux cartes côte à côte ; la porte s'ouvre, les deux écrans passent de Fermée en vert à Ouverte en rouge et l'alarme sonne, puis la porte se referme"></video>

Les deux cartes affichent « Fermée » en vert ou « Ouverte » en rouge. L'alarme peut aussi afficher « Muet » : elle ne reçoit plus rien du capteur, trop loin ou éteint.

## Le programme

<Blocs sample="projets/alarme-porte" alt="Programme en blocs : au démarrage, affecter à limite la valeur 350, afficher A : la porte et B : avec moi, attendre un appui ; si c'est B, recevoir, sinon surveiller ; définir attendre avec consigne : afficher la consigne jusqu'à un appui sur A ; définir mesurer : la moyenne de 10 mesures du champ sur les axes x, y et z ; définir ecart avec champ : la somme des trois différences avec la mesure du moment ; définir surveiller : mesurer porte ouverte, puis l'effet de l'aimant porte fermée, et recommencer s'il est inférieur à deux fois limite ; ensuite annoncer Porte = 0 si l'écart dépasse deux fois limite, Porte = 1 s'il est sous limite ; définir recevoir : lire la valeur diffusée par Porte, afficher Ouverte et sonner si elle vaut 1, Fermée si elle vaut 0, sinon Muet ; définir afficher avec titre, texte et couleur" />

## Comprendre le programme

- **Comment la carte sait-elle que la porte est ouverte ?** Elle mesure le champ magnétique. Porte fermée, l'aimant est tout près et le change beaucoup ; porte ouverte, son effet disparaît.
- **Pourquoi deux limites ?** La porte est jugée fermée au-dessus de 700 microteslas de changement (deux fois `limite`), et ouverte en dessous de 350 (`limite`). Entre les deux, l'état ne change pas. Avec une seule limite, l'alarme hésiterait quand la mesure tremble autour.
- **Pourquoi mesurer sur trois axes ?** Selon sa place, un aimant peut augmenter ou diminuer la force totale du champ. Comparer chaque direction montre le changement dans tous les cas.
- **Pourquoi l'état « Muet » ?** Le capteur répète sans arrêt 1 (ouverte) ou 0 (fermée). S'il se tait, l'alarme le dit : une panne ne doit pas passer pour une porte fermée.
- **Un autre groupe fait le même projet à côté ?** Changer le nom « Porte » partout où il apparaît dans le programme, sur ses deux cartes.

**Défi** : allumer aussi la LED rouge quand la porte est ouverte.

<details>
<summary>Une solution</summary>

Dans **recevoir**, allumer la LED rouge dans le cas 1, et l'éteindre dans le cas 0.

</details>

**Pour comprendre** : [Annonces et proximité](/docs/software/blocs/explorer/radio/annonces-radio) et [Boussole](/docs/software/blocs/explorer/mouvement/boussole).
