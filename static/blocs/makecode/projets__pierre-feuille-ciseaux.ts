function inviter() {
    screen.clear()
    screen.title("À toi")
    screen.text("Feuille", ScreenPlace.Center)
    screen.text("Pierre", ScreenPlace.Left)
    screen.text("Ciseaux", ScreenPlace.Right)
    screen.subtitle(mes_points + " - " + ses_points)
}
let bouton = 0
let moi = 0
let autre = 0
let ecart = 0
let noms = ["Pierre", "Feuille", "Ciseaux"]
let mes_points = 0
let ses_points = 0
forever(function () {
    inviter()
    bouton = buttons.nextPress()
    moi = -1
    if (bouton == buttons.button(BoardButton.Left)) {
        moi = 0
    } else if (bouton == buttons.button(BoardButton.Up)) {
        moi = 1
    } else if (bouton == buttons.button(BoardButton.Right)) {
        moi = 2
    }
    if (moi >= 0) {
        autre = randint(0, 2)
        ecart = ((moi - autre) % 3 + 3) % 3
        screen.clear()
        screen.title(noms[Math.trunc(autre)])
        if (ecart == 0) {
            screen.text("Égalité", ScreenPlace.Center, 2, 0xffff55)
            music.playTone(440, 200)
        } else if (ecart == 1) {
            mes_points = mes_points + 1
            screen.text("Gagné !", ScreenPlace.Center, 2, 0x77ff77)
            music.playTone(880, 300)
        } else {
            ses_points = ses_points + 1
            screen.text("Perdu", ScreenPlace.Center, 2, 0xff5555)
            music.playTone(200, 400)
        }
        screen.subtitle(mes_points + " - " + ses_points)
        console.log(noms[Math.trunc(moi)] + " contre " + noms[Math.trunc(autre)])
        pause(2000)
    }
})
