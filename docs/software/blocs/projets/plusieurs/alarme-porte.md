---
title: 'Une alarme de porte'
sidebar_position: 3
description: 'Une carte sur la porte, une autre qui prévient.'
---

<!-- cspell:ignore projets ecouter ecart ferme -->

# Une alarme de porte

Deux cartes surveillent une porte. Fixer la première sur le cadre, avec un aimant sur la porte juste en face. Y appuyer sur A, puis suivre l'écran : ouvrir la porte et appuyer sur A, la fermer et appuyer sur A. La carte ne doit plus bouger ensuite. Garder la seconde avec soi et y appuyer sur B. Quand la porte s'ouvre, l'aimant s'éloigne et la carte gardée sonne. A arrête la sonnerie.

**Matériel** : un aimant et deux cartes, avec ce même programme et la [pile radio](/docs/software/preparer/pile-radio) sur chacune. Sans carte, l'ouvrir dans la [page à deux éditeurs](/docs/software/blocs/explorer/radio/annonces-radio#essayer-sans-deuxieme-carte). Les curseurs du champ magnétique remplacent l'aimant, en bien plus faible : affecter 30 à `limite`, puis en monter deux à 100 pour fermer la porte, et les remettre à 0 pour l'ouvrir.

![Écran rond de la carte : Alarme et Ouverte en rouge](/img/software/blocs/ecrans/alarme.webp)

<Blocs sample="projets/alarme-porte" alt="Programme en blocs : au démarrage, affecter à limite la valeur 350, afficher A : sur la porte et B : avec moi, attendre un appui ; si c'est B, recevoir, sinon surveiller ; définir attendre avec consigne : afficher la consigne jusqu'à un appui sur A ; définir mesurer : la moyenne de 10 mesures du champ sur les axes x, y et z ; définir ecart avec champ : la somme des trois différences avec la mesure du moment ; définir surveiller : mesurer porte ouverte, puis l'effet de l'aimant porte fermée, et recommencer s'il est inférieur à deux fois limite ; ensuite annoncer Porte = 0 si l'écart dépasse deux fois limite, Porte = 1 s'il est sous limite ; définir recevoir : lire la valeur diffusée par Porte, afficher Ouverte et sonner si elle vaut 1, Fermée si elle vaut 0, sinon Muet ; définir afficher avec titre, texte et couleur" />

La première carte retient le champ magnétique porte **ouverte**, sur les trois axes. Ensuite, la porte est fermée quand ce champ a beaucoup changé, quel que soit le sens de l'aimant, et ouverte quand il est presque revenu. Il y a donc **deux limites**, 700 et 350 microteslas : entre les deux, l'état ne change pas, et l'alarme n'hésite pas.

La force seule ne suffirait pas : selon sa place, un aimant l'augmente ou la diminue.

Elle annonce 1 (ouverte) ou 0 (fermée), sans arrêt. La seconde distingue donc trois cas : ouverte, fermée, ou **plus rien**. Une alarme en panne ne doit pas passer pour une porte fermée.

Si d'autres groupes font le même projet à côté, changer le nom « Porte » aux trois endroits du programme, sur ses deux cartes.

**Défi** : allumer aussi la LED rouge quand la porte est ouverte.

<details>
<summary>Une solution</summary>

Dans **recevoir**, allumer la LED rouge dans le cas 1, et l'éteindre dans le cas 0.

</details>

**Pour comprendre** : [Annonces et proximité](/docs/software/blocs/explorer/radio/annonces-radio) et [Boussole](/docs/software/blocs/explorer/mouvement/boussole).
