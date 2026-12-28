function afficher() {
    screen.clear()
    screen.title("Morse")
    screen.text(signe, ScreenPlace.Center, 2)
    screen.subtitle(texte)
}
function decoder(signe: string) {
    for (let i = 0; i <= codes.length - 1; i++) {
        if (codes[Math.trunc(i)] == signe) {
            return lettres[Math.trunc(i)]
        }
    }
    return "?"
}
let debut = 0
let lettres = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"]
let codes = [".-", "-...", "-.-.", "-..", ".", "..-.", "--.", "....", "..", ".---", "-.-", ".-..", "--", "-.", "---", ".--.", "--.-", ".-.", "...", "-", "..-", "...-", ".--", "-..-", "-.--", "--.."]
let signe = ""
let texte = ""
afficher()
forever(function () {
    if (buttons.check(BoardButton.Right, ButtonState.IsPressed)) {
        debut = control.millis()
        while (buttons.check(BoardButton.Right, ButtonState.IsPressed)) {
            music.tone(700, 50)
            pause(20)
        }
        if (control.millis() - debut < 400) {
            signe = signe + "."
        } else {
            signe = signe + "-"
        }
        afficher()
    }
    if (buttons.check(BoardButton.Left, ButtonState.WasPressed)) {
        texte = texte + decoder(signe)
        signe = ""
        console.log("Texte : " + texte)
        afficher()
    }
    if (buttons.check(BoardButton.Up, ButtonState.WasPressed)) {
        texte = texte + " "
        afficher()
    }
    if (buttons.check(BoardButton.Down, ButtonState.WasPressed)) {
        signe = ""
        afficher()
    }
    pause(10)
})
