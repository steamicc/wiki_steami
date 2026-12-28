let planete = ""
let planetes = ["Mercure", "Vénus", "Terre", "Mars", "Jupiter", "Saturne", "Uranus", "Neptune"]
let rang = 0
forever(function () {
    if (buttons.check(BoardButton.Right, ButtonState.WasPressed)) {
        rang = (rang + 1) % planetes.length
    }
    if (buttons.check(BoardButton.Left, ButtonState.WasPressed)) {
        rang = (rang - 1 + planetes.length) % planetes.length
    }
    planete = planetes[Math.trunc(rang)]
    screen.clear()
    screen.title("Planètes")
    screen.text(planete, ScreenPlace.Center)
    screen.subtitle(rang + 1 + " sur " + planetes.length)
    pause(50)
})
