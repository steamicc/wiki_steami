console.log("Émetteur Morse prêt. A = point, B = tiret.")
forever(function () {
    if (buttons.check(BoardButton.A, ButtonState.WasPressed)) {
        console.write(".")
        music.playTone(440, 100)
    }
    if (buttons.check(BoardButton.B, ButtonState.WasPressed)) {
        console.write("-")
        music.playTone(440, 300)
    }
    pause(20)
})
