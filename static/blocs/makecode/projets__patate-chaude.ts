function annoncer() {
    radio.announceText(passe + ":" + porteur + ":" + reste)
}
function donner(secondes: number) {
    let autres = radio.boardsNearby()
    if (autres.length > 0) {
        passe = passe + 1
        porteur = autres._pickRandom()
        porteur = porteur.substr(porteur.length - 4, 4)
        reste = secondes
        console.log("Patate pour " + porteur)
        annoncer()
    }
}
function ecouter() {
    let morceaux: string[] = []
    for (let carte of radio.boardsNearby()) {
        morceaux = radio.textOf(carte).split(":")
        if (morceaux.length == 3) {
            if (parseInt(morceaux[0]) > passe) {
                passe = parseInt(morceaux[0])
                porteur = morceaux[1]
                reste = parseInt(morceaux[2])
                annoncer()
            }
        }
    }
}
function afficher() {
    screen.clear()
    screen.title(moi)
    if (passe == 0) {
        screen.text("A : lancer", ScreenPlace.Center)
        screen.subtitle("Autres : " + radio.boardsNearby().length)
    } else if (reste == 0) {
        screen.text(porteur + " a perdu", ScreenPlace.Center, 1, 0xff5555)
    } else if (porteur == moi) {
        screen.circle(ScreenShape.Filled, 64, 64, 30, 0xffff55)
        screen.subtitle("A : passer !")
    } else {
        screen.text("Ouf...", ScreenPlace.Center, 1, 0x77ff77)
        screen.subtitle("Chez " + porteur)
    }
}
let nom = radio.name()
let moi = nom.substr(nom.length - 4, 4)
let passe = 0
let porteur = "-"
let reste = 0
radio.listen(true)
annoncer()
let seconde = control.millis()
forever(function () {
    ecouter()
    if (buttons.check(BoardButton.A, ButtonState.WasPressed)) {
        if (passe == 0 || reste == 0) {
            donner(randint(15, 30))
        } else if (porteur == moi && reste > 1) {
            donner(reste - 1)
        }
    }
    if (porteur == moi && reste > 0) {
        music.tone(660, 40)
        if (control.millis() - seconde >= 1000) {
            seconde = control.millis()
            reste = reste - 1
            if (reste == 0) {
                passe = passe + 1
                console.log("Perdu")
                annoncer()
                music.tone(150, 1000)
            }
        }
        pause(20 * reste)
    }
    afficher()
    pause(100)
})
