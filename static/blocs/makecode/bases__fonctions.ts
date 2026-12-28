function clignoter(couleur: number, fois: number) {
    for (let i = 0; i < fois; i++) {
        leds.setLight(couleur, true)
        pause(200)
        leds.setLight(couleur, false)
        pause(200)
    }
}
clignoter(leds.light(LedColor.Red), 3)
clignoter(leds.light(LedColor.Green), 5)
clignoter(leds.light(LedColor.Blue), 1)
console.log("Fini")
