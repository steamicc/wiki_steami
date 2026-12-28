function attendre(pas: number) {
    let temps = 0
    let son = false
    for (let pause_ = 0; pause_ < Math.trunc(pas); pause_++) {
        if (frequence > 0) {
            temps = compteur * 100
            son = temps % (2 * duree) < duree
            if (son != son_actif) {
                son_actif = son
                if (son) {
                    music.ringTone(frequence)
                } else {
                    music.stopAllSounds()
                }
            }
        }
        pause(100)
        compteur = compteur + 1
    }
}
function mesurer_moyenne(f: number, d: number) {
    frequence = f
    duree = d
    compteur = 0
    son_actif = false
    if (frequence > 0) {
        attendre(20)
    }
    let somme = 0
    for (let essai = 0; essai < 10; essai++) {
        somme = somme - sensors.battery(BatteryValue.Current)
        attendre(5)
    }
    frequence = 0
    music.stopAllSounds()
    return somme / 10
}
let courant = 0
if (!sensors.isReady(BoardSensor.Battery)) {
    console.log("Pas de jauge : " + sensors.about(SensorDetail.State, BoardSensor.Battery))
    screen.clear()
    screen.title("BATTERIE")
    screen.subtitle("Pas de jauge" + extras.newLine() + sensors.about(SensorDetail.State, BoardSensor.Battery))
    while (true) {
        pause(1000)
    }
}
let frequence = 0
let duree = 0
let compteur = 0
let son_actif = false
console.log("==== Mesure consommation buzzer ====")
let temoin = mesurer_moyenne(0, 0)
console.log("Conso témoin (buzzer OFF): " + Math.roundDecimals(temoin, 2) + " mA")
for (let f of [200, 500, 1000, 2000, 4000]) {
    for (let d of [200, 500, 1000]) {
        courant = mesurer_moyenne(f, d)
        console.log("Fréq : " + f + " Hz | Durée: " + d + " ms | Conso: " + Math.roundDecimals(courant, 2) + " mA | Diff: " + Math.roundDecimals(courant - temoin, 2) + " mA")
        screen.clear()
        screen.subtitle("Fréq : " + f + "Hz" + extras.newLine() + "Durée: " + d + "ms" + extras.newLine() + "Conso: " + Math.roundDecimals(courant, 1) + "mA" + extras.newLine() + "Diff : " + Math.roundDecimals(courant - temoin, 1) + "mA")
        pause(2000)
        screen.clear()
        pause(1000)
    }
}
console.log("==== Fin des mesures ====")
