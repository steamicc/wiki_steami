function dessiner(besoin: string, humeur: number, choix: number) {
    screen.clear()
    screen.title(besoin)
    screen.showFace(humeur, ScreenSize.Small)
    if (choix == 0) {
        screen.subtitle("> manger" + extras.newLine() + "jouer")
    } else {
        screen.subtitle("manger" + extras.newLine() + "> jouer")
    }
}
function demander(besoin: string) {
    let choix = 0
    let debut = control.millis()
    while (control.millis() - debut < 5000) {
        if (buttons.check(BoardButton.Up, ButtonState.WasPressed) || buttons.check(BoardButton.Down, ButtonState.WasPressed)) {
            choix = 1 - choix
        }
        if (buttons.check(BoardButton.A, ButtonState.WasPressed)) {
            return choix
        }
        dessiner(besoin, screen.faceValue(ScreenFace.Sad), choix)
        pause(50)
    }
    return -1
}
function montrer(texte: string, humeur: number) {
    screen.clear()
    screen.title(texte)
    screen.showFace(humeur, ScreenSize.Small)
    screen.subtitle("Énergie : " + sensors.battery(BatteryValue.Charge) + " %")
}
let besoin = 0
let besoins = ["J'ai faim", "Je m'ennuie"]
let points = 0
while (sensors.battery(BatteryValue.Charge) >= 10) {
    montrer("Tout va bien", screen.faceValue(ScreenFace.Sleeping))
    pause(1000)
    besoin = randint(0, 1)
    music.tone(400, 300)
    if (demander(besoins[Math.trunc(besoin)]) == besoin) {
        points = points + 1
        music.tone(1000, 300)
        montrer("Merci !", screen.faceValue(ScreenFace.Happy))
    } else {
        music.tone(200, 500)
        montrer("Raté", screen.faceValue(ScreenFace.Angry))
    }
    console.log("Points : " + points)
    pause(2000)
}
montrer("Bonne nuit", screen.faceValue(ScreenFace.Sleeping))
