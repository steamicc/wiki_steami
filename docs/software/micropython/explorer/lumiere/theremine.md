---
title: Un thérémine de lumière
sidebar_position: 4
description: 'La lumière choisit la note : une main au-dessus du capteur la fait descendre.'
---

<!-- cspell:ignore activites projets derniere -->

# Un thérémine de lumière

Ce programme demande une V1a ou une V1b.

**Ce qu'on observe** : le buzzer joue une note qui dépend de la lumière reçue par le capteur, comme un thérémine (un instrument dont on joue sans le toucher, en approchant la main). Plus le capteur reçoit de lumière, plus la note est aiguë : en approchant la main, on lui fait de l'ombre et la note descend. Le capteur complètement couvert, le buzzer se tait. La console écrit un titre, `Thérémine de lumière`, encadré de lignes de signes `=`, puis trois consignes : `Bouger la main au-dessus du capteur.`, `Le couvrir complètement coupe le son.` et `Ctrl-C pour arrêter.`. Ensuite, à chaque changement de note, elle écrit la lumière, le rang de la note et sa fréquence, par exemple `Lumière : 312 | Note : 7 | Fréquence : 330 Hz`, et `Muet` quand le buzzer se tait. **Arrêter** coupe le buzzer et fait écrire `Thérémine arrêté.`.

```python file=.external/micropython-steami-sample/examples/apds9960/light-theremin/main.py

```

**Dossier** : <LienSample id="apds9960/light-theremin" />.

**Comment ça marche** : le programme lit le canal clair avec `ambient_light()` toutes les 20 ms environ, et le transforme en note :

- en dessous de 45 (`LUMIERE_MIN`), le buzzer se tait ;
- de 45 à 569, la plage est découpée en 14 parts égales de 37 ou 38 unités, une par note, de 131 Hz à 784 Hz ;
- à partir de 570 (`LUMIERE_MAX`), la note est la plus aiguë, 880 Hz.

Les notes ne sont pas des fréquences quelconques : elles viennent de la liste `NOTES_PENTATONIQUES`, une gamme pentatonique (do, ré, mi, sol, la) sur trois octaves, de 131 Hz à 880 Hz. Cette gamme n'a pas de demi-tons, ce qui évite les enchaînements dissonants. Les bornes 45 et 570 sont fixées en tête du programme, et son commentaire invite à ajuster `LUMIERE_MAX` à la lumière de la pièce : dans une pièce si éclairée que la valeur dépasse 570 sans la main, la note reste à 880 Hz tant que la main ne fait pas assez d'ombre ; dans une pièce si sombre que la valeur reste sous 45, le buzzer reste muet.

La variable `derniere_freq` garde la note jouée : le programme ne touche au buzzer et n'écrit dans la console que quand la note change. `tone(freq)`, sans durée, fait sonner le buzzer en continu jusqu'au changement suivant, et `no_tone()` le coupe (voir [Buzzer](/docs/software/micropython/explorer/son/buzzer)). Le bloc `try` … `finally` coupe le buzzer même quand le programme est interrompu par Ctrl-C ou par **Arrêter**.

Le programme lit une valeur toutes les 20 ms, mais le capteur ne termine une mesure qu'environ toutes les 103 ms, et `ambient_light()` renvoie la dernière mesure terminée : plusieurs lectures de suite donnent la même valeur, et la note ne peut pas changer plus d'une dizaine de fois par seconde.

La ligne d'une note se termine par un retour au début de la ligne (`end="\r"`) au lieu d'un passage à la ligne. Dans un terminal, comme celui de `mpremote`, chaque nouvelle note réécrit donc la même ligne ; la console du wiki, elle, écrit chaque note sur sa propre ligne.

Le croquis Arduino de la page [Un thérémine de lumière](/docs/software/arduino/explorer/lumiere/theremine) joue les mêmes notes avec les mêmes bornes ; sa console écrit la lumière toutes les 200 ms au plus, même quand la note ne change pas.
