let temperature = 0
let mini = 100
let maxi = -100
forever(function () {
    temperature = sensors.temperature()
    screen.clear()
    screen.title("Mini-maxi")
    if (temperature > -100) {
        if (buttons.check(BoardButton.A, ButtonState.WasPressed)) {
            mini = temperature
            maxi = temperature
        }
        if (temperature < mini) {
            mini = temperature
        }
        if (temperature > maxi) {
            maxi = temperature
        }
        console.log("Mini " + Math.roundDecimals(mini, 1) + ", maxi " + Math.roundDecimals(maxi, 1))
        screen.value(Math.roundDecimals(temperature, 1), "C")
        screen.subtitle(Math.roundDecimals(mini, 1) + " / " + Math.roundDecimals(maxi, 1))
    } else {
        screen.text("Pas de mesure", ScreenPlace.Center)
    }
    pause(500)
})
