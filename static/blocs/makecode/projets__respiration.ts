function dessiner(texte: string, rayon: number) {
    screen.clear()
    screen.circle(ScreenShape.Filled, 64, 64, rayon, 0x5555ff)
    screen.text(texte, ScreenPlace.Center)
}
let rayon = 0
forever(function () {
    rayon = 20
    while (rayon <= 57) {
        dessiner("Inspire", rayon)
        pause(60)
        rayon += 1
    }
    dessiner("Bloque", 57)
    pause(2000)
    rayon = 57
    while (rayon > 19) {
        dessiner("Souffle", rayon)
        pause(110)
        rayon += -1
    }
})
