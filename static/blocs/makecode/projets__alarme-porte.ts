function afficher(titre: string, texte: string, couleur: number) {
    screen.clear()
    screen.title(titre)
    screen.text(texte, ScreenPlace.Center, 2, couleur)
}
function attendre(consigne: string) {
    afficher("Puis A", consigne, screen.color(0x999999))
    while (buttons.nextPress() != buttons.button(BoardButton.A)) {
    }
}
function mesurer() {
    let x = 0
    let y = 0
    let z = 0
    for (let count = 0; count < 10; count++) {
        x = x + sensors.magneticField(BoardAxis.X) / 10
        y = y + sensors.magneticField(BoardAxis.Y) / 10
        z = z + sensors.magneticField(BoardAxis.Z) / 10
        pause(50)
    }
    return [x, y, z]
}
function ecart(champ: number[]) {
    let dx = Math.abs(sensors.magneticField(BoardAxis.X) - champ[0])
    let dy = Math.abs(sensors.magneticField(BoardAxis.Y) - champ[1])
    let dz = Math.abs(sensors.magneticField(BoardAxis.Z) - champ[2])
    return dx + (dy + dz)
}
function surveiller() {
    let ouvert: number[] = []
    let change = 0
    let effet = 0
    while (effet < 2 * limite) {
        attendre("Ouvrir")
        ouvert = mesurer()
        attendre("Fermer")
        effet = ecart(ouvert)
        if (effet < 2 * limite) {
            afficher("Aimant", "Trop loin", screen.color(0xff5555))
            pause(2000)
        }
    }
    while (true) {
        change = ecart(ouvert)
        if (change > 2 * limite) {
            radio.announceNamed("Porte", 0)
            afficher("Capteur", "Fermée", screen.color(0x77ff77))
        } else if (change < limite) {
            radio.announceNamed("Porte", 1)
            afficher("Capteur", "Ouverte", screen.color(0xff5555))
        }
        pause(200)
    }
}
function recevoir() {
    let etat = 0
    radio.listen(true)
    let silence = false
    while (true) {
        etat = radio.numberOf("Porte")
        if (radio.isHeard("Porte") && etat == 1) {
            afficher("Alarme", "Ouverte", screen.color(0xff5555))
            if (buttons.check(BoardButton.A, ButtonState.WasPressed)) {
                silence = true
            }
            if (!silence) {
                music.playTone(1200, 120)
            }
        } else if (radio.isHeard("Porte") && etat == 0) {
            afficher("Alarme", "Fermée", screen.color(0x77ff77))
            silence = false
        } else {
            afficher("Alarme", "Muet", screen.color(0x999999))
        }
        pause(200)
    }
}
let limite = 350
screen.clear()
screen.title("Alarme")
screen.text("A : la porte", ScreenPlace.Center)
screen.subtitle("B : avec moi")
if (buttons.nextPress() == buttons.button(BoardButton.B)) {
    recevoir()
} else {
    surveiller()
}
