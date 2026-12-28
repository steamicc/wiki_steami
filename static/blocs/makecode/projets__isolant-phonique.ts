function mesurer(titre: string) {
    screen.clear()
    screen.title(titre)
    screen.text("Chut...", ScreenPlace.Center)
    pause(500)
    let somme = 0
    for (let count = 0; count < 60; count++) {
        somme = somme + sensors.soundLevel()
        pause(50)
    }
    return somme / 60
}
function signaler_panne() {
    console.log("Le microphone ne répond pas")
    screen.clear()
    screen.text("Pas de mesure", ScreenPlace.Center)
}
function afficher(reference: number, ecarts: number[], numero: number) {
    let hauteur = 0
    screen.clear()
    screen.title("Réf. " + Math.round(reference) + " dB")
    screen.line(28, 88, 100, 88, 0x999999)
    let x = 28
    for (let ecart of ecarts) {
        hauteur = 1.5 * Math.max(0, Math.min(ecart, 30))
        screen.rectangle(ScreenShape.Filled, x + 1, 88 - hauteur, 10, hauteur, 0x77ff77)
        x = x + 12
    }
    if (ecarts.length == 0) {
        screen.subtitle("B : avec isolant")
    } else {
        screen.subtitle("No " + numero + " : " + (0 - Math.round(ecarts[ecarts.length - 1])) + " dB")
    }
}
let niveau = 0
let reference = 0
let ecarts: number[] = []
let numero = 0
screen.clear()
screen.title("Isolant")
screen.text("A : sans rien", ScreenPlace.Center)
forever(function () {
    if (buttons.check(BoardButton.A, ButtonState.WasPressed)) {
        niveau = mesurer("Sans rien")
        if (niveau > 0) {
            reference = niveau
            ecarts = []
            numero = 0
            console.log("Référence : " + Math.roundDecimals(reference, 1) + " dB")
            afficher(reference, ecarts, numero)
        } else {
            signaler_panne()
        }
    }
    if (buttons.check(BoardButton.B, ButtonState.WasPressed) && reference > 0) {
        niveau = mesurer("Avec isolant")
        if (niveau > 0) {
            ecarts.push(reference - niveau)
            if (ecarts.length > 6) {
                ecarts.shift()
            }
            numero = numero + 1
            console.log("Écart : " + Math.roundDecimals(ecarts[ecarts.length - 1], 1) + " dB")
            afficher(reference, ecarts, numero)
        } else {
            signaler_panne()
        }
    }
    pause(50)
})
