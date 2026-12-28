function devenir(nouvel_etat: number) {
    etat = nouvel_etat
    secondes = 0
    radio.announceNumber(etat)
    console.log("Je suis " + noms[Math.trunc(etat)])
}
function afficher(malades: number, voisines: number) {
    screen.clear()
    if (etat == 0) {
        screen.circle(ScreenShape.Filled, 64, 58, 34, 0x77ff77)
    } else if (etat == 1) {
        screen.circle(ScreenShape.Filled, 64, 58, 34, 0xff5555)
    } else {
        screen.circle(ScreenShape.Filled, 64, 58, 34, 0x5555ff)
    }
    screen.text(noms[Math.trunc(etat)], ScreenPlace.Center)
    screen.subtitle("Malades : " + malades + " sur " + voisines)
}
let malades = 0
let cartes: string[] = []
let signal = 0
let proche = false
let noms = ["Saine", "Malade", "Guérie"]
let nom = radio.name()
radio.listen(true)
let etat = 0
let secondes = 0
devenir(0)
afficher(0, 0)
let derniere = control.millis()
forever(function () {
    if (buttons.check(BoardButton.A, ButtonState.WasPressed)) {
        devenir(1)
    }
    if (buttons.check(BoardButton.B, ButtonState.WasPressed)) {
        devenir(2)
    }
    if (buttons.check(BoardButton.Menu, ButtonState.WasPressed)) {
        devenir(0)
    }
    if (control.millis() - derniere >= 1000) {
        derniere = control.millis()
        secondes = secondes + 1
        malades = 0
        cartes = radio.boardsNearby()
        for (let carte of cartes) {
            if (radio.isHeard(carte) && radio.numberOf(carte) == 1) {
                malades = malades + 1
                signal = radio.signal(carte)
                proche = radio.isHeard(carte) && signal >= -80
                if (etat == 0 && proche) {
                    if (randint(1, 10) == 1) {
                        devenir(1)
                    }
                }
            }
        }
        if (etat == 1 && secondes >= 20) {
            devenir(2)
        }
        console.logValue("Malades", malades)
        afficher(malades, cartes.length)
    }
    pause(50)
})
