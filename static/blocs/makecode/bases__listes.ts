let planete = ""
let planetes = ["Mercure", "Vénus", "Terre", "Mars", "Jupiter", "Saturne", "Uranus", "Neptune"]
let rang = 0
buttons.onEvent(BoardButton.Right, ButtonEvent.Pressed, function () {
    rang = (rang + 1) % planetes.length
})
buttons.onEvent(BoardButton.Left, ButtonEvent.Pressed, function () {
    rang = (rang - 1 + planetes.length) % planetes.length
})
forever(function () {
    planete = planetes[rang]
    screen.clear()
    screen.title("Planètes")
    screen.text(planete, ScreenPlace.Center)
    screen.subtitle(rang + 1 + " sur " + planetes.length)
    pause(50)
})
