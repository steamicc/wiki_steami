function mesurer() {
    let pression = 0
    let somme = 0
    let nombre = 0
    while (nombre < 10) {
        pression = sensors.pressure()
        if (pression > 0) {
            somme = somme + pression
            nombre = nombre + 1
        }
        pause(50)
    }
    return somme / 10
}
let hauteur = 0
let depart = mesurer()
forever(function () {
    if (buttons.check(BoardButton.A, ButtonState.WasPressed)) {
        depart = mesurer()
    }
    hauteur = Math.roundDecimals((depart - mesurer()) * 8.3, 1)
    console.log("Hauteur : " + hauteur + " m")
    screen.clear()
    screen.title("Étage " + Math.round(hauteur / 3))
    screen.value(hauteur, "m")
    screen.subtitle("A : départ ici")
})
