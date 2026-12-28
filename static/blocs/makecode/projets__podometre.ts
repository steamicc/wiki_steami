function afficher(pas: number) {
    screen.clear()
    screen.gauge(pas, 0, 100)
    screen.value(pas, "pas")
}
let force = 0
let pas = 0
let pied_leve = false
afficher(pas)
forever(function () {
    force = sensors.acceleration(BoardAxis.Strength)
    if (force > 1.25 && !pied_leve) {
        pied_leve = true
        pas = pas + 1
        console.log("Pas : " + pas)
        afficher(pas)
        pause(300)
    }
    if (force < 1.1) {
        pied_leve = false
    }
    if (buttons.check(BoardButton.Menu, ButtonState.WasPressed)) {
        pas = 0
        afficher(pas)
    }
    pause(20)
})
