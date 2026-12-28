let valeur = 0
let centiemes = 0
let nom_appareil = radio.name()
console.log("Nom de la carte : " + nom_appareil)
radio.setInterval(200)
let temperature = 0.0
forever(function () {
    valeur = sensors.temperature()
    if (valeur == valeur) {
        temperature = valeur
    }
    centiemes = temperature * 100
    radio.announceNamed(nom_appareil, Math.trunc(centiemes))
    screen.clear()
    screen.title("BALISE BLE")
    screen.value(Math.roundDecimals(temperature, 1), "C")
    if (screen.info(ScreenInfo.Width) < 240) {
        screen.subtitle(nom_appareil + extras.newLine() + "En annonce")
    } else {
        screen.subtitle(nom_appareil + extras.newLine() + "Annonce en cours")
    }
    pause(1000)
})
