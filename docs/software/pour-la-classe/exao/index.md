---
title: Expérimenter avec la carte (ExAO)
sidebar_label: ExAO
sidebar_position: 2
description: 'Dix-sept expériences de sciences où la carte STeaMi fait les mesures : laquelle choisir pour une première séance, comment la préparer, et comment passer de la carte à la courbe.'
---

import TOCInline from '@theme/TOCInline';
import { AccueilCartes } from '@site/src/components/AccueilSection';

<!-- cspell:ignore illustree Jacdac jacdac KittenBot SteamCity exao assechement fich meteo periode -->

export const cartes = [
{
titre: 'Temps de réaction',
texte: 'Réagit-on plus vite à un son ou à une lumière ? Et quand un téléphone sonne ?',
image: '/img/software/exao/temps-reaction-vignette.webp',
alt: "Une lampe s'allume et une puce, très concentrée, appuie aussitôt sur un gros bouton rouge",
lien: '/docs/software/pour-la-classe/exao/temps-reaction',
},
{
titre: 'Accélération du corps',
texte: 'Sauter avec la carte contre soi, puis retrouver la poussée, le vol et la réception sur la courbe.',
image: '/img/software/exao/acceleration-corps-vignette.webp',
alt: 'Une puce pendant un saut : elle pousse, vole, puis se reçoit',
lien: '/docs/software/pour-la-classe/exao/acceleration-corps',
},
{
titre: 'Position et temps',
texte: 'Faire rouler une petite voiture devant la carte, et lire sa vitesse sur un graphique.',
image: '/img/software/exao/position-temps-vignette.webp',
alt: "Un chariot s'éloigne le long d'un mètre ruban ; ses positions passées restent dessinées en pâle",
lien: '/docs/software/pour-la-classe/exao/position-temps',
},
{
titre: "Oscillations d'un ressort",
texte: 'Laisser une masse rebondir au bout d’un ressort, et découvrir la raideur de ce ressort.',
image: '/img/software/exao/ressort-vignette.webp',
alt: "Trois ressorts identiques suspendus à une barre : plus la masse accrochée est grosse, plus le ressort s'allonge",
lien: '/docs/software/pour-la-classe/exao/ressort',
},
{
titre: "Période d'un pendule",
texte: 'Fil plus long ou masse plus lourde : chercher ce qui ralentit le balancement.',
image: '/img/software/exao/pendule-vignette.webp',
alt: "Une puce vient de lâcher la bille d'un pendule ; une autre suit des yeux son aller-retour",
lien: '/docs/software/pour-la-classe/exao/pendule',
},
{
titre: "Vitesse d'une éolienne",
texte: 'Compter les tours par minute, puis rapprocher ou éloigner le ventilateur.',
image: '/img/software/exao/eolienne-tours-vignette.webp',
alt: 'Une puce tient un ventilateur qui souffle sur une petite éolienne ; une autre, penchée dans le vent, regarde tourner les pales',
lien: '/docs/software/pour-la-classe/exao/eolienne-tours',
},
{
titre: "Puissance d'une éolienne",
texte: 'Faire soulever une masse par le vent, et calculer la puissance obtenue.',
image: '/img/software/exao/eolienne-levage-vignette.webp',
alt: "Le vent fait tourner un petit moulin posé au bord d'une table ; son axe enroule un fil et une bille monte",
lien: '/docs/software/pour-la-classe/exao/eolienne-levage',
},
{
titre: 'Ensoleillement',
texte: 'Laisser la carte près d’une fenêtre du matin au soir, et repérer les nuages sur la courbe.',
image: '/img/software/exao/ensoleillement-vignette.webp',
alt: "Deux puces assises au bord d'une fenêtre regardent la course du soleil dans le ciel, du matin au soir ; un nuage passe",
lien: '/docs/software/pour-la-classe/exao/ensoleillement',
},
{
titre: "Isolation d'une maison",
texte: 'Une boîte à chaussures, une bouteille d’eau tiède : quel isolant garde le mieux la chaleur ?',
image: '/img/software/exao/isolation-maquette-vignette.webp',
alt: 'Deux maisons en carton dans le froid : la première, nue, laisse partir beaucoup de chaleur ; la seconde, en pull et en bonnet, presque pas',
lien: '/docs/software/pour-la-classe/exao/isolation-maquette',
},
{
titre: 'Station météo',
texte: 'Laisser la carte à la fenêtre plusieurs jours, et chercher si la pression annonçait la pluie.',
image: '/img/software/exao/station-meteo-vignette.webp',
alt: "Du soleil à la pluie : entre les deux, une puce prend des notes à côté d'un baromètre à aiguille",
lien: '/docs/software/pour-la-classe/exao/station-meteo',
},
{
titre: 'Panneau orienté',
texte: 'Un panneau en carton se tourne vers la lampe. Reçoit-il beaucoup plus de lumière qu’un panneau immobile ?',
image: '/img/software/exao/panneau-oriente-vignette.webp',
alt: "Une puce tourne un panneau solaire vers la lampe qui l'éclaire",
lien: '/docs/software/pour-la-classe/exao/panneau-oriente',
},
{
titre: "Assèchement d'un sol",
texte: "Suivre un pot de terre pendant plusieurs jours : un ventilateur le fait-il sécher beaucoup plus vite ?",
image: '/img/software/exao/assechement-sol-vignette.webp',
alt: "Deux pots de terre : l'un est encore humide ; l'autre, devant un ventilateur, est sec et craquelé",
lien: '/docs/software/pour-la-classe/exao/assechement-sol',
},
{
titre: 'Arrosage automatique',
texte: "Une sonde dans la terre, une petite pompe : arroser une plante sans la noyer, et découvrir pourquoi il faut attendre.",
image: '/img/software/exao/arrosage-vignette.webp',
alt: "Deux plantes en pot : l'une reçoit quelques gouttes et se porte bien, l'autre est noyée",
lien: '/docs/software/pour-la-classe/exao/arrosage',
},
{
titre: 'Lumière et distance',
texte: "S'éloigner d'une lampe et découvrir que, deux fois plus loin, on reçoit quatre fois moins de lumière.",
image: '/img/software/exao/inverse-carre-vignette.webp',
alt: "Près de la lampe, une puce est éblouie ; loin d'elle, une autre plisse les yeux pour lire dans la pénombre",
lien: '/docs/software/pour-la-classe/exao/inverse-carre',
},
{
titre: 'Niveau sonore',
texte: "Poser la carte dans la classe, à la cantine ou au CDI, et comparer les décibels à ce que chacun a ressenti.",
image: '/img/software/exao/niveau-sonore-vignette.webp',
alt: 'Deux puces tapent sur des casseroles ; à côté, des barres de plus en plus hautes',
lien: '/docs/software/pour-la-classe/exao/niveau-sonore',
},
{
titre: 'Confort des pièces',
texte: 'Une carte par salle, un jour et une nuit : la température et l’humidité varient-elles moins quand on aère ?',
image: '/img/software/exao/confort-pieces-vignette.webp',
alt: "Deux salles de classe : fenêtre ouverte, une puce garde son écharpe ; fenêtre fermée, une autre s'évente dans l'air lourd",
lien: '/docs/software/pour-la-classe/exao/confort-pieces',
},
{
titre: 'Chambre la nuit',
texte: 'Bruit, lumière et température : ce qui se passe dans une chambre pendant que tout le monde dort.',
image: '/img/software/exao/chambre-nuit-vignette.webp',
alt: 'Une puce dort ; par la fenêtre, un camion passe dans la nuit, phares allumés',
lien: '/docs/software/pour-la-classe/exao/chambre-nuit',
},
];

