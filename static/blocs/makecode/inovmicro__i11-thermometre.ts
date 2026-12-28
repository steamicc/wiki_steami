function confort(t: number) {
    if (t < 16) {
        return "Trop froid !"
    }
    if (t < 20) {
        return "Un peu frais"
    }
    if (t <= 26) {
        return "Confortable"
    }
    if (t <= 30) {
        return "Un peu chaud"
    }
    return "Trop chaud !"
}
let temperature = 0
let TEMP_MIN = 0
let TEMP_MAX = 50
forever(function () {
    temperature = sensors.temperature()
    screen.clear()
    screen.gauge(temperature, 0, 50)
    screen.value(Math.roundDecimals(temperature, 1), "°C", "Température")
    screen.subtitle(confort(temperature))
    pause(500)
})
