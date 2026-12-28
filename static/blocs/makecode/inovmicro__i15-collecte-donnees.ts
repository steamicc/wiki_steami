function afficher_message(texte: string, detail: string) {
    screen.clear()
    screen.title("Mesures")
    screen.text(texte, ScreenPlace.Center, 2)
    screen.subtitle(detail)
}
function afficher_mesure(titre: string, temperature: number, pression: number, humidite: number) {
    screen.clear()
    screen.title(titre)
    screen.value(temperature, "°C")
    screen.subtitle(pression + " hPa" + extras.newLine() + humidite + " %")
}
let temps_s = 0
let temperature = 0
let pression = 0
let humidite = 0
let ligne = ""
let INTERVALLE_MS = 10000
usbFile.setName("MESURES", "CSV")
let disque_pret = usbFile.hasWorked()
if (disque_pret) {
    if (buttons.check(BoardButton.B, ButtonState.IsPressed)) {
        afficher_message("...", "Effacement")
        usbFile.clear()
    }
    if (usbFile.isEmpty()) {
        usbFile.writeLine("temps_s;temperature_C;pression_hPa;humidite_pct")
    }
    console.log("Prêt. Appuyer sur A pour démarrer.")
    afficher_message("A", "pour démarrer")
} else {
    console.log("Disque USB indisponible.")
    afficher_message("--", "Pas de disque")
}
let enregistrement = false
let mesure_immediate = false
let numero = 0
let debut = control.millis()
let derniere_mesure = debut
while (disque_pret) {
    if (buttons.check(BoardButton.A, ButtonState.WasPressed)) {
        enregistrement = !enregistrement
        if (enregistrement) {
            mesure_immediate = true
            if (numero == 0) {
                debut = control.millis()
            }
        } else {
            console.log("Pause.")
            afficher_message("A", "pour reprendre")
        }
    }
    if (enregistrement) {
        if (mesure_immediate || control.millis() - derniere_mesure >= INTERVALLE_MS) {
            mesure_immediate = false
            derniere_mesure = control.millis()
            numero = numero + 1
            temps_s = Math.trunc((derniere_mesure - debut) / 1000)
            temperature = Math.roundDecimals(sensors.temperature(), 1)
            pression = Math.roundDecimals(sensors.pressure(), 1)
            humidite = Math.roundDecimals(sensors.humidity(), 1)
            ligne = temps_s + ";" + temperature + ";" + pression + ";" + humidite
            usbFile.writeLine(ligne)
            console.log(ligne)
            afficher_mesure("Mesure " + numero, temperature, pression, humidite)
        }
    }
    pause(20)
}
