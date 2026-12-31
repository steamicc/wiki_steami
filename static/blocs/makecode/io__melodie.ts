function jouer(melodie: number[][]) {
    let frequence = 0
    let duree = 0
    for (let paire of melodie) {
        frequence = paire[0]
        duree = paire[1]
        if (frequence > 0) {
            music.tone(frequence, duree)
        }
        pause(duree)
    }
}
let bouton = 0
let JOYEUSE = [[523, 200], [659, 200], [784, 300], [659, 200], [784, 200], [880, 300], [0, 100], [784, 150], [880, 150], [988, 400], [0, 100], [880, 200], [784, 200], [659, 300]]
let TRISTE = [[659, 400], [0, 100], [587, 300], [0, 100], [523, 500], [0, 100], [494, 400], [523, 600], [0, 200], [440, 300], [392, 600], [0, 200], [440, 300]]
let EPIQUE = [[440, 100], [523, 100], [659, 200], [784, 200], [988, 300], [880, 100], [784, 100], [659, 200], [0, 100], [659, 100], [784, 100], [988, 300], [1047, 400], [988, 150], [880, 150], [784, 300]]
console.log("A : joyeuse, B : triste, MENU : épique")
forever(function () {
    bouton = buttons.nextPress()
    if (bouton == buttons.button(BoardButton.A)) {
        console.log("Mélodie joyeuse")
        jouer(JOYEUSE)
    } else if (bouton == buttons.button(BoardButton.B)) {
        console.log("Mélodie triste")
        jouer(TRISTE)
    } else if (bouton == buttons.button(BoardButton.Menu)) {
        console.log("Mélodie épique")
        jouer(EPIQUE)
    }
})
