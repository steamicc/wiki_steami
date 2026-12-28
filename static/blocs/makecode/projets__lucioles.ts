function dessiner(allumee: boolean, voisines: number) {
    screen.clear()
    screen.circle(ScreenShape.Filled, 64, 46, 13, 0x444444)
    if (allumee) {
        screen.circle(ScreenShape.Filled, 64, 74, 21, 0xffff55)
    } else {
        screen.circle(ScreenShape.Filled, 64, 74, 21, 0x444444)
    }
    screen.subtitle("Voisines : " + voisines)
}
let cartes: string[] = []
let somme = 0
let nombre = 0
let passe = 0
let ecart = 0
let nom = radio.name()
radio.listen(true)
let eclats = 0
let avant = 0
let allumee = false
let avance = randint(0, 3000)
let depart = control.millis()
dessiner(false, 0)
forever(function () {
    cartes = radio.boardsNearby()
    somme = 0
    for (let carte of cartes) {
        nombre = radio.numberOf(carte)
        if (radio.isHeard(carte)) {
            somme = somme + nombre
        }
    }
    passe = control.millis() - depart + avance
    if (somme != avant) {
        avant = somme
        ecart = ((1825 - passe) % 3000 + 3000) % 3000 - 1500
        avance = avance + 0.3 * ecart
    }
    if (passe >= 3000) {
        depart = control.millis()
        avance = 0
        eclats = (eclats + 1) % 1000
        radio.announceNamed(nom, eclats)
        console.log("Éclat " + eclats)
        allumee = true
        leds.setLed(LedColor.Green, true)
        dessiner(true, cartes.length)
    } else if (allumee && passe >= 400) {
        allumee = false
        leds.setLed(LedColor.Green, false)
        dessiner(false, cartes.length)
    }
    pause(20)
})
