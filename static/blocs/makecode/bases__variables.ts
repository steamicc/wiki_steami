let compte = 0
forever(function () {
    if (buttons.check(BoardButton.A, ButtonState.WasPressed)) {
        compte = compte + 1
    }
    if (buttons.check(BoardButton.B, ButtonState.WasPressed)) {
        compte = compte - 1
    }
    if (buttons.check(BoardButton.Menu, ButtonState.WasPressed)) {
        compte = 0
    }
    screen.clear()
    screen.title("Compteur")
    screen.value(compte)
    screen.subtitle("A +1   B -1")
    pause(50)
})
