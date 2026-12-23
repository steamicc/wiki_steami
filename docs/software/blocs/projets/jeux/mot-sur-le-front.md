---
title: 'Deviner le mot sur son front'
sidebar_position: 5
description: 'Tenir la carte contre son front et faire deviner.'
---

# Deviner le mot sur son front

Appuyer sur A, puis tenir la carte contre son front, l'écran vers les autres. Ils décrivent le mot sans le dire. Trouvé : baisser la tête, écran vers le sol. Trop dur : lever la tête, écran vers le plafond. La partie dure une minute.

![Écran rond de la carte : Fais deviner, puis Cactus](/img/software/blocs/ecrans/mot.webp)

<Blocs sample="projets/mot-sur-le-front" alt="Programme en blocs : au démarrage, affecter à mots une liste de dix mots ; définir afficher avec titre et texte ; répéter indéfiniment : afficher Sur le front et A : jouer, attendre le bouton A, affecter 0 à trouves et noter l'heure ; répéter tant que 60000 millisecondes ne sont pas passées : tirer un mot au hasard et l'afficher, attendre que la carte soit redressée, puis qu'elle soit écran vers le bas ou vers le haut ; vers le bas, ajouter 1 à trouves et jouer un son aigu, sinon un son grave ; à la fin, jouer un son long, afficher Mots trouvés et le score, attendre 4 secondes" />

Après chaque mot, le programme attend que la carte soit **redressée**. Sans cette étape, une tête restée baissée ferait défiler tous les mots.

La durée est vérifiée entre deux mots : le dernier peut donc se finir après la minute.

**Défi** : remplacer les mots par ceux d'un thème : les animaux, les métiers ou les notions du cours.

<details>
<summary>Une solution</summary>

Changer les textes de **liste avec les éléments**. Le **+** de ce bloc ajoute un emplacement : la liste peut être plus longue.

</details>

**Différence avec MicroPython** : le programme en texte montre le temps qui reste et ne redonne pas un mot déjà passé. Voir la page [en MicroPython](/docs/software/micropython/projets/jeux/mot-sur-le-front).

**Pour comprendre** : [Orientation de la carte](/docs/software/blocs/explorer/mouvement/orientation).
