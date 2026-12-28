function centrer_x(gabarit: string) {
    return Math.max(Math.floor((screen.info(ScreenInfo.Width) - gabarit.length * 8) / 2), 0)
}
let lignes: string[] = []
let valeur = 0
let courant = 0
let pas = 0
let y = 0
let presence = 0
let NOM_CARTE = "STeaMi-A"
console.log("Nom de la carte : " + NOM_CARTE)
radio.listen(true)
forever(function () {
    lignes = []
    for (let nom of radio.boardsNearby()) {
        valeur = radio.numberOf(nom)
        if (radio.isHeard(nom) && (nom.substr(0, 8) != "STeaMi-R" || nom == "STeaMi-R2")) {
            if (nom != "STeaMi-R2") {
                if (radio.hasNews(nom)) {
                    console.log("Reçu de " + nom + " : " + valeur + " mm")
                }
            }
            if (lignes.length < 4) {
                lignes.push(nom.substr(nom.length - 4, 4) + ": " + valeur)
            }
        }
    }
    courant = sensors.battery(BatteryValue.Current)
    pas = screen.textHeight(1) + screen.toPixels(2)
    screen.clear()
    screen.text(NOM_CARTE, ScreenPlace.Top)
    y = screen.toPixels(40)
    for (let ligne of lignes) {
        screen.textAt(ligne, centrer_x("XXXX: XXX"), y, 1, 0xffffff, ScreenUnit.Pixels)
        y = pas + y
    }
    screen.textAt("I: " + Math.roundDecimals(courant, 1) + " mA", centrer_x("I: XX.X mA"), y + screen.toPixels(5), 1, 0xffffff, ScreenUnit.Pixels)
    if (radio.hasNews("STeaMi-R2") && radio.isHeard("STeaMi-R2")) {
        presence = radio.numberOf("STeaMi-R2")
        if (radio.isHeard("STeaMi-R2") && presence == 0) {
            leds.setLed(LedColor.Red, true)
            console.log("Présence détectée à moins de 300 mm !")
        } else if (radio.isHeard("STeaMi-R2") && presence == 1) {
            leds.setLed(LedColor.Green, true)
            console.log("Présence détectée entre 300 mm et 600 mm !")
        } else if (radio.isHeard("STeaMi-R2") && presence == 2) {
            leds.setLed(LedColor.Blue, true)
            console.log("Présence détectée au-delà de 600 mm !")
        }
        pause(200)
        leds.setLedRGBOff()
    }
    pause(300)
})
