function centrer_x(gabarit: string) {
    return Math.max(Math.floor((screen.info(ScreenInfo.Width) - gabarit.length * 8) / 2), 0)
}
let distance_locale = 0
let courant = 0
let NOM_CARTE = "STeaMi-S"
console.log("Nom de la carte : " + NOM_CARTE)
radio.setInterval(150)
let y = screen.toPixels(50)
let pas = screen.textHeight(1) + screen.toPixels(2)
forever(function () {
    distance_locale = sensors.distance(DistanceUnit.Millimeters)
    courant = sensors.battery(BatteryValue.Current)
    radio.announceNamed(NOM_CARTE, distance_locale)
    screen.clear()
    screen.textAt(NOM_CARTE, centrer_x(NOM_CARTE), y, 1, 0xffffff, ScreenUnit.Pixels)
    screen.textAt("Moi : " + distance_locale, centrer_x("Moi : XXX"), y + pas, 1, 0xffffff, ScreenUnit.Pixels)
    screen.textAt("I: " + Math.roundDecimals(courant, 1) + " mA", centrer_x("I: XX.X mA"), y + 2 * pas, 1, 0xffffff, ScreenUnit.Pixels)
    pause(1000)
})
