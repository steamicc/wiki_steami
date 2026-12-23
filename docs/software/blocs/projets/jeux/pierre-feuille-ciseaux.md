---
title: 'Pierre, feuille, ciseaux'
sidebar_position: 10
description: 'Jouer contre la carte.'
---

# Pierre, feuille, ciseaux

Choisir avec la croix : gauche pour pierre, haut pour feuille, droite pour ciseaux. La carte joue au hasard. Son choix s'affiche en haut, le score en bas.

![Écran rond de la carte : Pierre à gauche, Feuille au centre, Ciseaux à droite et le score 0 - 0](/img/software/blocs/ecrans/ciseaux.webp)

<Blocs sample="projets/pierre-feuille-ciseaux" alt="Programme en blocs : au démarrage, affecter à noms la liste Pierre, Feuille, Ciseaux et à mes_points et ses_points la valeur 0 ; répéter indéfiniment : afficher les choix, attendre un appui, affecter à moi 0 pour gauche, 1 pour haut, 2 pour droite ; si un choix est fait, tirer autre au hasard entre 0 et 2, affecter à ecart le reste de moi moins autre divisé par 3 : 0 donne Égalité, 1 donne Gagné ! et un point, sinon Perdu et un point pour la carte ; écrire le résultat dans la console et attendre 2 secondes" />

Les choix ont un numéro : 0 pour pierre, 1 pour feuille, 2 pour ciseaux. Chacun bat le précédent, et pierre bat ciseaux.

Le **reste de (moi − autre) ÷ 3** suffit donc à désigner le gagnant : 0 égalité, 1 gagné, 2 perdu.

**Défi** : recommencer à zéro dès qu'un joueur a 5 points.

<details>
<summary>Une solution</summary>

Après l'attente de 2 secondes, ajouter un **si** : si le plus grand des deux scores vaut 5, écrire « Partie finie » dans la console, puis affecter 0 à `mes_points` et à `ses_points`.

</details>

**Différence avec MicroPython** : le programme en texte se joue aussi à deux cartes, par radio. Voir la page [en MicroPython](/docs/software/micropython/projets/jeux/pierre-feuille-ciseaux).

**Pour comprendre** : [Boutons et D-PAD](/docs/software/blocs/explorer/led-boutons/boutons).
