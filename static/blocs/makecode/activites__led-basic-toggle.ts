function allumer(couleur: number) {
    leds.setLight(couleur, true)
    pause(DUREE_S * 1000)
    leds.setLight(couleur, false)
}
let DUREE_S = 0.5
allumer(leds.light(LedColor.Blue))
allumer(leds.light(LedColor.Red))
allumer(leds.light(LedColor.Green))
