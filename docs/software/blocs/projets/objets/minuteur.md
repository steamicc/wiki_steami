---
title: Un minuteur
sidebar_position: 8
description: 'Un compte à rebours pour cuire un œuf.'
---

<!-- cspell:ignore Novmicro -->

# Un minuteur

Un minuteur de cuisine compte à rebours, puis sonne. Celui-ci est réglé pour les œufs : 3 minutes pour un œuf à la coque, 6 pour un œuf mollet, 9 pour un œuf dur. La même idée sert à minuter un jeu, un exposé ou une séance de travail.

**Matériel** : la carte seule, aucun montage. **Durée** : environ 35 minutes.

## Le programme

A lance 3 minutes, B 6 minutes et Menu 9 minutes. L'écran montre le temps restant et une barre qui se vide. À zéro, l'alarme sonne, puis le menu revient.

<Blocs sample="inovmicro/i14-minuteur" alt="Programme en blocs Vittascience du minuteur électronique : il initialise l'écran et les boutons, définit les fonctions afficher_menu, minutes_choisies, afficher_temps, decompter, jouer_note et sonner_alarme, puis attend un appui dans une boucle principale pour décompter 3, 6 ou 9 minutes avant de faire sonner l'alarme." />

<div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap', justifyContent: 'center', margin: '1rem 0 1.25rem' }}>
  <figure style={{ textAlign: 'center', margin: 0 }}>
    <img src={'/img/software/fiches/i14-menu.webp'} alt="Écran rond de la STeaMi V1c : le titre Minuteur, l'invitation Choisir au centre, puis A : 3 min, B : 6 min et MENU : 9 min" loading="lazy" style={{ width: '220px', height: 'auto' }} />
    <figcaption style={{ fontSize: '0.85rem' }}>Le menu, au démarrage</figcaption>
  </figure>
  <figure style={{ textAlign: 'center', margin: 0 }}>
    <img src={'/img/software/fiches/i14-decompte.webp'} alt="Écran rond de la STeaMi V1c : le titre Minuteur, Temps restant 02:59 au centre et une barre presque pleine en dessous" loading="lazy" style={{ width: '220px', height: 'auto' }} />
    <figcaption style={{ fontSize: '0.85rem' }}>Une seconde après l'appui sur A</figcaption>
  </figure>
  <figure style={{ textAlign: 'center', margin: 0 }}>
    <img src={'/img/software/fiches/i14-temps-ecoule.webp'} alt="Écran rond de la STeaMi V1c : le titre Minuteur, 00:00 au centre et Temps écoulé ! en bas" loading="lazy" style={{ width: '220px', height: 'auto' }} />
    <figcaption style={{ fontSize: '0.85rem' }}>La fin, pendant l'alarme</figcaption>
  </figure>
</div>

## Comment ça marche

Le programme est long, mais découpé en petites fonctions. Chacune a un seul rôle.

- **`afficher_menu`** écrit les trois choix. Rien n'apparaît avant **[Écran] actualiser l'écran**, qui envoie l'image d'un seul coup.
- **`minutes_choisies`** change un bouton en nombre de minutes. Pour un autre bouton, elle renvoie 0, et le menu revient.
- **`afficher_temps`** change les millisecondes en minutes et secondes. Une division par 60 donne les minutes, le reste de cette division donne les secondes. Sous 10 secondes, elle ajoute un `0` devant : `02:09`.
- **`decompter`** note l'heure de départ dans `debut`, avec le bloc **remettre le chronomètre à 0**. Dix fois par seconde au plus, elle calcule le temps passé, puis le temps restant.
- **`sonner_alarme`** affiche « Temps écoulé ! », puis joue trois fois une descente de trois notes, à l'aide de `jouer_note`.
- **La boucle**, dans **Au démarrage**, relie le tout : montrer le menu, attendre un appui, décompter, sonner. **Dans tous les cas** coupe le son et efface l'écran quand le programme s'arrête.

Le temps restant est toujours calculé depuis le **départ**. Retirer simplement 100 ms à chaque tour oublierait le temps passé à dessiner l'écran, et le minuteur prendrait du retard.

## À essayer

1. Pour un essai rapide, remplacer 3 par 1 dans `minutes_choisies`. Changer aussi le texte dans `afficher_menu` : le menu ne se met pas à jour tout seul.
2. Choisir trois autres durées, de moins de 10 minutes : le programme écrit toujours un `0` devant les minutes.
3. Lancer en même temps le chronomètre d'un téléphone, et comparer à la fin.

**Défi** : accepter aussi des durées de 10 minutes et plus, sans `0` en trop. Le programme le fait déjà pour les secondes : il suffit de s'en inspirer.

## Pour comprendre

- [Histoire de la mesure du temps](https://fr.wikipedia.org/wiki/Histoire_de_la_mesure_du_temps) : du cadran solaire à l'horloge.
- [Horloge à quartz](https://fr.wikipedia.org/wiki/Horloge_%C3%A0_quartz) : ce qui rythme la plupart des montres.
- [Technique Pomodoro](https://fr.wikipedia.org/wiki/Technique_Pomodoro) : travailler avec un minuteur de cuisine.

_D'après la fiche [Fabriquer un minuteur électronique](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/i14-minuteur-electronique) du Wiki@LAB, qui propose aussi un déroulé pour la classe. Projet I-Novmicro #2, adapté de Let's STEAM, licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._
