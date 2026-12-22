---
title: Microphone
sidebar_position: 2
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

import TOCInline from '@theme/TOCInline';
import micropython from '@site/micropython.json';

<!-- cspell:ignore dbfs readinto lightsleep -->

# Microphone

Le [microphone IMP34DT05](/docs/hardware/main-components/sensors/imp34dt05), présent sur les trois releases (V1a, V1b et V1c), mesure le son en continu. La classe `Microphone` de la couche `steami` en donne le niveau sonore, la fréquence la plus forte et les échantillons. Le microphone n'est pas sur le bus I²C : il est relié à deux broches du STM32WB55, `MIC_CLK` (PA3) et `MIC_IN` (PA10), et lu par le périphérique SAI1 avec un canal DMA. Un module écrit en C, `_im34dt05`, convertit ce flot en échantillons de 16 bits, 16 000 par seconde, à chaque interruption du DMA (voir [Le driver en bref](../../reference/exemples/imp34dt05.md#le-driver-en-bref) de la page IMP34DT05).

Le module `_im34dt05` est intégré au firmware : si un programme s'arrête sur une classe `Microphone` inconnue, le firmware MicroPython de la carte est trop ancien, et copier les fichiers `.py` de la bibliothèque ne suffit pas. Le bouton **Essayer sur la carte** propose au besoin d'installer la version suivie par le wiki (voir [Premier essai pas à pas](../../demarrer/premier-essai.md)).

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Le niveau sonore

Ce programme vient des exemples de la couche `steami` ([`microphone.py`](../../reference/exemples/steami-board/batterie-son/microphone.md)) : il affiche le niveau sonore cinq fois par seconde.

```python file=.external/micropython-steami-lib/lib/steami/examples/microphone.py

```

Le programme affiche d'abord `Microphone: IMP34DT05`, puis une ligne par fenêtre de 200 ms : le niveau sonore estimé, en dB SPL, et entre parenthèses le plus fort échantillon de la fenêtre. Si le microphone n'envoie aucun son, `begin()` renvoie `False`, le programme affiche `No microphone: no answer`, et la bibliothèque écrit une fois `[STeaMi] Microphone: the IMP34DT05 microphone (PDM, MIC_CLK PA3 / MIC_IN PA10) sent no sound. Check the board or try another one. (E10)`. Les lectures renvoient ensuite `nan`.

