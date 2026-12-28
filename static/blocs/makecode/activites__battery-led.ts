function allumer(rouge: boolean, verte: boolean, bleue: boolean) {
    if (rouge) {
        leds.setLed(LedColor.Red, true)
    } else {
        leds.setLed(LedColor.Red, false)
    }
    if (verte) {
        leds.setLed(LedColor.Green, true)
    } else {
        leds.setLed(LedColor.Green, false)
    }
    if (bleue) {
        leds.setLed(LedColor.Blue, true)
    } else {
        leds.setLed(LedColor.Blue, false)
    }
}
function mesurer_moyenne() {
    let somme = 0
    for (let count = 0; count < 10; count++) {
        somme = somme - sensors.battery(BatteryValue.Current)
        pause(1000)
    }
    return somme / 10
}
function mesurer_leds(rouge: boolean, verte: boolean, bleue: boolean) {
    allumer(rouge, verte, bleue)
    pause(2000)
    let moyenne = mesurer_moyenne()
    allumer(false, false, false)
    return moyenne
}
function afficher_ecart(nom: string, courant: number, temoin: number) {
    console.log(nom + Math.roundDecimals(courant, 2) + " mA soit " + Math.roundDecimals(courant - temoin, 2) + " mA d'écart avec témoin")
}
let temoin = 0
let rouge = 0
let verte = 0
let bleue = 0
let rv = 0
let rb = 0
let vb = 0
let toutes = 0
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
    pause(1000)
    temoin = mesurer_moyenne()
    rouge = mesurer_leds(true, false, false)
    verte = mesurer_leds(false, true, false)
    bleue = mesurer_leds(false, false, true)
    rv = mesurer_leds(true, true, false)
    rb = mesurer_leds(true, false, true)
    vb = mesurer_leds(false, true, true)
    toutes = mesurer_leds(true, true, true)
    screen.clear()
    screen.subtitle("T : " + Math.roundDecimals(temoin, 1) + " mA" + extras.newLine() + "R : " + Math.roundDecimals(rouge, 1) + " mA" + extras.newLine() + "V : " + Math.roundDecimals(verte, 1) + " mA" + extras.newLine() + "B : " + Math.roundDecimals(bleue, 1) + " mA" + extras.newLine() + "R+V : " + Math.roundDecimals(rv, 1) + " mA" + extras.newLine() + "R+B : " + Math.roundDecimals(rb, 1) + " mA" + extras.newLine() + "V+B : " + Math.roundDecimals(vb, 1) + " mA" + extras.newLine() + "RVB : " + Math.roundDecimals(toutes, 1) + " mA")
    console.log("========== Résultats ==========")
    console.log("Témoin : " + Math.roundDecimals(temoin, 2) + " mA")
    afficher_ecart("Rouge: ", rouge, temoin)
    afficher_ecart("Vert : ", verte, temoin)
    afficher_ecart("Bleu : ", bleue, temoin)
    afficher_ecart("Rouge + Vert: ", rv, temoin)
    afficher_ecart("Rouge + Bleu: ", rb, temoin)
    afficher_ecart("Vert + Bleu : ", vb, temoin)
    afficher_ecart("Toutes LEDs: ", toutes, temoin)
    pause(10000)
})
