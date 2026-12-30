function mesurer_moyenne(stabiliser: boolean) {
    if (stabiliser) {
        pause(2000)
    }
    let somme = 0
    for (let count = 0; count < 10; count++) {
        somme = somme - sensors.battery(BatteryValue.Current)
        for (let nom of radio.boardsNearby()) {
            if (radio.hasNews(nom) && radio.isHeard(nom)) {
                console.log("Reçu de " + nom + " : " + radio.numberOf(nom))
            }
        }
        pause(500)
    }
    return somme / 10
}
function afficher_ecart(nom: string, courant: number, temoin: number) {
    console.log(nom + Math.roundDecimals(courant, 2) + " mA soit " + Math.roundDecimals(courant - temoin, 2) + " mA d'écart du témoin")
}
let temoin = 0
let scan = 0
let valeur_annonce = 0
let annonce = 0
if (!sensors.isReady(BoardSensor.Battery)) {
    console.log("Pas de jauge : " + sensors.about(SensorDetail.State, BoardSensor.Battery))
    screen.clear()
    screen.title("BATTERIE")
    screen.subtitle("Pas de jauge" + extras.newLine() + sensors.about(SensorDetail.State, BoardSensor.Battery))
    while (true) {
        pause(1000)
    }
}
let nom_carte = radio.name()
console.log("Nom de la carte : " + nom_carte)
radio.setInterval(150)
radio.listen(false)
forever(function () {
    console.log("Tâche BLE : début du scan...")
    screen.clear()
    screen.subtitle("Mesure en" + extras.newLine() + "cours ...")
    temoin = mesurer_moyenne(false)
    console.log("[Conso TÉMOIN] " + Math.roundDecimals(temoin, 2) + " mA")
    console.log(">> SCAN : début")
    radio.listen(true)
    scan = mesurer_moyenne(true)
    console.log(">> SCAN : fin")
    radio.listen(false)
    afficher_ecart("[Conso SCAN] ", scan, temoin)
    pause(1000)
    console.log(">> ADV : début")
    valeur_annonce = randint(0, 100)
    radio.announceNumber(valeur_annonce)
    annonce = mesurer_moyenne(true)
    console.log(">> ADV : fin")
    radio.stopAnnouncing()
    console.log("Annonce terminée. Valeur aléatoire envoyée : " + valeur_annonce)
    afficher_ecart("[Conso ADV] ", annonce, temoin)
    pause(2000)
    screen.clear()
    screen.subtitle(nom_carte + extras.newLine() + "T : " + Math.roundDecimals(temoin, 2) + " mA" + extras.newLine() + "S : " + Math.roundDecimals(scan, 2) + " mA" + extras.newLine() + "A : " + Math.roundDecimals(annonce, 2) + " mA")
    pause(5000)
    screen.clear()
})
