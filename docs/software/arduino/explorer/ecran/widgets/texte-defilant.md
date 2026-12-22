---
title: Texte défilant
sidebar_position: 8
---

# Texte défilant

`scroll(texte, délaiMs, couleur)` fait défiler une ligne de texte de la droite vers la gauche, sur les lignes du milieu de l'écran, comme `display.scroll()` de la micro:bit, et ne rend la main qu'une fois le dernier caractère sorti. Le texte avance de 2 pixels par image, une image durant 80 ms par défaut, et prend le blanc par défaut. Seules les lignes de la bande du texte sont envoyées à l'écran, le reste de l'image est conservé, ce qui convient à un fond noir.

C'est le même widget que `Screen.scroll()` en MicroPython, où `screen.scroll("x", delay_ms=30, color=C)` s'écrit ici `screen.scroll("x", 30, C)` (voir [De MicroPython à Arduino](../index.md#de-micropython-à-arduino)).

Exemple à essayer : [ScreenScroll](../../../reference/exemples/steami-board/ecran/texte-defilant.md), qui fait défiler deux textes.
