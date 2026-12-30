let mesure = 0
let somme = 0
let reference = 70
let ecart = 0
buttons.onEvent(BoardButton.A, ButtonEvent.Pressed, function () {
    somme = 0
    for (let count = 0; count < 25; count++) {
        somme += sensors.soundLevel()
        pause(200)
    }
    ecart = somme / 25 - reference
})
forever(function () {
    mesure = sensors.soundLevel()
    screen.clear()
    screen.title("Son")
    screen.value(Math.round(mesure - ecart), "dB")
    pause(200)
})
