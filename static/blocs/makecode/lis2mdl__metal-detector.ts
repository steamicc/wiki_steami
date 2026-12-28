let ecart = 0
console.log("Garder la carte loin de tout métal")
let somme = 0
for (let count = 0; count < 20; count++) {
    somme = somme + sensors.magneticField(BoardAxis.Strength)
    pause(100)
}
let repos = somme / 20
console.log("Champ au repos : " + Math.roundDecimals(repos, 1) + " uT")
forever(function () {
    ecart = Math.abs(sensors.magneticField(BoardAxis.Strength) - repos)
    screen.clear()
    screen.gauge(Math.min(ecart, 60), 0, 60)
    screen.value(Math.roundDecimals(ecart, 1), "uT")
    if (ecart > 8) {
        music.playTone(800 + 35 * Math.min(ecart, 60), 60)
    }
    pause(150)
})
