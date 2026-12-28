function jouer(titre: string, notes: number[], durees: number[]) {
    console.log(titre)
    screen.clear()
    screen.text(titre, ScreenPlace.Center)
    for (let i = 0; i <= notes.length - 1; i++) {
        music.playTone(notes[Math.trunc(i)], durees[Math.trunc(i)])
        pause(Math.trunc(1.3 * durees[Math.trunc(i)]))
    }
}
function accueil() {
    screen.clear()
    screen.title("Musique")
    screen.text("Choisir", ScreenPlace.Center)
    screen.subtitle("avec la croix")
}
let bouton = 0
forever(function () {
    accueil()
    bouton = buttons.nextPress()
    if (bouton == buttons.button(BoardButton.Up)) {
        jouer("Clair de lune", [523, 523, 523, 587, 659, 587, 523, 659, 587, 587, 523], [250, 250, 250, 250, 500, 500, 250, 250, 250, 250, 700])
    } else if (bouton == buttons.button(BoardButton.Right)) {
        jouer("Frère Jacques", [523, 587, 659, 523, 523, 587, 659, 523, 659, 698, 784, 659, 698, 784], [300, 300, 300, 300, 300, 300, 300, 300, 300, 300, 600, 300, 300, 600])
    } else if (bouton == buttons.button(BoardButton.Down)) {
        jouer("Ode à la joie", [659, 659, 698, 784, 784, 698, 659, 587, 523, 523, 587, 659, 659, 587, 587], [300, 300, 300, 300, 300, 300, 300, 300, 300, 300, 300, 300, 450, 150, 600])
    } else if (bouton == buttons.button(BoardButton.Left)) {
        jouer("Korobeïniki", [659, 494, 523, 587, 523, 494, 440, 440, 523, 659, 587, 523, 494, 523, 587, 659, 523, 440, 440], [400, 200, 200, 400, 200, 200, 400, 200, 200, 400, 200, 200, 600, 200, 400, 400, 400, 400, 600])
    }
})
