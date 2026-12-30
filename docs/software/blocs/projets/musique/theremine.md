---
title: Un thérémine
sidebar_position: 4
description: 'Jouer de la musique sans toucher la carte.'
---

<!-- cspell:ignore theremine ecran Novmicro -->

# Un thérémine

Le **thérémine** se joue sans le toucher : la position des mains dans l'air change le son. Le physicien russe Léon Thérémine l'a présenté en 1920. C'est l'un des premiers instruments de musique électroniques. Ici, le capteur de distance de la STeaMi repère la main, et le buzzer joue la note.

**Matériel** : la carte seule, aucun montage. **Durée** : environ 30 minutes.

## Le programme

La main devant la carte, entre 5 et 50 cm, fait sonner le buzzer. Plus elle s'éloigne, plus la note est aiguë.

<Blocs sample="inovmicro/i08-theremine" alt="Programme en blocs qui définit les bornes de distance (50 à 500 mm) et de fréquence (440 à 880 Hz) ainsi que la fonction map_val. Dans une boucle infinie, il lit la distance de la main, joue la fréquence correspondante sur le buzzer dans la plage de jeu ou coupe le son en dehors." />

![La face avant de la carte STeaMi : un trait part du capteur de distance, à droite de l'écran, vers l'étiquette Capteur de distance](/img/software/fiches/mouvement.webp)

## Comment ça marche

Le capteur envoie une lumière infrarouge invisible et mesure le temps qu'elle met à revenir de la main. Il en déduit la distance.

- **Les réglages** : `DIST_MIN` et `DIST_MAX` limitent la zone de jeu, en millimètres. `FREQ_MIN` et `FREQ_MAX` donnent la note la plus grave et la plus aiguë. De 440 à 880 Hz, la fréquence double : c'est une octave.
- <Selon vittascience="[VL53L1X] distance" makecode="distance (mm)" /> donne la distance en millimètres, ou -1 si rien n'est devant la carte.
- **La fonction `map_val`** change une distance en fréquence, en gardant les proportions. À 50 mm, elle donne 440 Hz ; à 500 mm, 880 Hz ; au milieu, à 275 mm, 660 Hz.
- <Selon vittascience="[Buzzer STeaMi] jouer … Hz pendant 0 ms" makecode="jouer la note … sans fin" /> joue une note continue, qui ne s'arrête pas seule. Au tour suivant, le même bloc change sa hauteur sans couper le son : la note glisse avec la main.
- **Hors de la zone**, <Selon vittascience="[Buzzer STeaMi] arrêter le son" makecode="arrêter le son" /> coupe la note.

<Vittascience>

- **Dans tous les cas** coupe aussi le son quand le programme s'arrête.

</Vittascience>

## À essayer

1. Jouer sur trois octaves : donner 220 à `FREQ_MIN` et 1760 à `FREQ_MAX`. Les notes justes deviennent plus difficiles à viser.
2. Échanger les valeurs de `FREQ_MIN` et `FREQ_MAX` : la note devient plus aiguë quand la main s'approche.
3. Réduire la zone de jeu : donner 300 à `DIST_MAX`.

**Défi** : montrer la distance et une barre sur l'écran, comme sur cette vidéo. Les blocs sont expliqués dans [Titre, valeur et barre](/docs/software/blocs/explorer/ecran/widgets/titre-valeur-barre).

<video src="/img/software/fiches/theremine-ecran.webm" autoPlay loop muted playsInline width="360" aria-label="Vidéo d'une STeaMi V1c. L'écran affiche Distance, puis 60, 200 et 450 mm avec une barre de plus en plus remplie, puis deux tirets et une barre vide quand la main sort de la plage de jeu.">
</video>

## Pour comprendre

- [Thérémine](https://fr.wikipedia.org/wiki/Th%C3%A9r%C3%A9mine) : l'histoire de l'instrument et de son inventeur.
- [Clara Rockmore](https://fr.wikipedia.org/wiki/Clara_Rockmore) : la grande virtuose du thérémine.
- [Caméra temps de vol](https://fr.wikipedia.org/wiki/Cam%C3%A9ra_temps_de_vol) : mesurer une distance avec la lumière.
- [Mesurer la distance](/docs/software/blocs/explorer/distance/mesurer) : le capteur de la carte et son programme le plus court.

**Pour la classe, avec MakeCode** : la fiche [Fabriquer un thérémine](https://wiki.labaixbidouille.com/ressources/lets-steam/r1as08-theremine) du projet Let's STEAM. Elle contient des notes pour l'enseignant, les corrigés et une version à imprimer.

_D'après la fiche [Fabriquer un thérémine](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/i08-theremine) du Wiki@LAB, qui propose aussi un déroulé pour la classe. Projet I-Novmicro #2, adapté de Let's STEAM, licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._
