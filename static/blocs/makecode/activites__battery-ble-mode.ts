function mesurer_moyenne() {
    pause(1000)
    let somme = 0
    for (let count = 0; count < 10; count++) {
        somme = somme - sensors.battery(BatteryValue.Current)
        pause(500)
    }
    return somme / 10
}
function annoncer(nom: string, intervalle_ms: number) {
    radio.setInterval(intervalle_ms)
    radio.announceNamed(nom, randint(0, 255))
}
function afficher_ecart(nom: string, courant: number, temoin: number) {
    console.log(nom + Math.roundDecimals(courant, 2) + " mA soit " + Math.roundDecimals(courant - temoin, 2) + " mA d'écart du témoin")
}
let temoin = 0
let rapide = 0
let lente = 0
if (!sensors.isReady(BoardSensor.Battery)) {
    console.log("Pas de jauge : " + sensors.about(SensorDetail.State, BoardSensor.Battery))
    screen.clear()
    screen.title("BATTERIE")
    screen.subtitle("Pas de jauge" + extras.newLine() + sensors.about(SensorDetail.State, BoardSensor.Battery))
    while (true) {
        pause(1000)
    }
}
radio.listen(false)
forever(function () {
    console.log(">> TÉMOIN (repos)")
    temoin = mesurer_moyenne()
    console.log("[TÉMOIN] Consommation : " + Math.roundDecimals(temoin, 2) + " mA")
    console.log(">> Annonce rapide (intervalle 100 ms)")
    annoncer("STM32WB55_FAST", 100)
    rapide = mesurer_moyenne()
    radio.stopAnnouncing()
    afficher_ecart("[ADV RAPIDE] Consommation : ", rapide, temoin)
    console.log(">> Annonce lente (intervalle 1 s)")
    annoncer("STM32WB55_SLOW", 1000)
    lente = mesurer_moyenne()
    radio.stopAnnouncing()
    afficher_ecart("[ADV LENT] Consommation : ", lente, temoin)
    screen.clear()
    screen.subtitle("T: " + Math.roundDecimals(temoin, 1) + " mA" + extras.newLine() + "ADV R: " + Math.roundDecimals(rapide, 1) + " mA" + extras.newLine() + "ADV L: " + Math.roundDecimals(lente, 1) + " mA")
    pause(5000)
    screen.clear()
})
