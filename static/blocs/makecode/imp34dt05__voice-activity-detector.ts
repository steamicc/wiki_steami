let niveau = 0
let maintenant = 0
console.log("Garder le silence...")
pause(1000)
let fond = sensors.soundLevel()
let serie = 0
let parle = false
let debut = 0
let derniere = 0
forever(function () {
    niveau = sensors.soundLevel()
    maintenant = control.millis()
    if (niveau > fond + 10) {
        serie = serie + 1
        fond = fond + 0.001 * (niveau - fond)
    } else {
        serie = 0
        fond = fond + 0.05 * (niveau - fond)
    }
    if (serie >= 2) {
        derniere = maintenant
        if (!parle) {
            parle = true
            debut = maintenant
            leds.setLed(LedColor.Green, true)
            console.log("Voix")
        }
    }
    if (parle && maintenant - derniere > 400) {
        parle = false
        leds.setLed(LedColor.Green, false)
        console.log("Silence après " + (derniere - debut) + " ms")
    }
    pause(50)
})
