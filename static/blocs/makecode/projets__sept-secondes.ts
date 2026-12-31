let debut = 0
let duree = 0
let ecart = 0
screen.setDecimals(2)
screen.clear()
screen.title("7 secondes")
screen.text("A : partir", ScreenPlace.Center)
forever(function () {
    if (buttons.check(BoardButton.A, ButtonState.WasPressed)) {
        debut = control.millis()
        screen.clear()
        screen.text("Compte...", ScreenPlace.Center)
        screen.subtitle("A : stop")
        while (!buttons.check(BoardButton.A, ButtonState.WasPressed)) {
            pause(5)
        }
        duree = (control.millis() - debut) / 1000
        ecart = Math.abs(duree - 7)
        console.log("Temps : " + duree + " s, écart : " + ecart + " s")
        screen.clear()
        if (ecart < 0.005) {
            screen.title("Pile !")
        } else if (duree < 7) {
            screen.title("Trop court")
        } else {
            screen.title("Trop long")
        }
        screen.value(Math.roundDecimals(duree, 2), "s")
        screen.subtitle("A : rejouer")
    }
    pause(20)
})