# Expérimenter avec la carte (ExAO)

![Trois puces au laboratoire : l'une arrose une plante, l'autre lâche un pendule, la troisième regarde une courbe](/img/software/exao/index-banniere.webp)

Une masse se balance au bout d'un fil. À chaque passage, le nombre affiché par la carte augmente de un. Au bout de vingt et un passages, la réponse tombe : un aller-retour dure 1,421 seconde. Personne n'a touché à un chronomètre.

<video src="/img/software/exao/pendule-video.webm" poster="/img/software/exao/pendule-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo : à droite, une masse se balance au-dessus d'un capteur ; à gauche, l'écran de la carte compte ses passages de 1 à 21, puis affiche une période de 1,421 seconde"></video>

_Le vrai programme de la carte, avec un pendule simulé. Le milieu est accéléré trois fois._

C'est cela, l'**ExAO**, ou expérimentation assistée par ordinateur : un capteur fait la mesure, et la classe garde son temps pour le reste. Parier sur le résultat, soigner le montage, recommencer, comparer, discuter.

La mesure ne reste pas sur l'écran. La carte la range dans un fichier, qui s'ouvre ensuite dans un tableur. En fin de séance, chaque groupe peut tracer sa propre courbe :

[![Cinq étapes : une masse se balance ; la carte affiche 1.421 seconde ; le fichier PENDULE.CSV garde une ligne par essai ; le tableur ouvre ce fichier ; la courbe montre la période selon la longueur du fil](/img/diagrams/exao-accueil-chaine.svg)](pathname:///img/diagrams/exao-accueil-chaine.svg)

Pas besoin de savoir programmer : les dix-sept programmes sont déjà écrits, et un bouton, sur la page de l'activité, les envoie à la carte. Cinq relevés longs passent par un éditeur en ligne : la station météo, l'assèchement d'un sol, le niveau sonore, le confort des pièces et la chambre la nuit. Leurs pages montrent comment faire.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

:::note Des fiches à essayer avant la classe

Les mesures données en exemple dans les fiches sont **simulées** : chaque page le dit, et propose les fichiers à télécharger. Elles servent à préparer la séance ou à s'exercer au tableur, pas à connaître le résultat d'une vraie expérience.

Les programmes des activités avec la carte seule ou le kit A ont démarré sur une vraie carte, mais les expériences n'ont pas encore été faites en entier. Ceux du kit B n'ont tourné qu'avec des modules imités, et ceux du Climate Action Kit seulement en simulation, sauf « Assèchement d'un sol », qui a démarré sur une vraie carte. Les trois relevés longs « Niveau sonore », « Confort des pièces » et « Chambre la nuit » ont été essayés sur une vraie carte, mais pas encore avec une classe. Le début de chaque fiche le précise.

:::

## Par où commencer

Pour une première séance, choisir **[Temps de réaction](./temps-reaction.md)**. La carte donne un signal, l'élève appuie le plus vite possible, et son temps s'affiche.

<video src="/img/software/exao/temps-reaction-video.webm" poster="/img/software/exao/temps-reaction-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo : la LED de la carte s'allume, un doigt appuie sur le bouton A, et l'écran affiche le temps de réaction en millisecondes ; après cinq essais, il affiche la moyenne"></video>

_Le vrai programme, avec des temps de réaction simulés._

Quatre raisons de commencer par là :

- **Rien à construire.** La carte suffit : elle donne le signal et mesure le temps.
- **Un résultat tout de suite.** Une série de cinq essais dure une trentaine de secondes. En cas d'erreur, il suffit de recommencer.
- **Des nombres à soi.** Chaque élève mesure son propre temps. Il retrouve rarement deux fois la même valeur, et la question « pourquoi faire une moyenne ? » vient d'elle-même.
- **Une bonne répétition.** Démarrer, enregistrer, récupérer le fichier, l'ouvrir dans le tableur : les mêmes gestes servent ensuite dans toutes les autres activités.

Pour la deuxième séance, [Position et temps](./position-temps.md) se fait aussi avec la carte seule, plus une petite voiture. Avec un petit capteur d'aimant à brancher, [Période d'un pendule](./pendule.md) demande peu de matériel et donne une belle courbe.

