function afficher(tempo: number, actif: boolean) {
    screen.clear()
    screen.value(tempo, "bpm")
    if (actif) {
        screen.title("En marche")
        screen.subtitle("A : arrêt")
    } else {
        screen.title("Arrêt")
        screen.subtitle("A : départ")
    }
}
let tempo = 100
let actif = false
let temps = 0
let dernier = control.millis()
afficher(tempo, actif)
forever(function () {
    if (buttons.check(BoardButton.A, ButtonState.WasPressed)) {
        actif = !actif
        temps = 0
        afficher(tempo, actif)
    }
    if (buttons.check(BoardButton.Up, ButtonState.WasPressed) && tempo < 200) {
        tempo = tempo + 5
        afficher(tempo, actif)
    }
    if (buttons.check(BoardButton.Down, ButtonState.WasPressed) && tempo > 40) {
        tempo = tempo - 5
        afficher(tempo, actif)
    }
    if (actif && control.millis() - dernier >= 60000 / tempo) {
        dernier = control.millis()
        if (temps == 0) {
            music.playTone(1760, 40)
        } else {
            music.playTone(880, 40)
        }
        temps = (temps + 1) % 4
    }
    pause(5)
})
