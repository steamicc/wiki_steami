---
title: 'Aller plus vite : native et viper'
sidebar_position: 3
description: 'Accélérer un calcul avec native et viper, et mesurer le gain.'
---

<!-- cspell:ignore bytearray blit -->

# Aller plus vite : `native` et `viper`

L'interpréteur exécute le bytecode instruction par instruction. Le firmware de la carte sait aussi compiler une fonction en code machine ARM (Thumb-2) au moment où elle est définie, avec un décorateur :

- `@micropython.native` : la même fonction Python, compilée en code machine. Tout le langage reste permis ; le gain vient de la suppression de la boucle de l'interpréteur ;
- `@micropython.viper` : un code machine plus direct, pour les calculs sur des entiers et les tampons. Les variables entières sont des mots machine de 32 bits, et les annotations `ptr8`, `ptr16` et `ptr32` donnent un accès direct aux octets ou aux mots d'un `bytearray` ;
- `@micropython.asm_thumb` existe aussi, pour écrire une fonction directement en assembleur.

```python file=.external/micropython-steami-sample/examples/avance/duree-boucle/main.py

```

**Dossier** : <LienSample id="avance/duree-boucle" />.

Les trois fonctions donnent 49 995 000 pour `n = 10000` ; les durées s'affichent sur la console. Pour `n = 100000`, la somme (4 999 950 000) dépasse ce que tient un entier de 32 bits : `somme_viper()` renvoie un résultat faux, alors que `somme()` donne le bon.

Le pilote de l'écran de la V1c utilise `viper` pour convertir son image en couleurs : la fonction `_to_rgb565()` de [gc9a01/device.py](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/gc9a01/gc9a01/device.py). Mesurée sur une V1c, la conversion d'une bande de 16 lignes prend 3,6 ms en `viper`, contre 7,1 ms avec la méthode `FrameBuffer.blit()` qu'elle a remplacée (voir le [README de gc9a01](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/gc9a01/README.md#memory)).

À garder en tête :

- le code machine occupe plus de place en RAM que le bytecode : réserver `native` et `viper` aux quelques fonctions qui tournent le plus souvent ;
- en `viper`, un entier sort de la plage de 32 bits sans erreur (il déborde), et un accès par pointeur hors du tampon n'est pas vérifié : il lit ou écrit à côté ;
- la vitesse dépend surtout de ce que fait la boucle : mesurer avant et après avec `time.ticks_us()`, comme ci-dessus. Le microcontrôleur tourne à 64 MHz : `machine.freq()` donne les fréquences de ses horloges.