## Choisir une activité

<AccueilCartes cartes={cartes} illustree />

### Avec la carte seule

| Activité                                         | Niveau                               | Durée                                                                         | À prévoir                                                               |
| ------------------------------------------------ | ------------------------------------ | ----------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| [Temps de réaction](./temps-reaction.md)         | collège, lycée                       | 1 h                                                                           | de quoi distraire : téléphone, conversation                             |
| [Accélération du corps](./acceleration-corps.md) | fin de collège, lycée                | 1 h                                                                           | une batterie, pour sauter sans câble ; une ceinture élastique est utile |
| [Position et temps](./position-temps.md)         | collège, lycée                       | 1 h                                                                           | une petite voiture ou un chariot, un carton clair, un mètre ruban       |
| [Oscillations d'un ressort](./ressort.md)        | lycée ; au collège, sans les calculs | 1 h 30                                                                        | un ressort souple, des masses à crochet, un support, un carton clair    |
| [Niveau sonore](./niveau-sonore.md)              | collège, lycée                       | 30 min de préparation, 1 h, une journée de relevé ou cinq lieux, puis 1 h     | un chargeur USB ; une batterie pour changer de lieu                     |
| [Confort des pièces](./confort-pieces.md)        | collège, lycée                       | une séance, 1 h 30 de réglage, un jour et une nuit de relevé, puis une séance | **deux cartes**, deux chargeurs USB, un thermomètre                     |

### Avec un module du kit Jacdac A

Un **module Jacdac** est un petit appareil, le plus souvent un capteur, qui se branche à la carte par un câble, sans rien souder. Ceux de ces activités viennent de trois kits : les kits A et B de KittenBot, et le Climate Action Kit de Forward Education. Le **kit A** contient les modules des cinq activités suivantes.

| Activité                                         | Niveau                | Durée                                   | Module                            | À prévoir                                                                                            |
| ------------------------------------------------ | --------------------- | --------------------------------------- | --------------------------------- | ---------------------------------------------------------------------------------------------------- |
| [Période d'un pendule](./pendule.md)             | collège, lycée        | 1 h 30                                  | Magnet Sensor (capteur d'aimant)  | un aimant, du fil, des masses, un support                                                            |
| [Vitesse d'une éolienne](./eolienne-tours.md)    | collège, lycée        | 1 h                                     | Magnet Sensor                     | un aimant, une petite éolienne déjà construite, un ventilateur                                       |
| [Puissance d'une éolienne](./eolienne-levage.md) | fin de collège, lycée | 1 h 30                                  | Magnet Sensor                     | un aimant, une éolienne qui enroule un fil, une masse, un ventilateur                                |
| [Ensoleillement](./ensoleillement.md)            | collège, lycée        | 30 min, une journée de relevé, puis 1 h | Light Sensor (capteur de lumière) | une fenêtre, un chargeur USB, de l'adhésif                                                           |
| [Chambre la nuit](./chambre-nuit.md)             | collège, lycée        | 1 h, une nuit de relevé, puis 1 h       | Light Sensor                      | un chargeur USB, un carton rigide, un thermomètre, une lampe de poche ; l'accord écrit de la famille |

### Avec des modules du kit Jacdac B

Le **kit B** contient d'autres modules. Trois servent ici : **Env Sensor** mesure la température et l'humidité de l'air, **Servo** commande un petit moteur, et **Power**, avec son chargeur, lui donne assez de courant. Pour l'isolation et la station météo, un seul Env Sensor suffit.

| Activité                                          | Niveau         | Durée                                           | Modules                                                        | À prévoir                                                                                      |
| ------------------------------------------------- | -------------- | ----------------------------------------------- | -------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| [Isolation d'une maison](./isolation-maquette.md) | collège, lycée | 2 h, puis 1 h                                   | Env Sensor ; un second est pratique                            | une boîte à chaussures, une bouteille d'un litre, de l'eau tiède, un thermomètre, des isolants |
| [Station météo](./station-meteo.md)               | collège, lycée | 1 h 30, au moins deux jours de relevé, puis 1 h | Env Sensor ; en option, Magnet Sensor et Light Sensor du kit A | une fenêtre à l'ombre, un chargeur USB, un gobelet blanc, de la ficelle, de la mousse          |
| [Panneau orienté](./panneau-oriente.md)           | collège, lycée | 2 h                                             | Servo et Power, plus deux Light Sensor, donc **deux kits A**   | un petit servomoteur, du carton, une lampe de bureau à LED facile à déplacer                   |

Le panneau orienté demande beaucoup de modules : un seul montage suffit pour toute la classe.

### Avec le Climate Action Kit

Deux modules de ce kit servent ici : **Moisture Sensor**, une sonde à planter dans la terre, et **Solar Sensor**, un capteur de lumière. Ils se branchent directement à la carte. Ne pas y brancher le Breakout Board du kit, qui a sa propre batterie.

| Activité                                     | Niveau         | Durée                                                               | Modules                                                                       | À prévoir                                                                                                                                |
| -------------------------------------------- | -------------- | ------------------------------------------------------------------- | ----------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| [Assèchement d'un sol](./assechement-sol.md) | collège, lycée | 1 h, trois à cinq jours de relevé par essai (deux essais), puis 1 h | Moisture Sensor                                                               | un pot percé et sa soucoupe, de la terre séchée à l'avance, une balance précise à 1 g, un chargeur USB, un petit ventilateur             |
| [Arrosage automatique](./arrosage.md)        | collège, lycée | 2 h 30                                                              | Moisture Sensor, plus Relay (relais) et Power avec son chargeur, du **kit B** | une petite pompe de 5 V et son tuyau, une diode, un boîtier de trois piles AA à interrupteur, une plante en pot, un bac, un verre gradué |
| [Lumière et distance](./inverse-carre.md)    | collège, lycée | 1 h 30                                                              | Solar Sensor                                                                  | une petite lampe à LED, un carton clair de 50 cm, une boîte pour surélever la carte, une salle à assombrir                               |

Pour l'arrosage aussi, un seul montage suffit pour toute la classe. Il réunit de l'eau et de l'électricité : lire d'abord les [précautions](./arrosage.md) de sa page.

Les durées et les niveaux sont indicatifs. La page de chaque activité donne la liste complète du matériel.

## Avant la séance

Chaque groupe a besoin d'une carte STeaMi, d'un câble USB et d'un ordinateur avec Chrome ou Edge et un tableur. Attention au câble : certains ne servent qu'à charger et ne transportent pas les données.

La veille, passer **chaque carte** par cet essai, avec une connexion à Internet :

1. **Brancher la carte** à l'ordinateur, avec ses modules Jacdac s'il y en a.
2. **Ouvrir la page de l'activité** et cliquer sur **Essayer sur la carte**.
3. **Cliquer sur Lancer quand même.** La page demande cet accord parce que le programme va écrire dans le fichier de mesures de la carte.
4. **Choisir la carte** dans la fenêtre du navigateur, la première fois. Le [premier essai pas à pas](../../micropython/demarrer/premier-essai.md) montre chaque écran.
5. **Accepter la mise à jour** si la page propose d'installer MicroPython, le logiciel qui permet à la carte de lire les programmes. Elle est importante : avec une version trop ancienne, effacer les mesures peut empêcher les capteurs de répondre. Elle efface aussi les programmes enregistrés sur la carte : copier d'abord ceux à garder.
6. **Faire une mesure**, juste pour voir. Elle reste dans le fichier : l'[effacer](#les-gestes-communs) avant la séance. Pour l'arrosage, garder la pompe coupée et suivre le [premier essai](./arrosage.md#premier-essai) de sa page.

Pour les cinq relevés longs, les étapes 2 à 5 changent : suivre l'envoi du programme sur la page de [la station météo](./station-meteo.md#envoyer-le-programme), de [l'assèchement](./assechement-sol.md#envoyer-le-programme), du [niveau sonore](./niveau-sonore.md#installer), du [confort des pièces](./confort-pieces.md#preparer) ou de la [chambre](./chambre-nuit.md#preparer).

Pour une activité avec un module Jacdac, ce premier lancement installe aussi `jacdac`, la bibliothèque qui permet à la carte de parler aux modules. Elle reste ensuite sur la carte.

Sans Chrome ni Edge, d'autres chemins existent : [installer MicroPython à la main](../../micropython/demarrer/installation.md#méthode-2--glisser-déposer), [installer la bibliothèque `jacdac`](../../micropython/parcours/jacdac/index.md#installer), puis [lancer le programme avec un autre outil](../../micropython/outils/steami-python/sans-chrome.md).

### Sans carte : préparer la séance dans le simulateur {#simulateur}

Pas de carte sous la main ? Tous les programmes ExAO fonctionnent aussi dans le [simulateur](../../micropython/outils/steami-python/simulateur/index.md) de STeaMi Python : une carte dessinée, avec son écran, ses boutons et son fichier de mesures. De quoi découvrir les gestes, montrer l'écran à la classe ou obtenir un premier fichier pour le tableur.

1. **Ouvrir le programme** avec le lien donné au début du « Premier essai » de chaque fiche, puis cliquer sur **Ouvrir dans un nouveau projet**.
2. **Choisir Simulateur**, à côté du bouton **Essayer**, puis cliquer sur **Essayer**. Les modules Jacdac du programme sont déjà branchés.
3. **Cliquer sur le bouton A** de la carte dessinée pour démarrer la mesure.
4. **Faire varier la mesure** dans l'onglet **Capteurs** : un curseur règle la distance, la température, la lumière ou la force de l'aimant ; un bouton secoue la carte ou la fait tomber.
5. **Récupérer le fichier** dans l'onglet **Stockage**, avec le bouton **Télécharger**.

Le temps s'y écoule comme sur la carte. Pour un relevé long, remplacer par exemple `PERIODE_S = 600` par `PERIODE_S = 10` au début de `main.py` : une ligne s'ajoute alors toutes les 10 secondes.

Le simulateur montre comment se sert le programme, pas ce que donne l'expérience : ses mesures sont celles des curseurs. Il ne remplace pas l'essai de chaque carte et de chaque module, la veille.

## Les gestes communs

Tous les programmes se commandent de la même façon : **A** pour démarrer, **B** pour effacer.

[![À gauche, la carte vue de face : le bouton A démarre, le bouton B juste en dessous efface s'il est tenu au démarrage. À droite, quatre gestes : cliquer sur Essayer sur la carte, tenir B, cliquer sur Lancer quand même, lâcher B au message Effacement](/img/diagrams/exao-accueil-gestes.svg)](pathname:///img/diagrams/exao-accueil-gestes.svg)

**Le bouton A démarre la mesure.** Un deuxième appui l'arrête, la met en pause ou ne fait rien, selon l'activité. L'écran rappelle le plus souvent ce que fait le bouton, par exemple « A : arrêter ».

**Le bouton B, tenu pendant que le programme démarre, efface le fichier de mesures.** C'est le geste à faire quand un nouveau groupe prend la carte, une fois les anciennes mesures copiées. Le lâcher seulement quand l'écran affiche « Effacement ».

Pendant l'expérience, B n'efface rien. Dans « Isolation d'une maison » et « Panneau orienté », il échange deux capteurs, quand aucune série n'est en cours. Dans « Lumière et distance », il mesure la lumière de la pièce, lampe éteinte. Dans « Niveau sonore », il passe au lieu suivant, et dans « Chambre la nuit », il rallume la page.

:::tip La toute première fois, ne pas tenir B

Le navigateur peut demander de choisir la carte, ou proposer d'installer MicroPython. Laisser passer ces fenêtres, puis relancer le programme en tenant B.

:::

Deux autres façons de démarrer demandent le même geste :

- **Depuis l'éditeur en ligne STeaMi Python**, utile pour changer un réglage du programme : choisir **Carte** à côté du bouton, tenir **B**, puis cliquer sur **Essayer**. Le bouton de la page du wiki, lui, relance toujours le programme d'origine.
- **Avec un programme enregistré sur la carte** : tenir **B** et appuyer brièvement sur **Reset**, le petit bouton au dos de la carte.

## Avec Arduino {#arduino}

Chaque activité existe aussi en Arduino. Le croquis se trouve en bas de sa page, sous le titre « Avec Arduino ». Pour la classe, le choix du langage ne change presque rien : les boutons, l'écran et le fichier de mesures sont les mêmes. Un relevé commencé dans un langage devrait pouvoir se continuer dans l'autre ; cela n'a pas encore été essayé sur une carte. Seul le dernier chiffre d'une mesure diffère parfois, à cause de l'arrondi.

Pour essayer un croquis, déplier son bloc, cliquer sur **Essayer sur la carte**, puis sur **Lancer quand même**. L'arrosage fait exception : il commande une pompe, et [sa page](./arrosage.md#arduino) donne les précautions à prendre.

Trois choses changent :

- **Le croquis reste sur la carte.** Il redémarre avec elle, sans rien enregistrer de plus. C'est pratique pour les relevés longs, qui se lancent alors depuis leur page, sans passer par l'éditeur en ligne.
- **Il remplace MicroPython** et les programmes enregistrés sur la carte : copier d'abord ceux à garder. Le fichier de mesures, lui, reste en place ; mieux vaut tout de même le [copier](#recuperer-les-mesures) avant. Pour revenir en arrière, lancer une activité en MicroPython et accepter de réinstaller le logiciel.
- **Rien d'autre à installer.** Le croquis contient déjà de quoi parler aux modules Jacdac.

### Changer un réglage {#arduino-reglages}

Le bouton envoie toujours le croquis d'origine. Pour changer une durée ou corriger la température :

1. Ouvrir le **dossier du croquis**, dont le lien est au bas de chaque page, et copier **tous ses fichiers** : le fichier `.ino` seul ne suffit pas.
2. Ouvrir ce dossier dans [l'Arduino IDE](../../arduino/demarrer/installation.md), ou en reprendre les fichiers dans un [Codespace](../../arduino/outils/codespace/index.md).
3. Changer la valeur au début du croquis, puis le téléverser. Les réglages portent le même nom qu'en MicroPython.

## Récupérer les mesures {#recuperer-les-mesures}

Il y a deux façons de faire : depuis la page de l'activité, tant que la carte y est reliée, ou depuis le fichier de la carte.

### Depuis la page de l'activité {#mesures-de-la-page}

Pour un programme MicroPython lancé avec **Essayer sur la carte**, les mesures s'affichent sous le programme. Cliquer sur **Courbes** pour les voir en graphique, puis sur **Télécharger (CSV)** : il n'y a rien à débrancher. Le fichier contient les mesures reçues depuis le lancement, avec des virgules décimales et une première colonne `temps (s)`.

Le faire avant de quitter ou de recharger la page, qui n'en garde rien.

### Depuis le fichier de la carte {#mesures-de-la-carte}

C'est la façon de faire quand la carte a mesuré seule, loin de l'ordinateur, ou avec un croquis Arduino.

Pendant l'expérience, la carte écrit dans son fichier, mais l'ordinateur ne voit pas les nouvelles lignes. Pour qu'il relise le fichier, il faut éteindre complètement la carte, puis la rebrancher.

[![Quatre étapes : débrancher le câble USB et la batterie, dont la prise est au dos ; rebrancher le câble USB, le lecteur STEAMI apparaît ; copier PENDULE.CSV et lui donner le nom du groupe ; ouvrir la copie dans le tableur](/img/diagrams/exao-accueil-recuperer.svg)](pathname:///img/diagrams/exao-accueil-recuperer.svg)

1. **Attendre la fin de l'enregistrement.** Pour une longue série, l'écran indique où il en est. Si la carte note des mesures en continu, comme pour l'isolation, la météo, l'ensoleillement, l'assèchement, l'arrosage, le niveau sonore, le confort des pièces ou la chambre, appuyer d'abord sur **A** pour l'arrêter. Pour l'arrosage, couper ensuite l'interrupteur de la pompe.
2. **Débrancher le câble USB, et la batterie** s'il y en a une. Tant que la batterie est branchée, la carte reste allumée. Le bouton Reset ne suffit pas non plus.
3. **Rebrancher le câble USB** et ouvrir le lecteur **STEAMI**, qui apparaît comme une clé USB.
4. **Copier le fichier `.CSV`** sur l'ordinateur. Son nom rappelle l'activité : `PENDULE.CSV`, `ISOLE.CSV`, `METEO.CSV`… Donner à la copie le nom du groupe, sinon tous les fichiers de la classe se ressemblent.

Pour reprendre les mesures, cliquer de nouveau sur **Essayer sur la carte** : lancé de cette façon, le programme disparaît quand la carte s'éteint. Pour qu'il démarre seul à chaque branchement, l'enregistrer avec le bouton [Envoyer de STeaMi Python](../../micropython/outils/steami-python/carte.md#envoyer-sur-la-carte).

Un programme enregistré, comme ceux des cinq relevés longs, redémarre dès que la carte est rebranchée. Ces cinq-là attendent 30 secondes avant de reprendre leur relevé : appuyer sur **A** pendant ce temps les en empêche.

:::warning Un seul fichier sur la carte

La carte ne garde qu'un fichier de mesures à la fois, commun à toutes les activités. Copier les mesures **avant** de changer d'activité ou de prêter la carte. Supprimer le fichier dans le lecteur **STEAMI** l'efface aussi de la carte.

:::

Sans effacement, les nouvelles mesures s'ajoutent à la suite des anciennes, après une ligne vide. Un fichier peut donc contenir plusieurs séries : cinq à sept pour un saut, un ressort ou l'isolation, des centaines d'essais pour le temps de réaction ou le pendule. L'effacer dès que ses mesures sont copiées évite de mélanger deux groupes.

## Ouvrir le fichier dans un tableur

Le fichier est un simple texte, au format **CSV**. Voici, avec des mesures simulées, le début de celui d'un groupe qui étudie le pendule :

```text
essai;passages;periode_s
1;21;2.009
2;21;2.010
3;21;1.741
```

La première ligne donne le nom des colonnes, avec l'unité à la fin : `periode_s` est une période en secondes. Ensuite, chaque ligne est un essai. Au premier, la carte a compté 21 passages et trouvé 2,009 s.

Un détail piège beaucoup de classes : la carte écrit les nombres avec un **point**, `2.009`. Un tableur réglé en français attend une virgule. Il prend alors `2.009` pour un mot : impossible de le tracer ou d'en faire la moyenne. La solution se trouve dans la fenêtre d'import.

### Avec LibreOffice Calc

Ouvrir la copie du fichier avec Calc. Cette fenêtre s'affiche :

[![Schéma de la fenêtre Import de texte. Un : Locale, Anglais (États-Unis d'Amérique). Deux : séparateur Point-virgule. Trois : l'aperçu montre trois colonnes, essai, passages et periode_s. Quatre : OK](/img/diagrams/exao-accueil-import.svg)](pathname:///img/diagrams/exao-accueil-import.svg)

_Un schéma, et non une capture : la disposition change un peu d'une version à l'autre. La ligne « Locale » s'appelle parfois « Langue », et le choix « Anglais (USA) »._

Une fois le fichier ouvert, les nombres s'affichent avec une virgule, à droite de leur case. S'ils sont collés à gauche avec un point, ce sont encore des mots : fermer le fichier et refaire l'import.

### Avec un autre tableur

1. Ouvrir la copie dans un éditeur de texte, comme le Bloc-notes.
2. Remplacer tous les points par des virgules, avec la commande **Remplacer**.
3. Enregistrer, puis ouvrir le fichier dans le tableur.

### Tracer la courbe

Reprenons le pendule. Le groupe a changé la longueur du fil tous les deux essais. La carte ne la connaît pas : il la tape en colonne D. Puis il calcule en colonne E le carré de la période : `=C2*C2` en E2, à recopier vers le bas. Ce carré se révèle proportionnel à la longueur, car les points s'alignent avec le zéro.

[![Schéma. À gauche, la feuille de calcul : essai, passages et période viennent de la carte ; la longueur est tapée en colonne D ; la période au carré est calculée en colonne E. À droite, les points de E selon D s'alignent. Mesures simulées](/img/diagrams/exao-accueil-nuage.svg)](pathname:///img/diagrams/exao-accueil-nuage.svg)

_Un schéma, et non une capture, avec les mêmes mesures simulées. Dans Calc, le graphique se pose sur la feuille._

1. Sélectionner les deux colonnes à tracer, ici D et E. Celle de gauche donne l'axe horizontal.
2. Insérer un diagramme : **Insertion**, puis **Diagramme**.
3. Choisir le type **XY (dispersion)**. C'est le nom du **nuage de points** dans Calc.

Pourquoi pas une « courbe » ou une « ligne » ? Ces types de graphiques placent les mesures à intervalles égaux, comme des noms sur une liste. Le nuage de points place chacune à sa vraie valeur : 0,25 m est deux fois plus près de zéro que 0,50 m.

## Si l'écran affiche un message

Chaque page d'activité explique ses propres messages. Ceux-ci, qui concernent le fichier, sont les mêmes partout :

| Ce que montre l'écran                         | Ce qui se passe                                                   | Que faire                                                                                                                                 |
| --------------------------------------------- | ----------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| « Autre fichier »                             | La carte garde les mesures d'une autre activité                   | Les [copier](#recuperer-les-mesures) si elles servent, et relancer. Puis **B** pour les effacer, ou **A** pour continuer sans enregistrer |
| « Fichier plein »                             | Il n'y a plus de place pour de nouvelles mesures                  | [Copier](#recuperer-les-mesures) le fichier, puis relancer en tenant **B**                                                                |
| « Pas de disque »                             | La carte n'arrive pas à utiliser son fichier                      | Débrancher l'USB et la batterie, rebrancher, relancer                                                                                     |
| « sans fichier », « sans fich. »              | La mesure est bonne et s'affiche, mais elle n'est pas enregistrée | La noter à la main, ou relancer le programme                                                                                              |
| L'enregistrement est plus long à chaque série | Le logiciel de la prise USB de la carte, DAPLink, est ancien      | [Mettre à jour DAPLink](../../preparer/mettre-a-jour-daplink.md) avant la prochaine séance, ou effacer le fichier plus souvent            |

## Voir aussi

- [Collecter des données](../../micropython/apprendre/mesurer/collecter-donnees.md) : un premier relevé de température, pour comprendre comment un programme enregistre ses mesures.
- [Modules Jacdac](../../micropython/parcours/jacdac/index.md) : brancher les modules et découvrir les autres.
- [Pour la classe](../index.md) : les autres activités, et la préparation d'une série de cartes.

_Sauf « Position et temps », « Oscillations d'un ressort », « Lumière et distance » et les trois activités SteamCity citées plus loin, ces activités sont adaptées des fiches [The Dexter Lab](https://wiki.labaixbidouille.com/ressources/thedexterlab) (Erasmus+) du Wiki@LAB, licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr). « Niveau sonore », « Confort des pièces » et « Chambre la nuit » viennent des fiches du projet SteamCity (Erasmus+), sous la même licence. « Isolation d'une maison » et « Station météo » reprennent aussi des fiches de SteamCity. « Lumière et distance » est une activité nouvelle, qui prolonge une fiche de The Dexter Lab. Chaque page concernée renvoie à ses fiches d'origine._
