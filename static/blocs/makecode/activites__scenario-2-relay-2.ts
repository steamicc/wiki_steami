function centrer_x(gabarit: string) {
    return Math.max(Math.floor((screen.info(ScreenInfo.Width) - gabarit.length * 8) / 2), 0)
}
let nouveau_code = false
let presence = 0
let lignes: string[] = []
let valeur = 0
let courant = 0
let pas = 0
let y = 0
let NOM_CARTE = "STeaMi-R2"
console.log("Nom de la carte : " + NOM_CARTE)
radio.setInterval(150)
radio.listen(true)
forever(function () {
    nouveau_code = false
    presence = 0
    lignes = []
    for (let nom of radio.boardsNearby()) {
        valeur = radio.numberOf(nom)
        if (radio.isHeard(nom)) {
            if (nom.substr(0, 8) != "STeaMi-R") {
                if (radio.hasNews(nom)) {
                    console.log("Reçu de " + nom + " : " + valeur + " mm")
                }
            } else if (nom == "STeaMi-R1") {
                if (radio.hasNews(nom)) {
                    console.log("Présence reçue de " + nom + " : " + valeur)
                    nouveau_code = true
                    presence = valeur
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
    screen.textAt("E:" + Math.roundDecimals(courant, 2) + " mA", centrer_x("E:000.00 mA"), screen.toPixels(34), 1, 0xffffff, ScreenUnit.Pixels)
    y = screen.toPixels(48)
    for (let ligne of lignes) {
        screen.textAt(ligne, centrer_x("XXXX: XXX"), y, 1, 0xffffff, ScreenUnit.Pixels)
        y = pas + y
    }
    if (nouveau_code) {
        console.log(NOM_CARTE + " annonce la présence : " + presence)
        if (presence == 0) {
            radio.announceNamed(NOM_CARTE, 0)
            leds.setLed(LedColor.Red, true)
        } else if (presence == 1) {
            radio.announceNamed(NOM_CARTE, 1)
            leds.setLed(LedColor.Green, true)
        } else {
            radio.announceNamed(NOM_CARTE, 2)
            leds.setLed(LedColor.Blue, true)
        }
        pause(500)
        leds.setLedRGBOff()
    } else if (!radio.isHeard("STeaMi-R1")) {
        radio.stopAnnouncing()
    }
    pause(200)
})
