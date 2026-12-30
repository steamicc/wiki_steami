let compte = 0
buttons.onEvent(BoardButton.A, ButtonEvent.Pressed, function () {
    compte += 1
})
buttons.onEvent(BoardButton.B, ButtonEvent.Pressed, function () {
    compte += -1
})
buttons.onEvent(BoardButton.Menu, ButtonEvent.Pressed, function () {
    compte = 0
})
forever(function () {
    screen.clear()
    screen.title("Compteur")
    screen.value(compte)
    screen.subtitle("A +1   B -1")
    pause(50)
})
