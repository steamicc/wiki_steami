function montrer(couleur: string, duree_ms: number) {
    if (couleur == "rouge") {
        leds.setLed(LedColor.Red, true)
    } else {
        leds.setLed(LedColor.Blue, true)
    }
    pause(duree_ms)
    leds.setLedRGBOff()
}
let bouton = 0
let choix = ""
let tirage = ""
forever(function () {
    console.log("Rouge (A) ou bleu (B) ?")
    bouton = 0
    while (!(bouton == buttons.button(BoardButton.A) || bouton == buttons.button(BoardButton.B))) {
        bouton = buttons.nextPress()
    }
    if (bouton == buttons.button(BoardButton.A)) {
        choix = "rouge"
    } else {
        choix = "bleu"
    }
    montrer(choix, 500)
    pause(500)
    if (randint(1, 2) == 1) {
        tirage = "rouge"
    } else {
        tirage = "bleu"
    }
    montrer(tirage, 1000)
    if (choix == tirage) {
        console.log("Gagné !")
    } else {
        console.log("Perdu !")
    }
    pause(500)
})
