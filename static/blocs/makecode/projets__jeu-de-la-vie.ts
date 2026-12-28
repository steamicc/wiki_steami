function semer() {
    vivantes = []
    for (let count = 0; count < 144; count++) {
        if (randint(1, 10) <= 3) {
            vivantes.push(1)
        } else {
            vivantes.push(0)
        }
    }
}
function generation() {
    let avant = 0
    let apres = 0
    let suivantes: number[] = []
    screen.clear()
    for (let case_ = 0; case_ <= 143; case_++) {
        avant = vivantes[Math.trunc((case_ - 13 + 144) % 144)] + (vivantes[Math.trunc((case_ - 12 + 144) % 144)] + (vivantes[Math.trunc((case_ - 11 + 144) % 144)] + vivantes[Math.trunc((case_ - 1 + 144) % 144)]))
        apres = vivantes[Math.trunc((case_ + 1) % 144)] + (vivantes[Math.trunc((case_ + 11) % 144)] + (vivantes[Math.trunc((case_ + 12) % 144)] + vivantes[Math.trunc((case_ + 13) % 144)]))
        if (avant + apres == 3 || avant + (apres + vivantes[Math.trunc(case_)]) == 3) {
            suivantes.push(1)
        } else {
            suivantes.push(0)
        }
        if (vivantes[Math.trunc(case_)] == 1) {
            screen.rectangle(ScreenShape.Filled, 4 + 10 * (case_ % 12), 4 + 10 * Math.floor(case_ / 12), 9, 9, 0x77ff77)
        }
    }
    screen.subtitle("Tour " + numero)
    vivantes = suivantes
}
let vivantes: number[] = []
let numero = 0
let pause_ = false
semer()
forever(function () {
    if (buttons.check(BoardButton.A, ButtonState.WasPressed)) {
        semer()
        numero = 0
    }
    if (buttons.check(BoardButton.B, ButtonState.WasPressed)) {
        pause_ = !pause_
    }
    if (!pause_) {
        generation()
        numero = numero + 1
    }
    pause(50)
})
