function dessiner_case(case_: number, couleur: number) {
    screen.rectangle(ScreenShape.Filled, 19 + 7 * ((case_ % 13 + 13) % 13), 19 + 7 * Math.floor(case_ / 13), 7.5, 7.5, couleur)
}
function ouvrir(case_: number) {
    cases[Math.trunc(case_)] = 0
    dessiner_case(case_, screen.color(0x000000))
}
function remplir() {
    distances = []
    for (let index = 0; index < 169; index++) {
        distances.push(0)
    }
    cases = [2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2]
    for (let i = 0; i < 11; i++) {
        cases.push(2)
        for (let j = 0; j < 11; j++) {
            cases.push(1)
        }
        cases.push(2)
    }
    for (let k = 0; k < 13; k++) {
        cases.push(2)
    }
    screen.clear()
    screen.rectangle(ScreenShape.Filled, 26, 26, 77, 77, 0x999999)
}
function creuser() {
    let case_ = 0
    let choix: number[] = []
    let pas = 0
    let pile = [28]
    ouvrir(28)
    while (pile.length > 0) {
        case_ = pile[pile.length - 1]
        choix = []
        for (let pas of [-26, 26, -2, 2]) {
            if (cases[Math.trunc(case_ + pas)] == 1) {
                choix.push(pas)
            }
        }
        if (choix.length == 0) {
            pile.pop()
        } else {
            pas = choix._pickRandom()
            ouvrir(case_ + pas / 2)
            ouvrir(case_ + pas)
            distances[Math.trunc(case_ + pas)] = distances[Math.trunc(case_)] + 2
            pile.push(case_ + pas)
        }
    }
}
function direction() {
    let ax = sensors.acceleration(BoardAxis.X)
    let ay = sensors.acceleration(BoardAxis.Y)
    if (Math.abs(ax) < 0.3 && Math.abs(ay) < 0.3) {
        return 0
    }
    if (Math.abs(ax) >= Math.abs(ay)) {
        if (ax > 0) {
            return -13
        }
        return 13
    }
    if (ay > 0) {
        return 1
    }
    return -1
}
let joueur = 0
let pas = 0
let mouvement = 0
let cases: number[] = []
let distances: number[] = []
forever(function () {
    remplir()
    creuser()
    joueur = 28
    pas = 0
    dessiner_case(140, screen.color(0x77ff77))
    dessiner_case(joueur, screen.color(0xffff55))
    while (joueur != 140) {
        mouvement = direction()
        if (mouvement != 0 && cases[Math.trunc(joueur + mouvement)] == 0) {
            dessiner_case(joueur, screen.color(0x000000))
            joueur = joueur + mouvement
            dessiner_case(joueur, screen.color(0xffff55))
            pas = pas + 1
        }
        pause(200)
    }
    console.log("Sorti en " + pas + " pas, minimum " + distances[140])
    music.tone(880, 400)
    screen.clear()
    screen.title("Sorti !", 0x77ff77)
    screen.value(pas, "pas")
    screen.subtitle("Minimum : " + distances[140])
    pause(4000)
})
