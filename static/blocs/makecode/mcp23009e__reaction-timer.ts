function afficher(titre: string, texte: string) {
    screen.clear()
    screen.title(titre)
    screen.text(texte, ScreenPlace.Center)
}
let debut = 0
let reaction = 0
let oublier = false
let temps: number[] = []
let manche = 1
while (manche <= 5) {
    afficher("Manche " + manche, "Attendre...")
    pause(randint(1000, 5000))
    if (buttons.check(BoardButton.A, ButtonState.WasPressed)) {
        afficher("Trop tôt !", "Manche perdue")
    } else {
        afficher("Bouton A", "GO !")
        debut = control.millis()
        while (!buttons.check(BoardButton.A, ButtonState.WasPressed)) {
            pause(1)
        }
        reaction = control.millis() - debut
        temps.push(reaction)
        console.log("Temps de réaction : " + reaction + " ms")
        afficher("Temps", reaction + " ms")
    }
    pause(1500)
    oublier = buttons.check(BoardButton.A, ButtonState.WasPressed)
    manche += 1
}
if (temps.length > 0) {
    console.log("Meilleur : " + extras.listValue(ListValue.Smallest, temps) + " ms")
    afficher("Meilleur temps", extras.listValue(ListValue.Smallest, temps) + " ms")
} else {
    afficher("Fini", "Aucun temps")
}
