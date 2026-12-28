let activite = ""
let activites = ["Dessiner", "Lire", "Danser", "Ranger", "Coder", "Dormir"]
screen.clear()
screen.title("Que faire ?")
screen.subtitle("Bouton A")
forever(function () {
    if (buttons.check(BoardButton.A, ButtonState.WasPressed)) {
        activite = activites._pickRandom()
        console.log(activite)
        screen.clear()
        screen.title("Que faire ?")
        screen.text(activite, ScreenPlace.Center)
        screen.subtitle("Bouton A")
    }
    pause(50)
})
