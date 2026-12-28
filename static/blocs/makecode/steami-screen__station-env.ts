function dessiner(temperature: number, humidite: number, pression: number, verdict: string, couleur: number) {
    screen.clear()
    screen.gauge(temperature, 0, 50, couleur)
    screen.title("CLIMAT")
    screen.value(temperature, "C")
    screen.subtitle(humidite + " % " + pression + " hPa" + extras.newLine() + verdict)
}
let temperature = 0
let humidite = 0
let pression = 0
let ideal = false
let verdict = ""
let couleur = 0
forever(function () {
    temperature = Math.roundDecimals(sensors.temperature(), 1)
    humidite = Math.round(sensors.humidity())
    pression = Math.round(sensors.pressure())
    ideal = temperature >= 18 && temperature <= 26
    if (humidite < 40 || humidite > 60) {
        ideal = false
    }
    if (temperature > 30 || humidite > 75) {
        verdict = "CHAUD"
        couleur = screen.color(0xff5555)
    } else if (temperature < 15 || humidite < 25) {
        verdict = "FROID"
        couleur = screen.color(0x5555ff)
    } else if (ideal) {
        verdict = "IDEAL"
        couleur = screen.color(0x77ff77)
    } else {
        verdict = "OK"
        couleur = screen.color(0xffffff)
    }
    console.log(temperature + " C, " + humidite + " %, " + pression + " hPa : " + verdict)
    dessiner(temperature, humidite, pression, verdict, couleur)
    pause(1000)
})
