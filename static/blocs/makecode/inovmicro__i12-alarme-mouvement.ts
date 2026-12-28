function sonner_alarme(raison: string) {
    console.log(raison)
    music.playTone(2000, 500)
    pause(500)
}
let x = 0
let y = 0
let z = 0
let variation = 0
let SEUIL_MOUVEMENT = 0.3
console.log("Alarme prête. Appuyer sur MENU pour armer ou désarmer.")
let alarme_armee = false
let premiere_mesure = true
let x_avant = 0
let y_avant = 0
let z_avant = 0
forever(function () {
    if (buttons.check(BoardButton.Menu, ButtonState.WasPressed)) {
        alarme_armee = !alarme_armee
        premiere_mesure = true
        if (alarme_armee) {
            console.log("Alarme ARMÉE")
        } else {
            console.log("Alarme DÉSARMÉE")
        }
        pause(1000)
    }
    x = sensors.acceleration(BoardAxis.X)
    y = sensors.acceleration(BoardAxis.Y)
    z = sensors.acceleration(BoardAxis.Z)
    if (premiere_mesure) {
        variation = 0
        premiere_mesure = false
    } else {
        variation = Math.abs(x - x_avant)
        variation = variation + Math.abs(y - y_avant)
        variation = variation + Math.abs(z - z_avant)
    }
    x_avant = x
    y_avant = y
    z_avant = z
    if (alarme_armee) {
        if (sensors.isNear(200)) {
            sonner_alarme("Présence détectée !")
        } else if (variation > SEUIL_MOUVEMENT) {
            sonner_alarme("Mouvement détecté !")
        }
    }
    pause(200)
})
