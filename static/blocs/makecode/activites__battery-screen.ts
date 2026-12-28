function mesurer_moyenne() {
    pause(2000)
    let somme = 0
    for (let count = 0; count < 10; count++) {
        somme = somme - sensors.battery(BatteryValue.Current)
        pause(1000)
    }
    return somme / 10
}
let vide = 0
let texte = 0
let plein = 0
if (!sensors.isReady(BoardSensor.Battery)) {
    console.log("Pas de jauge : " + sensors.about(SensorDetail.State, BoardSensor.Battery))
    screen.clear()
    screen.title("BATTERIE")
    screen.subtitle("Pas de jauge" + extras.newLine() + sensors.about(SensorDetail.State, BoardSensor.Battery))
    while (true) {
        pause(1000)
    }
}
forever(function () {
    screen.clear()
    console.log("=== Mesure de consommation d'énergie ===")
    screen.clear()
    vide = mesurer_moyenne()
    console.log("1. Moyenne consommation écran vide : " + Math.roundDecimals(vide, 2) + " mA")
    screen.clear()
    screen.textAt("Consommation:", 12, 60)
    texte = mesurer_moyenne()
    console.log("2. Moyenne consommation écran avec texte : " + Math.roundDecimals(texte, 2) + " mA")
    screen.fill(0xffffff)
    plein = mesurer_moyenne()
    console.log("3. Moyenne consommation plein écran : " + Math.roundDecimals(plein, 2) + " mA")
    screen.clear()
    screen.subtitle("Moyennes:" + extras.newLine() + "pour 10 mesures" + extras.newLine() + "Vide : " + Math.roundDecimals(vide, 1) + " mA" + extras.newLine() + "Texte : " + Math.roundDecimals(texte, 1) + " mA" + extras.newLine() + "Plein : " + Math.roundDecimals(plein, 1) + " mA")
    console.log("========================================")
    pause(15000)
})
