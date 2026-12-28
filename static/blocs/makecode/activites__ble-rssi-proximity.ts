function rssi_vers_proximite(rssi: number) {
    let borne = Math.max(RSSI_MIN, Math.min(RSSI_MAX, rssi))
    let rapport = (borne - RSSI_MIN) / (RSSI_MAX - RSSI_MIN)
    let pourcentage = rapport * 100
    return Math.trunc(pourcentage)
}
function couleur_proximite(proximite: number) {
    if (proximite > 70) {
        return screen.color(0xff5555)
    }
    if (proximite > 40) {
        return screen.color(0xbbbbbb)
    }
    return screen.color(0x999999)
}
function moyenne_rssi(rssi: number) {
    mesures_rssi.push(rssi)
    if (mesures_rssi.length > RSSI_SAMPLES) {
        mesures_rssi.shift()
    }
    return Math.floor(extras.listValue(ListValue.Sum, mesures_rssi) / mesures_rssi.length)
}
let compteur_affichage = 0
let rssi = 0
let rssi_courant = 0
let proximite = 0
let NOM_BALISE = "Beacon_M1"
let RSSI_SAMPLES = 2
let RSSI_MIN = -90
let RSSI_MAX = -30
let CHOIX_MODE_S = 10
let mesures_rssi: number[] = []
mesures_rssi = []
console.log("Tenir le bouton HAUT pour le mode BALISE, le relâcher pour le mode SCANNER.")
let est_balise = false
let reste = CHOIX_MODE_S
while (reste > 0) {
    screen.clear()
    screen.title("CHOIX MODE")
    screen.subtitle("HAUT : BALISE" + extras.newLine() + "sinon : SCANNER" + extras.newLine() + reste + "s...")
    pause(1000)
    if (buttons.check(BoardButton.Up, ButtonState.IsPressed)) {
        console.log("Bouton HAUT tenu -> mode BALISE")
        est_balise = true
        break
    }
    reste -= 1
}
if (!est_balise) {
    console.log("Bouton HAUT relâché -> mode SCANNER")
}
screen.clear()
if (est_balise) {
    screen.title("MODE BALISE")
} else {
    screen.title("MODE SCANNER")
}
screen.subtitle("Démarrage...")
pause(1000)
if (est_balise) {
    radio.setInterval(50)
    radio.announceNamed(NOM_BALISE, 0)
    console.log("Mode balise : annonce sous le nom " + NOM_BALISE)
    while (true) {
        screen.clear()
        screen.title("BALISE")
        screen.subtitle(NOM_BALISE + extras.newLine() + "En émission")
        pause(1000)
    }
} else {
    radio.listen(true)
    compteur_affichage = 0
    while (true) {
        if (radio.hasNews(NOM_BALISE)) {
            rssi = radio.signal(NOM_BALISE)
            rssi_courant = moyenne_rssi(rssi)
            console.log("RSSI : " + rssi + " dBm, moyenne : " + rssi_courant + " dBm")
            compteur_affichage = compteur_affichage + 1
            if (compteur_affichage >= 3) {
                compteur_affichage = 0
                proximite = rssi_vers_proximite(rssi_courant)
                screen.clear()
                screen.title("PROXIMITÉ")
                screen.gauge(proximite, 0, 100, couleur_proximite(proximite))
                screen.text(convertToText(rssi_courant) + " " + "dBm", ScreenPlace.Center, 2)
                screen.subtitle(proximite + "%")
            }
        }
        pause(50)
    }
}
