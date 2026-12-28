radio.onReceivedValue(function (name, value) {
    console.log(name + " : " + value)
    if (name == "temp") {
        screen.clear()
        screen.title("Température")
        screen.value(value, "C")
    } else if (name == "hum") {
        screen.clear()
        screen.title("Humidité")
        screen.value(value, "%")
    }
})
radio.setGroup(3)
screen.clear()
screen.title("Mesures radio")
screen.subtitle(radio.name())
radio.showActivity(true)
forever(function () {
    if (buttons.check(BoardButton.A, ButtonState.WasPressed)) {
        radio.sendValue("temp", Math.roundDecimals(sensors.temperature(), 1))
    }
    if (buttons.check(BoardButton.B, ButtonState.WasPressed)) {
        radio.sendValue("hum", Math.roundDecimals(sensors.humidity(), 1))
    }
    pause(50)
})
