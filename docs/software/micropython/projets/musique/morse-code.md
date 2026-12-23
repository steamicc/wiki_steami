---
title: Le décodeur Morse
sidebar_position: 10
description: 'Un appui court, un appui long : la carte écrit la lettre.'
---

<!-- cspell:ignore activites projets relachement -->

# Le décodeur Morse

Écrire un message en **code Morse**, où chaque lettre est une suite de points (signaux brefs) et de traits (signaux longs). Un appui bref sur le bouton droite donne un point, un appui long un trait, et le bouton gauche termine la lettre : la console l'écrit en clair.

**Ce qu'on observe** : la console écrit `Saisie en code Morse` et le mode d'emploi. Un appui bref sur le bouton droite, moins de 0,4 s, ajoute un point, et la console écrit le code en cours, par exemple `Point -> .` au premier appui ; un appui plus long ajoute un trait (`Tiret -> .-`). Le bouton gauche termine la lettre : la console écrit `Lettre : A`, puis le texte décodé jusque-là, `Texte  : A`. Un code qui ne correspond à aucune lettre, ou un appui sur gauche sans code en cours, donne `?`. Le bouton haut ajoute une espace au texte, que la console écrit alors en entier, `Texte  :` suivi du texte ; le bouton bas efface le code en cours (`Symbole en cours effacé`). Seules les 26 lettres A à Z sont connues, pas les chiffres. Par exemple, trois appuis brefs puis gauche donnent S, trois appuis longs puis gauche donnent O. Le texte ne fait que s'allonger : aucun bouton ne l'efface. Boucle sans fin. Si le D-PAD ne répond pas, la console écrit `D-PAD absent :` suivi de la raison, et le programme s'arrête.

```python file=.external/micropython-steami-sample/examples/mcp23009e/morse-code/main.py

```

**Dossier** : <LienSample id="mcp23009e/morse-code" />.

**Comment ça marche** : chaque tour de la boucle principale, toutes les 10 ms, regarde les quatre boutons avec `boutons.is_pressed()`, dans l'ordre droite, gauche, haut, bas, et traite le premier trouvé enfoncé. `attendre_appui_et_relachement()` attend l'appui, note l'heure avec `ticks_ms()`, lit le bouton toutes les 10 ms jusqu'à son relâchement, et renvoie la durée de l'appui, calculée par `ticks_diff()`. Le programme la compare au seuil `APPUI_LONG_MS` (400 ms). La durée n'est connue qu'au relâchement : rien ne signale, pendant l'appui, que le seuil est dépassé. `Buttons` ignore les rebonds pendant 20 ms : la durée est mesurée entre la détection de l'appui et celle du relâchement.

Le code en cours est une chaîne de caractères, `symbole_en_cours`, à laquelle chaque appui sur droite ajoute `.` ou `-`. Le bouton gauche la cherche dans le dictionnaire `TABLE_MORSE`, qui associe chaque code à sa lettre (`get()` rend `?` pour un code absent), ajoute la lettre à `texte_decode`, puis vide le code en cours.

**Dans l'autre sens** : [Envoyer du Morse](/docs/software/micropython/projets/musique/envoyer-du-morse) joue les points et les traits sur le buzzer, un bouton pour chacun.

**En Arduino** : [Le décodeur Morse](/docs/software/arduino/projets/musique/morse-code) fait le même décodage avec d'autres boutons (haut pour les signaux, bas pour terminer la lettre), un seuil de 300 ms et une pause de 50 ms contre les rebonds ; il n'assemble pas de texte.

**Pour comprendre** : [Boutons et D-PAD](/docs/software/micropython/explorer/led-boutons/boutons).
