function dessiner(hauteur: number) {
    screen.clear()
    screen.circle(ScreenShape.Filled, 64, 80 - hauteur, 16, 0xffff55)
    screen.circle(ScreenShape.Filled, 57, 76 - hauteur, 3, 0x444444)
    screen.circle(ScreenShape.Filled, 71, 76 - hauteur, 3, 0x444444)
    screen.rectangle(ScreenShape.Filled, 38, 72, 52, 34, 0x999999)
    screen.rectangle(ScreenShape.Filled, 38, 78, 52, 6, 0xff5555)
}
let aimant = false
let hauteur = 0
let somme = 0
for (let count = 0; count < 20; count++) {
    somme = somme + sensors.magneticField(BoardAxis.Strength)
    pause(50)
}
let repos = somme / 20
let sorti = false
dessiner(-9)
if (repos > 0) {
    console.log("Prêt")
} else {
    console.log("Le magnétomètre ne répond pas")
}
forever(function () {
    aimant = Math.abs(sensors.magneticField(BoardAxis.Strength) - repos) > 40
    if (aimant && !sorti) {
        sorti = true
        console.log("Abracadabra !")
        hauteur = -9
        while (hauteur < 24) {
            dessiner(hauteur)
            music.playTone(700 + 20 * hauteur, 40)
            hauteur += 3
        }
        pause(1000)
    }
    if (sorti && !aimant) {
        sorti = false
        dessiner(-9)
    }
    pause(50)
})
