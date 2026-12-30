let mesure = 0
let somme = 0
let reference = 23.1
let ecart = 0
buttons.onEvent(BoardButton.A, ButtonEvent.Pressed, function () {
    somme = 0
    for (let count = 0; count < 10; count++) {
        somme += sensors.temperature()
        pause(500)
    }
    ecart = somme / 10 - reference
})
forever(function () {
    mesure = sensors.temperature()
    screen.clear()
    screen.title("Température")
    screen.value(Math.roundDecimals(mesure - ecart, 1), "C")
    pause(1000)
})