Comme les autres classes (voir [Avant de commencer](../../reference/capteurs.md#avant-de-commencer)), créer l'objet ne touche pas à la carte. `begin()`, ou la première lecture, démarre le microphone en 46 ms environ ; il tourne ensuite en continu, jusqu'à `end()`. Tous les objets `Microphone` d'un programme lisent le même flot, celui du pilote partagé (voir [Avec le pilote IMP34DT05](#avec-le-pilote-imp34dt05)). Le <a href={`https://github.com/steamicc/micropython-steami-lib/blob/${micropython.version}/lib/steami/README.md#microphone`}>README de la couche <code>steami</code></a> décrit toute l'API de `Microphone`, en anglais.

Le microphone mesure le niveau sur une **fenêtre** de temps, 100 ms par défaut, réglée à 200 ms dans le programme ci-dessus. Chaque lecture donne la dernière fenêtre terminée :

- `read()` renvoie le niveau estimé en dB SPL, un nombre à virgule, décalage compris (voir [Le décalage et la calibration](#le-décalage-et-la-calibration)) ;
- `dbfs()` renvoie le niveau du signal numérique en dBFS : 0 dBFS correspond au son le plus fort que le microphone peut coder, et la valeur ne descend pas sous −120 ;
- `peak()` renvoie le plus fort échantillon de la fenêtre, en valeur absolue, de 0 à 32 768 ;
- `is_loud()` renvoie `True` quand `read()` dépasse 70 dB SPL ; `is_loud(80)` change ce seuil.

`level_ready()` renvoie `True` quand une fenêtre s'est terminée depuis la dernière lecture du niveau, faite par n'importe quel objet `Microphone`. Elle ne remet pas cet indicateur à zéro : `read()`, `dbfs()`, `peak()` et `is_loud()` le font. Une boucle plus rapide que la fenêtre qui lit sans attendre `level_ready()` obtient deux fois la même fenêtre.

La première lecture après le démarrage attend la fin de la première fenêtre, au plus la durée de la fenêtre plus 20 ms ; les suivantes n'attendent jamais. Sans microphone, ou faute de mémoire (voir [La mémoire et l'arrêt](#la-mémoire-et-larrêt)), `read()` et `dbfs()` renvoient `nan`, `peak()` renvoie 0 et `level_ready()` renvoie `False`.

### Ce que vaut l'estimation

La classe calcule le niveau en dB SPL à partir du niveau en dBFS, avec la sensibilité de la fiche technique (−26 dBFS pour 94 dB SPL) et le [volume](#le-volume) `v` :

```text
dB SPL = dBFS − 20 × log10(2 × v) + 120 + décalage
```

Au volume par défaut, 5, cela donne `dBFS + 100`. La lecture va alors d'environ 30 dB SPL, le bruit propre du microphone, à 100 dB SPL, où le signal numérique sature.

C'est une **estimation**, pas une mesure de sonomètre :

- la sensibilité varie d'un microphone à l'autre : sans [calibration](#le-décalage-et-la-calibration), la valeur absolue peut s'écarter de celle d'un sonomètre ;
- le niveau n'est **pas pondéré** (pondération Z) : un sonomètre réglé en dB(A) atténue les sons graves comme l'oreille, la classe ne le fait pas. Un grondement grave, comme celui d'une ventilation, lit donc plus fort que sur le sonomètre.

Mesuré sur une V1c, sans étalonnage : une pièce calme, ordinateur allumé, lit entre 50 et 53 dB SPL, soit −50 à −47 dBFS au volume par défaut. Le niveau d'une pièce « calme » dépend de ce qui y fonctionne, ici un ordinateur. Toujours sur cette V1c, au-dessus du bruit de fond, les variations du niveau ont suivi celles du microphone d'une webcam à 1 dB près environ. Ces chiffres montrent l'ordre de grandeur et la cohérence des lectures, pas leur exactitude.

Sur une V1c, un étalonnage fait le 2 décembre 2026 a pris pour référence le sonomètre d'un téléphone, réglé en dB(A) et posé à côté du microphone. La source était un bruit blanc filtré en bande de tiers d'octave autour de 1 kHz, joué par un haut-parleur : dans cette bande, la pondération A change le niveau de moins de 1 dB, et les dB(A) du sonomètre se comparent donc aux dB SPL non pondérés de la carte. Avant l'étalonnage, la carte lisait de 86,5 à 86,8 dB SPL pour 82,5 dB(A) au sonomètre : elle surestimait le niveau d'environ 4 dB. Un décalage de −3,95 dB, l'écart entre la référence et la moyenne mesurée pendant l'étalonnage, a été enregistré comme [calibration `mi`](#le-décalage-et-la-calibration). À la vérification, après relecture de la zone de configuration, la carte lisait 82,2 dB SPL pour 82,5 dB(A).

Pour étalonner :

- ne pas prendre de son pur : les réflexions de la pièce font varier son niveau de plusieurs dB d'un point à un autre distant de quelques centimètres, et le sonomètre ne reçoit pas le même niveau que le microphone. Lors de cet étalonnage, un son pur de 1 kHz a donné un écart faux de 9 dB ;
- avec un sonomètre réglé en dB(A), ne pas prendre de bruit large bande, comme un bruit rose : la pondération A en atténue les graves, que la carte compte en entier. Prendre plutôt un bruit limité à une bande autour de 1 kHz ;
- jouer la source nettement au-dessus du bruit de la pièce, d'au moins 15 dB.

### La fenêtre

`set_window(ms)` règle la durée de la fenêtre, de 1 à 4000 ms : une valeur hors de ces bornes est ramenée à la plus proche. `window()` la renvoie. Une longue fenêtre donne un niveau stable ; une courte fenêtre suit les bruits brefs :

- 200 ms pour un sonomètre affiché à l'écran ;
- 10 à 20 ms pour attraper un claquement de mains.

La fenêtre vaut pour le microphone, donc pour tous les objets `Microphone` du programme. La prendre au moins aussi longue que le tour de la boucle : une lecture ne donne que la dernière fenêtre terminée, et celles d'entre deux sont perdues.

Ce programme compte les claquements de mains, avec une fenêtre de 20 ms :

```python file=.external/micropython-steami-sample/examples/microphone/claquements/main.py

```

**Dossier** : <LienSample id="microphone/claquements" />.

Un son compte une seule fois, au moment où le niveau passe au-dessus du seuil. Si la pièce est bruyante, ou si chaque claquement compte double, monter le seuil : `is_loud(80)`. L'exemple [`clap_detector.py`](../../reference/exemples/imp34dt05.md#clapdetector) du pilote compte aussi les claquements, et allume ou éteint la LED bleue.

### Le volume

`set_volume(v)` règle le gain numérique du filtre, égal à `2 × v`, avec `v` de 0 à 6 ; le volume par défaut est 5. Elle renvoie `False` pour une valeur hors de ces bornes, sans rien changer. `volume()` renvoie le volume en cours. Le volume vaut pour le microphone, donc pour tous les objets `Microphone`, et s'applique aussi aux échantillons de [`readinto()`](#les-échantillons).

La formule du niveau tient compte du volume : changer le volume ne change pas, en principe, le niveau estimé, mais déplace la saturation. Dans un lieu très bruyant, par exemple avec un buzzer tout près de la carte, `set_volume(1)` repousse la saturation vers 114 dB SPL, au lieu de 100. Au volume 0, le microphone est muet : `read()` et `frequency()` renvoient `nan`.

### Le décalage et la calibration

Une **calibration** enregistrée dans la zone de configuration du DAPLink, sous la clé `mi`, corrige l'estimation d'après un sonomètre. Elle est appliquée d'elle-même au premier usage du microphone, comme les autres calibrations (voir [Calibration](../../reference/capteurs.md#calibration)), et vaut pour tous les objets `Microphone`. L'outil `calibrate_microphone.py` la mesure et l'enregistre : voir [Calibrer le microphone](../fichiers/calibrations.md#calibrer-le-microphone) et l'exemple [`calibrate_microphone.py`](../../reference/exemples/steami-config/calibrations.md#calibrate_microphone).

`set_offset(-3)` ajoute en plus un décalage, en dB, à chaque `read()` de cet objet, par-dessus la calibration enregistrée ; `offset()` le renvoie. Ce décalage reste en mémoire vive : rien n'est enregistré, et il se perd au redémarrage du programme. `dbfs()` et `peak()` ne tiennent compte d'aucun décalage.

## Afficher le niveau sur l'écran

```python file=.external/micropython-steami-lib/lib/steami_screen/examples/sound_level_demo.py

```

**À l'écran**, sur une V1c :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : Sound level en titre, une jauge en arc de 30 à 100, 62.5 dB au centre, IMP34DT05 en bas](/img/software/micropython/jumelles/microphone-sound-level-demo-v1c.webp)

</Release>
</ReleaseTabs>

L'exemple lit le niveau sur une fenêtre de 200 ms et rafraîchit l'écran cinq fois par seconde : une jauge ronde de 30 à 100 dB SPL, la plage de lecture au volume par défaut, le titre `Sound level`, le niveau en grands chiffres avec une décimale et l'unité `dB`, puis le nom de la puce du microphone en dessous. La jauge devient rouge au-dessus de 85 dB. Le niveau est une estimation sans étalonnage : une pièce calme donne environ 30 à 50 dB, une voix près de la carte 70 dB ou plus. Quand le microphone ne donne aucun son, `read()` renvoie `nan` : la jauge reste vide et l'écran affiche `--`. À l'arrêt du programme (Ctrl+C), l'écran est effacé. L'écran est créé et démarré **avant** le microphone : voir [La mémoire et l'arrêt](#la-mémoire-et-larrêt). Les fonctions de dessin sont décrites sur la page [Écran](../ecran/index.md).

## La fréquence dominante

```python file=.external/micropython-steami-sample/examples/microphone/frequence/main.py

```

**Dossier** : <LienSample id="microphone/frequence" />.

`frequency()` enregistre 512 nouveaux échantillons, soit 32 ms de son, et renvoie leur fréquence la plus forte, en hertz. L'appel bloque le programme 35 ms environ. Il renvoie `nan` sans microphone, au volume 0, ou quand le niveau de ces échantillons, en dB SPL, décalage compris, reste sous 50 dB SPL : `frequency(40)` abaisse ce seuil. Le calcul se fait sur la pile, comme sous Arduino : il n'emprunte plus de mémoire au programme, sauf s'il est appelé très profond, par exemple dans une fonction récursive, où il emprunte environ 5 Ko le temps de l'appel.

Mesuré sur une V1c, sans étalonnage : des sons purs de 500 Hz à 4 kHz ont été reconnus à 0,3 Hz près. Une voix ou un bruit n'a pas de fréquence unique : la valeur saute alors d'une composante à l'autre.

## Les échantillons

`readinto(tampon)` remplit un tableau `array('h')` d'échantillons neufs, des entiers de −32 768 à 32 767, à 16 000 par seconde. Elle jette d'abord les échantillons en attente, puis bloque le temps de remplir le tableau, `len(tampon) / 16` millisecondes, et renvoie le nombre d'échantillons copiés, 0 sans microphone. Un autre type de tableau lève une erreur `TypeError`.

```python file=.external/micropython-steami-sample/examples/microphone/echantillons/main.py

```

**Dossier** : <LienSample id="microphone/echantillons" />.

`array("h", bytes(2 * n))` crée un tableau de `n` échantillons à zéro, chacun sur deux octets : cette écriture est propre à MicroPython. Une seconde de son prend 32 000 octets.

**Enregistrer en mémoire, puis écrire le fichier.** Les échantillons attendent leur lecture dans un anneau de 1024 échantillons, soit 64 ms. Pendant l'écriture d'un fichier, l'effacement d'une page de la flash peut retenir le programme Python plus longtemps : l'anneau déborde et des échantillons se perdent. Enregistrer d'abord le son dans la mémoire vive avec `readinto()`, puis écrire le fichier :

```python run confirm="Écrit le fichier /flash/son.raw (16 000 octets, 0,5 s de son)"
from array import array

from steami import Microphone

micro = Microphone()
son = array("h", bytes(2 * 8000))  # 0,5 s de son, 16 000 octets

micro.readinto(son)  # l'enregistrement d'abord, sans rien écrire
with open("/flash/son.raw", "wb") as fichier:  # puis le fichier
    fichier.write(son)
print("Enregistré dans /flash/son.raw")
```

Ce programme écrit dans la flash de la carte : le bouton **Essayer sur la carte** demande d'abord une confirmation. Le fichier contient les échantillons bruts, 16 bits signés, petit-boutiste, à 16 kHz, sur une voie : un logiciel comme Audacity l'ouvre par **Fichier → Importer → Données brutes**. Les précautions d'écriture dans `/flash` sont données dans [Stockage : Écrire un fichier](../fichiers/flash.md#écrire-un-fichier).

## La mémoire et l'arrêt

Le microphone prend environ **6 900 octets** de mémoire vive : les tampons du DMA, l'anneau des échantillons et le filtre. L'image de l'écran demande au contraire un grand bloc d'un seul tenant, que les tampons du microphone peuvent morceler. Dans un programme qui utilise aussi l'écran, **créer et démarrer l'écran avant le microphone**, comme dans [Afficher le niveau sur l'écran](#afficher-le-niveau-sur-lécran).

Quand les tampons ne tiennent pas en mémoire, `begin()` renvoie `False`, `error()` renvoie `"no memory"`, et la bibliothèque écrit une fois `[STeaMi] Microphone: not enough RAM for the microphone (about 6900 bytes). Create the Screen before the microphone in the program. (E31)`. Les lectures renvoient alors `nan` ou 0, et le `begin()` suivant essaie de nouveau. Un microphone qui n'envoie aucun son donne au contraire le message `E10` (voir plus haut), et n'est pas réessayé.

`end()` arrête le microphone et libère SAI1, son canal DMA et les tampons. L'objet revient à son état de départ : sa lecture suivante redémarre le microphone et reprend sa mémoire. Pour garder la mémoire libre, ne plus lire après `end()`. Pendant l'arrêt, les autres objets `Microphone` lisent `nan`. `Steami.end()` arrête aussi le microphone.

Après `machine.freq()` ou `lightsleep()`, le flot peut s'interrompre : la lecture suivante redémarre une fois le microphone, puis attend sa première fenêtre.

## Avec le pilote IMP34DT05

Le programme de cette section vient des exemples de la bibliothèque (voir [Aller plus loin : les pilotes](../../reference/capteurs.md#aller-plus-loin--les-pilotes)). Le pilote s'appelle `im34dt05`, sans le P, pour des raisons historiques ; sa classe porte le vrai nom du composant, `IMP34DT05`.

```python file=.external/micropython-steami-lib/lib/im34dt05/examples/sound_level.py

```

Le pilote garde ses propres noms : `set_level_window_ms()` pour la fenêtre, `level_db_spl()` pour le niveau en dB SPL, `level()` pour la valeur efficace, le plus fort échantillon, le niveau en dBFS et le niveau en dB SPL d'un coup, `dominant_frequency_hz()` pour la fréquence. Son `readinto(tampon)` ne bloque pas : il copie les échantillons en attente, au plus 1024. `available()` donne le nombre d'échantillons en attente, et `overruns()` celui des échantillons perdus parce que l'anneau était plein. Le <a href={`https://github.com/steamicc/micropython-steami-lib/blob/${micropython.version}/lib/im34dt05/README.md`}>README du pilote</a> décrit toute son API.

La carte n'a qu'un microphone, et le module `_im34dt05` un seul flot : utiliser soit le pilote, soit la classe `Microphone`, pas les deux. Un pilote créé dans le programme, comme dans l'exemple ci-dessus, ne reçoit pas la calibration `mi`. Pour aller plus loin dans un programme qui utilise la classe, prendre plutôt le **pilote partagé** :

```python run
from steami import Steami

pilote = Steami.imp34dt05()  # démarré, calibration appliquée, ou None sans microphone
if pilote is not None:
    print(pilote.available(), "échantillons en attente,", pilote.overruns(), "perdus")
```

`Steami.imp34dt05()` démarre le microphone et lui applique la calibration enregistrée. La calibration y est rangée comme décalage du niveau (`set_level_offset()`) : changer ce décalage change aussi le niveau de tous les objets `Microphone`.

### Autres exemples du pilote

Cinq autres exemples du pilote sont les portages de croquis Arduino de même nom. Comme `sound_level.py`, ils créent leur propre pilote, sans la calibration `mi`, et écrivent leurs messages en anglais :

- [`buzzer_selftest.py`](../../reference/exemples/imp34dt05.md#buzzerselftest) joue trois notes, 2000, 3000 et 4000 Hz, au buzzer et mesure la fréquence que le microphone entend : la console donne `PASS` ou `FAIL` pour chaque note (`FAIL (harmonic xN)` quand il entend une harmonique de la note), puis le bilan `SELF-TEST PASSED` ou `SELF-TEST FAILED` ([BuzzerSelfTest](../../../arduino/reference/exemples/imp34dt05.md#buzzerselftest) en Arduino) ;
- [`clap_detector.py`](../../reference/exemples/imp34dt05.md#clapdetector) allume ou éteint la LED bleue à chaque claquement de mains, et le compte dans la console : `Clap #1`, `Clap #2`… ([ClapDetector](../../../arduino/reference/exemples/imp34dt05.md#clapdetector)) ;
- [`frequency_meter.py`](../../reference/exemples/imp34dt05.md#frequencymeter) sert d'accordeur : environ quatre fois par seconde, la console donne la fréquence dominante, la note la plus proche et l'écart en cents, par exemple `A4 +0 cents`, ou `(too quiet)` quand le son reste sous −50 dBFS ([FrequencyMeter](../../../arduino/reference/exemples/imp34dt05.md#frequencymeter)) ;
- [`voice_activity_detector.py`](../../reference/exemples/imp34dt05.md#voiceactivitydetector) allume la LED verte quand quelqu'un parle près de la carte : la console écrit `Voix` au début de la parole, `Silence (parole de … ms)` à la fin, et deux fois par seconde le niveau, le bruit de fond et le taux de passages par zéro, utiles pour régler les seuils ;
- [`sound_logger.py`](../../reference/exemples/imp34dt05.md#soundlogger) **modifie la carte** : il écrit dans la flash externe du DAPLink, le [fichier du disque USB](../fichiers/disque-usb.md), et **en efface le contenu (le nom reste) si le bouton A est tenu enfoncé au démarrage** (`Bouton A tenu : effacement du fichier...`). Il nomme d'abord le fichier `SOUND.CSV` s'il n'a pas encore de nom, sinon il garde le nom déjà donné ; sans A, il garde aussi le contenu et écrit à la suite. Dans un fichier vide, il écrit d'abord l'en-tête `seconds,leq_db_spl,max_db_spl,peak`, puis, toutes les 10 secondes, une ligne de valeurs : le niveau moyen et le niveau le plus fort de la période, en dB SPL estimés, et le plus fort échantillon. La LED bleue s'allume pendant chaque écriture ; débrancher puis rebrancher la carte pour voir les lignes dans le fichier.

Exemples à essayer sur la carte : [Exemples IMP34DT05](../../reference/exemples/imp34dt05.md).

## Auto-test du buzzer {#buzzer-self-test}

La carte écoute son propre buzzer. Le programme joue 2000, 3000 et 4000 Hz avec `steami.tone()` et, pour chaque son, mesure la fréquence la plus forte entendue par le microphone, placé à côté du buzzer. Un son réussit quand la fréquence mesurée est à 1 % près de celle jouée (`TOLERANCE`). Les sons restent entre 2000 et 4000 Hz, la plage utile du buzzer, un petit transducteur électromagnétique qui résonne vers 3 kHz. Quand la fréquence mesurée est un multiple de celle jouée, le programme dit quelle harmonique il a entendue.

**Matériel** : une carte, V1a, V1b ou V1c.

**Ce qu'on observe** : trois bips, puis un écran OK ou ÉCHEC. La console donne, pour chaque son, la fréquence mesurée, le niveau et le verdict.

![Écran rond de 240 pixels d'une V1c après le test : TEST BUZZER en haut, OK en grands caractères verts, puis 3/3 sons et RESET : refaire en gris](/img/software/micropython/activites/buzzer-self-test-v1c.webp)

Le croquis Arduino passe la tolérance à 2 % : avec le cœur STM32duino, l'horloge du microphone vient de l'oscillateur interne, moins précis que le quartz.

```python file=.external/micropython-steami-sample/examples/activites/buzzer-self-test/main.py

```

**Dossier** : <LienSample id="activites/buzzer-self-test" />.

**En Arduino** : [Auto-test du buzzer](../../../arduino/explorer/son/microphone.md#buzzer-self-test).

## Voir aussi

- La même page [en Arduino](../../../arduino/explorer/son/microphone.md) et [en blocs](../../../blocs/explorer/son/microphone.md).
