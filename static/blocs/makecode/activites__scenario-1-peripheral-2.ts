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
        if (nom.substr(0, 8) != "STeaMi-R" && radio.isHeard(nom)) {
            if (radio.hasNews(nom)) {
                console.log("Reçu de " + nom + " : " + valeur + " mm")
            }
            if (lignes.length < 3) {
                lignes.push(nom.substr(nom.length - 4, 4) + ": " + valeur)
            }
        }
    }
    courant = sensors.battery(BatteryValue.Current)
    pas = screen.textHeight(1) + screen.toPixels(2)
    screen.clear()
    screen.text(NOM_CARTE, ScreenPlace.Top)
    y = screen.toPixels(36)
    for (let ligne of lignes) {
        screen.textAt(ligne, centrer_x("XXXX: XXX"), y, 1, 0xffffff, ScreenUnit.Pixels)
        y = pas + y
    }
    screen.textAt("I: " + Math.roundDecimals(courant, 1) + " mA", centrer_x("I: XX.X mA"), y + screen.toPixels(5), 1, 0xffffff, ScreenUnit.Pixels)
    if (radio.hasNews("STeaMi-R") && radio.isHeard("STeaMi-R")) {
        presence = radio.numberOf("STeaMi-R")
        console.log("Présence reçue de STeaMi-R : " + presence)
        if (radio.isHeard("STeaMi-R") && presence == 1) {
            leds.setLed(LedColor.Green, true)
            console.log("Présence détectée !")
        } else {
            leds.setLed(LedColor.Red, true)
            console.log("Aucune présence détectée.")
        }
        pause(200)
        leds.setLedRGBOff()
    }
    pause(300)
})
