function mesurer() {
    while (!sensors.isSoundReady()) {
        pause(1)
    }
    return sensors.soundLevel()
}
function message(ligne: string) {
    screen.clear()
    screen.title("Morse")
    screen.text(ligne, ScreenPlace.Center)
}
function decoder(signe: string) {
    for (let i = 0; i <= codes.length - 1; i++) {
        if (codes[Math.trunc(i)] == signe) {
            return lettres[Math.trunc(i)]
        }
    }
    return "?"
}
let niveau = 0
let lettres = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"]
let codes = [".-", "-...", "-.-.", "-..", ".", "..-.", "--.", "....", "..", ".---", "-.-", ".-..", "--", "-.", "---", ".--.", "--.-", ".-.", "...", "-", "..-", "...-", ".--", "-..-", "-.--", "--.."]
let signe = ""
let texte = ""
let crete = 0
let son = 0
let silence = 0
sensors.setSoundWindow(20)
message("Silence...")
let seuil = 0
for (let count = 0; count < 50; count++) {
    niveau = mesurer()
    if (niveau > seuil) {
        seuil = niveau
    }
}
seuil = seuil + 10
message("Ecoute")
forever(function () {
    niveau = mesurer()
    if (niveau > seuil && niveau > crete - 10) {
        if (niveau > crete) {
            crete = niveau
        }
        leds.setLed(LedColor.Green, true)
        son = son + 20
        silence = 0
    } else {
        leds.setLedRGBOff()
        if (son >= 200) {
            signe = signe + "-"
        } else if (son >= 40) {
            signe = signe + "."
        }
        son = 0
        silence = silence + 20
        if (silence == 1000) {
            crete = 0
        }
        if (silence == 1000 && signe != "") {
            texte = texte + decoder(signe)
            console.log("Texte : " + texte)
            screen.clear()
            screen.title(signe)
            screen.text(decoder(signe), ScreenPlace.Center, 2)
            screen.subtitle(texte)
            signe = ""
        }
    }
})
