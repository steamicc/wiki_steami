---
title: Texte défilant
sidebar_position: 8
---

# Texte défilant

`scroll(texte, delay_ms=80, color=None)` fait défiler une ligne de texte de la droite vers la gauche, sur les lignes du milieu de l'écran, comme `display.scroll()` de la micro:bit. L'appel bloque jusqu'à ce que le dernier caractère ait quitté l'écran. Le texte avance de 2 pixels par image, une image durant `delay_ms` millisecondes, et prend le blanc par défaut. Seules les lignes de la bande du texte sont envoyées à l'écran et laissées noires à la fin, le reste de l'image est conservé : mieux vaut un fond noir. L'exemple [scroll_text.py](../../../reference/exemples/steami-board/ecran/texte-defilant.md) fait défiler un texte, puis un second, plus rapide et en vert.
