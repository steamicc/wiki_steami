function place_libre(forme: number[], ligne: number, colonne: number) {
    let rang = 0
    let case_x = 0
    let rangee: number[] = []
    for (let carre of forme) {
        rang = ligne - Math.floor(carre / 4)
        case_x = colonne + (carre % 4 + 4) % 4
        if (rang < 0 || case_x < 0 || case_x > 9) {
            return false
        }
        rangee = grille[Math.trunc(rang)]
        if (rangee[Math.trunc(case_x)] == 1) {
            return false
        }
    }
    return true
}
function tourner(forme: number[]) {
    let nouvelle: number[] = []
    for (let carre of forme) {
        nouvelle.push(4 * ((carre % 4 + 4) % 4) + (cote - (1 + Math.floor(carre / 4))))
    }
    return nouvelle
}
function dessiner(forme: number[], ligne: number, colonne: number) {
    let case_ = 0
    for (let case_ of trace) {
        screen.rectangle(ScreenShape.Filled, 39 + 5 * ((case_ % 10 + 10) % 10), 109 - 5 * Math.floor(case_ / 10), 4, 4, 0x000000)
    }
    trace = []
    for (let carre of forme) {
        case_ = 10 * (ligne - Math.floor(carre / 4)) + (colonne + (carre % 4 + 4) % 4)
        trace.push(case_)
        screen.rectangle(ScreenShape.Filled, 39 + 5 * ((case_ % 10 + 10) % 10), 109 - 5 * Math.floor(case_ / 10), 4, 4, 0xffff55)
    }
}
function dessiner_grille() {
    let rangee: number[] = []
    screen.clear()
    screen.rectangle(ScreenShape.Outline, 38, 13, 51, 101, 0x999999)
    screen.text(convertToText(score), ScreenPlace.Right)
    for (let rang = 0; rang <= 19; rang++) {
        rangee = grille[Math.trunc(rang)]
        for (let case_x = 0; case_x <= 9; case_x++) {
            if (rangee[Math.trunc(case_x)] == 1) {
                screen.rectangle(ScreenShape.Filled, 39 + 5 * case_x, 109 - 5 * rang, 4, 4, 0x77ff77)
            }
        }
    }
}
function poser() {
    let rangee: number[] = []
    for (let case_ of trace) {
        rangee = grille[Math.trunc(Math.floor(case_ / 10))]
        rangee[Math.trunc((case_ % 10 + 10) % 10)] = 1
    }
    trace = []
    let pleines = 0
    let rang = 19
    while (rang > -1) {
        if (extras.listValue(ListValue.Smallest, grille[Math.trunc(rang)]) == 1) {
            grille.removeAt(Math.trunc(rang))
            grille.push([0, 0, 0, 0, 0, 0, 0, 0, 0, 0])
            pleines = pleines + 1
        }
        rang -= 1
    }
    if (pleines > 0) {
        score = score + pleines
        music.playTone(880, 200)
        dessiner_grille()
    }
}
let grille: number[][] = []
let trace: number[] = []
let score = 0
let perdu = false
let numero = 0
let forme: number[] = []
let cote = 0
let ligne = 0
let colonne = 0
let tombe = false
let chute = 0
let penche = 0
let formes = [[0, 1, 2, 3], [0, 1, 4, 5], [1, 4, 5, 6], [1, 2, 4, 5], [0, 1, 5, 6], [0, 4, 5, 6], [2, 4, 5, 6]]
forever(function () {
    grille = []
    for (let count = 0; count < 20; count++) {
        grille.push([0, 0, 0, 0, 0, 0, 0, 0, 0, 0])
    }
    trace = []
    score = 0
    dessiner_grille()
    perdu = false
    while (!perdu) {
        numero = randint(0, 6)
        forme = formes[Math.trunc(numero)]
        cote = 3
        if (numero == 0) {
            cote = 4
        } else if (numero == 1) {
            cote = 2
        }
        ligne = 19
        colonne = 3
        perdu = !place_libre(forme, ligne, colonne)
        tombe = !perdu
        chute = control.millis()
        while (tombe) {
            penche = sensors.acceleration(BoardAxis.Y)
            if (penche > 0.35 && place_libre(forme, ligne, colonne + 1)) {
                colonne = colonne + 1
            }
            if (penche < -0.35 && place_libre(forme, ligne, colonne - 1)) {
                colonne = colonne - 1
            }
            if (buttons.check(BoardButton.B, ButtonState.WasPressed) && place_libre(tourner(forme), ligne, colonne)) {
                forme = tourner(forme)
            }
            if (buttons.check(BoardButton.A, ButtonState.WasPressed)) {
                while (place_libre(forme, ligne - 1, colonne)) {
                    ligne = ligne - 1
                }
            }
            dessiner(forme, ligne, colonne)
            if (control.millis() - chute > 500) {
                chute = control.millis()
                if (place_libre(forme, ligne - 1, colonne)) {
                    ligne = ligne - 1
                } else {
                    poser()
                    tombe = false
                }
            }
            pause(100)
        }
    }
    console.log("Lignes : " + score)
    music.playTone(150, 600)
    screen.clear()
    screen.title("Perdu", 0xff5555)
    screen.value(score, "lignes")
    screen.subtitle("B : rejouer")
    while (buttons.nextPress() != buttons.button(BoardButton.B)) {
    }
})
