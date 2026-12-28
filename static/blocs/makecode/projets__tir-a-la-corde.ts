function dessiner(noeud: number) {
    screen.clear()
    screen.rectangle(ScreenShape.Filled, 20, 63, 88, 3, 0xbbbbbb)
    screen.circle(ScreenShape.Filled, 16, 64, 8, 0xff5555)
    screen.circle(ScreenShape.Filled, 112, 64, 8, 0x5555ff)
    screen.circle(ScreenShape.Filled, 64 + 3 * noeud, 64, 6, 0xffffff)
    screen.subtitle("A          B")
}
let noeud = 0
forever(function () {
    noeud = 0
    dessiner(noeud)
    while (Math.abs(noeud) < 12) {
        if (buttons.check(BoardButton.A, ButtonState.WasPressed)) {
            noeud = noeud - 1
            dessiner(noeud)
        }
        if (buttons.check(BoardButton.B, ButtonState.WasPressed)) {
            noeud = noeud + 1
            dessiner(noeud)
        }
        pause(5)
    }
    music.tone(1320, 500)
    screen.clear()
    if (noeud < 0) {
        screen.title("A gagne !")
    } else {
        screen.title("B gagne !")
    }
    screen.face(ScreenFace.Happy, ScreenSize.Small)
    screen.subtitle("Menu : rejouer")
    while (!buttons.check(BoardButton.Menu, ButtonState.WasPressed)) {
        pause(50)
    }
})
