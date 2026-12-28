function afficher(titre: string, texte: string) {
    screen.clear()
    screen.title(titre)
    screen.text(texte, ScreenPlace.Center)
}
let bouton = 0
let attendu = 0
let secret = [buttons.button(BoardButton.Up), buttons.button(BoardButton.Up), buttons.button(BoardButton.Down), buttons.button(BoardButton.Left), buttons.button(BoardButton.Right)]
let rang = 0
afficher("Serrure", "Fermée")
forever(function () {
    bouton = buttons.nextPress()
    attendu = secret[Math.trunc(rang)]
    if (bouton == attendu) {
        rang = rang + 1
        music.tone(880, 60)
        afficher("Serrure", rang + " sur " + secret.length)
    } else {
        rang = 0
        music.tone(200, 300)
        afficher("FAUX", "Recommencer")
    }
    if (rang == secret.length) {
        console.log("OUVERT")
        leds.setLed(LedColor.Green, true)
        music.tone(1320, 400)
        afficher("OUVERT", "Bravo !")
        pause(2000)
        leds.setLed(LedColor.Green, false)
        rang = 0
        afficher("Serrure", "Fermée")
    }
})
