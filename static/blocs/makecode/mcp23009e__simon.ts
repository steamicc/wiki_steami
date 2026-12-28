function montrer(direction: number, duree: number) {
    screen.clear()
    if (direction == buttons.button(BoardButton.Up)) {
        screen.text("Haut", ScreenPlace.Top)
        music.playTone(523, 200)
    } else if (direction == buttons.button(BoardButton.Down)) {
        screen.text("Bas", ScreenPlace.Bottom)
        music.playTone(262, 200)
    } else if (direction == buttons.button(BoardButton.Left)) {
        screen.text("Gauche", ScreenPlace.Left)
        music.playTone(330, 200)
    } else {
        screen.text("Droite", ScreenPlace.Right)
        music.playTone(392, 200)
    }
    pause(duree)
    screen.clear()
    pause(150)
}
function dire(titre: string, texte: string) {
    screen.clear()
    screen.title(titre)
    screen.text(texte, ScreenPlace.Center)
}
let bouton = 0
let sequence: number[] = []
let reussi = true
while (reussi) {
    dire("Simon", "Regarder")
    pause(1000)
    sequence.push([buttons.button(BoardButton.Up), buttons.button(BoardButton.Down), buttons.button(BoardButton.Left), buttons.button(BoardButton.Right)]._pickRandom())
    for (let direction of sequence) {
        montrer(direction, 500)
    }
    dire("Simon", "À toi !")
    for (let direction of sequence) {
        if (reussi) {
            bouton = buttons.nextPress()
            if (bouton == direction) {
                montrer(direction, 100)
            } else {
                reussi = false
            }
        }
    }
    pause(500)
}
console.log("Score : " + (sequence.length - 1))
music.playTone(200, 600)
dire("Perdu", "Score : " + (sequence.length - 1))
