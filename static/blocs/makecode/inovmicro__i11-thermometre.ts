function confort(temperature: number) {
    if (temperature < SEUIL_FROID) {
        return "Trop froid !"
    }
    if (temperature < SEUIL_FRAIS) {
        return "Un peu frais"
    }
    if (temperature <= SEUIL_CONFORT) {
        return "Confortable"
    }
    if (temperature <= SEUIL_CHAUD) {
        return "Un peu chaud"
    }
    return "Trop chaud !"
}
let temperature = 0
let TEMP_MIN = 0
TEMP_MIN = 0
let TEMP_MAX = 50
let SEUIL_FROID = 16
let SEUIL_FRAIS = 20
let SEUIL_CONFORT = 26
let SEUIL_CHAUD = 30
let PAUSE_MS = 500
forever(function () {
    temperature = sensors.temperature()
    screen.clear()
    screen.gauge(temperature, TEMP_MIN, TEMP_MAX)
    screen.value(Math.roundDecimals(temperature, 1), "°C", "Température")
    screen.subtitle(confort(temperature))
    pause(PAUSE_MS)
})
