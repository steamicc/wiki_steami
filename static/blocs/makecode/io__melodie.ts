let melodie: number[][] = []
let JOYEUSE = [[523, 200], [659, 200], [784, 300], [659, 200], [784, 200], [880, 300], [0, 100], [784, 150], [880, 150], [988, 400], [0, 100], [880, 200], [784, 200], [659, 300]]
let TRISTE = [[659, 400], [0, 100], [587, 300], [0, 100], [523, 500], [0, 100], [494, 400], [523, 600], [0, 200], [440, 300], [392, 600], [0, 200], [440, 300]]
let EPIQUE = [[440, 100], [523, 100], [659, 200], [784, 200], [988, 300], [880, 100], [784, 100], [659, 200], [0, 100], [659, 100], [784, 100], [988, 300], [1047, 400], [988, 150], [880, 150], [784, 300]]
console.log("A : joyeuse, B : triste, MENU : épique")
forever(function () {
    melodie = []
    if (buttons.check(BoardButton.A, ButtonState.WasPressed)) {
        console.log("Mélodie joyeuse")
        melodie = JOYEUSE
    }
    if (buttons.check(BoardButton.B, ButtonState.WasPressed)) {
        console.log("Mélodie triste")
        melodie = TRISTE
    }
    if (buttons.check(BoardButton.Menu, ButtonState.WasPressed)) {
        console.log("Mélodie épique")
        melodie = EPIQUE
    }
    for (let note_ of melodie) {
        if (note_[0] > 0) {
            music.playTone(note_[0], note_[1])
        }
        pause(note_[1])
    }
    pause(10)
})
