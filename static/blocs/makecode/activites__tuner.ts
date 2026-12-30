function chercher_note(hertz: number) {
    let midi = 69 + 12 * Math.naturalLog(hertz / 440) / Math.naturalLog(2)
    let proche = Math.round(midi)
    cents = Math.round((midi - proche) * 100)
    nom = NOMS_NOTES[proche % 12] + (Math.idiv(proche, 12) - 1)
}
function dessiner(hertz: number, note_lue: string, ecart: number) {
    let signe = ""
    screen.clear()
    screen.title("ACCORDEUR")
    if (note_lue.length > 0) {
        if (Math.abs(ecart) <= JUSTE_CENTS) {
            screen.text(note_lue, ScreenPlace.Center, 2, 0x77ff77)
        } else {
            screen.text(note_lue, ScreenPlace.Center, 2, 0xffff55)
        }
        if (ecart >= 0) {
            signe = "+"
        }
        screen.subtitle(Math.roundDecimals(hertz, 1) + " Hz" + extras.newLine() + signe + ecart + " cents")
        console.log(Math.roundDecimals(hertz, 1) + " Hz  " + note_lue + " " + signe + ecart + " cents")
    } else {
        screen.text("--", ScreenPlace.Center, 2, 0x999999)
        screen.subtitle("Jouer une note")
    }
}
let hz = 0
let cents = 0
let nom = ""
let precedente = ""
let JUSTE_CENTS = 5
let NOMS_NOTES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"]
if (!sensors.isReady(BoardSensor.Microphone)) {
    console.log("Pas de microphone : " + sensors.about(SensorDetail.State, BoardSensor.Microphone))
    screen.clear()
    screen.title("ACCORDEUR")
    screen.subtitle("Pas de micro" + extras.newLine() + sensors.about(SensorDetail.State, BoardSensor.Microphone))
    while (true) {
        pause(1000)
    }
}
console.log("Faire un son : siffler, chanter ou jouer une note.")
forever(function () {
    hz = sensors.soundFrequency(60)
    nom = ""
    cents = 0
    if (hz >= 100) {
        chercher_note(hz)
    }
    if (nom == precedente) {
        dessiner(hz, nom, cents)
    } else {
        dessiner(hz, "", cents)
    }
    precedente = nom
    pause(100)
})
