function afficher(titre: string, texte: string) {
    screen.clear()
    screen.title(titre)
    screen.text(texte, ScreenPlace.Center)
}
let trouves = 0
let debut = 0
let mot = ""
let mots = ["Volcan", "Girafe", "Robot", "Pizza", "Fusée", "Piano", "Hibou", "Vélo", "Orage", "Cactus"]
forever(function () {
    afficher("Sur le front", "A : jouer")
    while (buttons.nextPress() != buttons.button(BoardButton.A)) {
    }
    trouves = 0
    debut = control.millis()
    while (control.millis() - debut < 60000) {
        mot = mots._pickRandom()
        afficher("Fais deviner", mot)
        while (sensors.isPosition(BoardPosition.ScreenDown) || sensors.isPosition(BoardPosition.ScreenUp)) {
            pause(50)
        }
        while (!(sensors.isPosition(BoardPosition.ScreenDown) || sensors.isPosition(BoardPosition.ScreenUp))) {
            pause(50)
        }
        if (sensors.isPosition(BoardPosition.ScreenDown)) {
            trouves = trouves + 1
            console.log("Trouvé : " + mot)
            music.tone(1320, 150)
        } else {
            console.log("Passé : " + mot)
            music.tone(220, 150)
        }
    }
    music.tone(440, 800)
    afficher("Mots trouvés", convertToText(trouves))
    pause(4000)
})
