let mesure = 0
let somme = 0
let reference = -1
let ecart = 0
forever(function () {
    mesure = sensors.acceleration(BoardAxis.Z)
    if (buttons.check(BoardButton.A, ButtonState.WasPressed)) {
        somme = 0
        for (let count = 0; count < 50; count++) {
            somme = somme + sensors.acceleration(BoardAxis.Z)
            pause(20)
        }
        ecart = somme / 50 - reference
    }
    screen.clear()
    screen.title("Axe z")
    screen.value(Math.roundDecimals(mesure - ecart, 2), "g")
    pause(200)
})
