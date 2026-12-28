function dire(texte: string) {
    screen.clear()
    screen.title("Vitesse")
    screen.text(texte, ScreenPlace.Center)
}
function attendre(ligne: number) {
    let distance = sensors.distance(DistanceUnit.Millimeters)
    while (distance < 0 || distance > ligne) {
        distance = sensors.distance(DistanceUnit.Millimeters)
    }
}
function attendre_libre() {
    let distance = sensors.distance(DistanceUnit.Millimeters)
    if (distance > 0 && distance < 600) {
        dire("Reculer")
    }
    while (distance > 0 && distance < 600) {
        distance = sensors.distance(DistanceUnit.Millimeters)
    }
}
let debut = 0
let duree = 0
let vitesse = 0
forever(function () {
    attendre_libre()
    dire("Approcher")
    attendre(600)
    debut = control.millis()
    attendre(200)
    duree = control.millis() - debut
    if (duree < 350) {
        dire("Trop vite")
    } else {
        vitesse = Math.roundDecimals(400 / duree, 2)
        console.log(vitesse + " m/s, en " + duree + " ms")
        screen.clear()
        screen.title("Vitesse")
        screen.value(vitesse, "m/s")
    }
    pause(3000)
})
