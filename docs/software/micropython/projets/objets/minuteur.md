---
title: Un minuteur
sidebar_position: 8
description: 'Un compte à rebours pour cuire un œuf.'
---

<!-- cspell:ignore ecran decompter Novmicro -->

# Un minuteur

Un minuteur de cuisine compte à rebours, puis sonne. Celui-ci est réglé pour les œufs : 3 minutes pour un œuf à la coque, 6 pour un œuf mollet, 9 pour un œuf dur. La même idée sert à minuter un jeu, un exposé ou une séance de travail.

**Matériel** : la carte seule, aucun montage. **Durée** : environ 35 minutes.

## Le programme

A lance 3 minutes, B 6 minutes et MENU 9 minutes. L'écran montre le temps restant et une barre qui se vide. À zéro, l'alarme sonne, puis le menu revient.

```python file=.external/micropython-steami-sample/examples/inovmicro/i14-minuteur/main.py

```

**Dossier** : <LienSample id="inovmicro/i14-minuteur" />.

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

- **`afficher_menu()`** écrit les trois choix. Rien n'apparaît avant `ecran.show()`, qui envoie l'image d'un seul coup.
- **`minutes_choisies()`** change un bouton en nombre de minutes. Pour un autre bouton, elle renvoie 0, et le menu revient.
- **`afficher_temps()`** change les millisecondes en minutes et secondes. `secondes // 60` donne les minutes entières, `secondes % 60` ce qui reste. `:02d` écrit le nombre sur deux chiffres : `02:59`.
- **`decompter()`** note l'heure de départ avec `ticks_ms()`. Dix fois par seconde au plus, elle calcule le temps passé avec `ticks_diff()`, puis le temps restant.
- **`sonner_alarme()`** joue trois fois une descente de trois notes, à l'aide de `jouer_note()`.
- **La boucle du bas** relie le tout : montrer le menu, attendre un bouton, décompter, sonner. À l'arrêt, `finally:` coupe le son et efface l'écran.

Le temps restant est toujours calculé depuis le **départ**. Retirer simplement 100 ms à chaque tour oublierait le temps passé à dessiner l'écran, et le minuteur prendrait du retard.

## À essayer

1. Pour un essai rapide, mettre `MINUTES_COQUE = 1`. Le menu change tout seul, car il se sert de la même constante.
2. Alterner travail et repos, comme avec la méthode Pomodoro : 25, 5 et 15 minutes.
3. Lancer en même temps le chronomètre d'un téléphone, et comparer à la fin.

**Défi** : mettre le minuteur en pause avec le bouton A.

<details>
<summary>Une solution</summary>

Ajouter `ticks_add` à l'import :

```python norun
from time import sleep_ms, ticks_add, ticks_diff, ticks_ms
```

Puis remplacer `decompter()`. Pendant la pause, le temps passe quand même : à la reprise, le départ est reculé d'autant.

```python norun
def decompter(duree_ms):
    debut = ticks_ms()
    restant_ms = duree_ms
    while restant_ms > 0:
        if boutons.was_pressed('A'):
            debut_pause = ticks_ms()
            ecran.clear()
            ecran.title('En pause')
            ecran.subtitle('A : reprendre')
            ecran.show()
            while not boutons.was_pressed('A'):
                sleep_ms(20)
            debut = ticks_add(debut, ticks_diff(ticks_ms(), debut_pause))
        restant_ms = duree_ms - ticks_diff(ticks_ms(), debut)
        afficher_temps(max(restant_ms, 0), duree_ms)
        sleep_ms(PAUSE_MS)
```

</details>

## Pour comprendre

- [Histoire de la mesure du temps](https://fr.wikipedia.org/wiki/Histoire_de_la_mesure_du_temps) : du cadran solaire à l'horloge.
- [Horloge à quartz](https://fr.wikipedia.org/wiki/Horloge_%C3%A0_quartz) : ce qui rythme la plupart des montres.
- [Technique Pomodoro](https://fr.wikipedia.org/wiki/Technique_Pomodoro) : travailler avec un minuteur de cuisine.

_D'après la fiche [Fabriquer un minuteur électronique](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/i14-minuteur-electronique) du Wiki@LAB, qui propose aussi un déroulé pour la classe. Projet I-Novmicro #2, adapté de Let's STEAM, licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._
