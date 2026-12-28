function centrer_x(gabarit: string) {
    return Math.max(Math.floor((screen.info(ScreenInfo.Width) - gabarit.length * 8) / 2), 0)
}
let nouvelle_distance = false
let distance_relayee = 0
let lignes: string[] = []
let valeur = 0
let courant = 0
let pas = 0
let y = 0
let NOM_CARTE = "STeaMi-R1"
let SEUIL_PROCHE_MM = 300
let SEUIL_MOYEN_MM = 600
console.log("Nom de la carte : " + NOM_CARTE)
radio.setInterval(150)
radio.listen(true)
forever(function () {
    nouvelle_distance = false
    distance_relayee = 0
    lignes = []
    for (let nom of radio.boardsNearby()) {
        valeur = radio.numberOf(nom)
        if (nom.substr(0, 8) != "STeaMi-R" && radio.isHeard(nom)) {
            if (radio.hasNews(nom)) {
                console.log("Reçu de " + nom + " : " + valeur + " mm")
                if (nom == "STeaMi-S") {
                    nouvelle_distance = true
                    distance_relayee = valeur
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
    if (nouvelle_distance) {
        console.log(NOM_CARTE + " annonce la distance : " + distance_relayee + " mm")
        if (distance_relayee >= 0 && distance_relayee < SEUIL_PROCHE_MM) {
            radio.announceNamed(NOM_CARTE, 0)
            leds.setLed(LedColor.Red, true)
        } else if (distance_relayee >= 0 && distance_relayee < SEUIL_MOYEN_MM) {
            radio.announceNamed(NOM_CARTE, 1)
            leds.setLed(LedColor.Green, true)
        } else {
            radio.announceNamed(NOM_CARTE, 2)
            leds.setLed(LedColor.Blue, true)
        }
        pause(500)
        leds.setLedRGBOff()
    } else if (!radio.isHeard("STeaMi-S")) {
        radio.stopAnnouncing()
    }
    pause(200)
})
