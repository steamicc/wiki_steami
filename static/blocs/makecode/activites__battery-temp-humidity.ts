function attendre(ms: number, lire_temp: boolean, lire_hum: boolean) {
    let debut = control.millis()
    while (control.millis() - debut < ms) {
        if (lire_temp) {
            temp = sensors.temperature()
        }
        if (lire_hum) {
            hum = sensors.humidity()
        }
    }
}
function mesurer_moyenne(lire_temp: boolean, lire_hum: boolean) {
    if (lire_temp || lire_hum) {
        attendre(2000, lire_temp, lire_hum)
    }
    let somme = 0
    for (let count = 0; count < 5; count++) {
        somme = somme - sensors.battery(BatteryValue.Current)
        attendre(500, lire_temp, lire_hum)
    }
    return somme / 5
}
let repos = 0
let conso_temp = 0
let conso_hum = 0
let conso_both = 0
if (!sensors.isReady(BoardSensor.Battery)) {
    console.log("Pas de jauge : " + sensors.about(SensorDetail.State, BoardSensor.Battery))
    screen.clear()
    screen.title("BATTERIE")
    screen.subtitle("Pas de jauge" + extras.newLine() + sensors.about(SensorDetail.State, BoardSensor.Battery))
    while (true) {
        pause(1000)
    }
}
let temp = parseFloat("nan")
let hum = parseFloat("nan")
forever(function () {
    console.log("================================")
    repos = mesurer_moyenne(false, false)
    console.log("Consommation capteur OFF: " + Math.roundDecimals(repos, 2) + " mA")
    pause(1000)
    conso_temp = mesurer_moyenne(true, false)
    console.log("Temp: " + Math.roundDecimals(temp, 1) + "C, consommation TEMP: " + Math.roundDecimals(conso_temp, 2) + " mA")
    pause(1000)
    conso_hum = mesurer_moyenne(false, true)
    console.log("Hum: " + Math.roundDecimals(hum, 1) + "%, consommation HUM: " + Math.roundDecimals(conso_hum, 2) + " mA")
    pause(1000)
    conso_both = mesurer_moyenne(true, true)
    console.log("Temp: " + Math.roundDecimals(temp, 1) + "C, Hum: " + Math.roundDecimals(hum, 1) + "%, consommation T+H : " + Math.roundDecimals(conso_both, 2) + " mA")
    screen.clear()
    screen.subtitle("Consommation" + extras.newLine() + "OFF : " + Math.roundDecimals(repos, 1) + " mA" + extras.newLine() + "TEMP: " + Math.roundDecimals(conso_temp, 1) + " mA" + extras.newLine() + "HUM : " + Math.roundDecimals(conso_hum, 1) + " mA" + extras.newLine() + "T+H : " + Math.roundDecimals(conso_both, 1) + " mA" + extras.newLine() + "T:" + Math.roundDecimals(temp, 1) + "C" + extras.newLine() + "H:" + Math.roundDecimals(hum, 1) + "%")
    pause(5000)
    screen.clear()
    pause(1000)
})
