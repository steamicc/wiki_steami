function note_de(hz: number) {
    let logarithme = Math.naturalLog(hz / 440) / Math.naturalLog(2)
    let midi = 69 + 12 * logarithme
    let proche = Math.round(midi)
    cents = Math.round((midi - proche) * 100)
    let indice = (proche % 12 + 12) % 12
    let lettre = noms_notes[Math.trunc(indice)]
    let octave = Math.floor(proche / 12) - 1
    nom_note = lettre + octave
}
function dessiner(hz: number, nom: string, ecart: number) {
    let signe = ""
    screen.clear()
    screen.title("ACCORDEUR")
    if (nom != "") {
        if (ecart >= 0) {
            signe = "+"
        } else {
            signe = ""
        }
        screen.text(nom, ScreenPlace.Center, 2)
        screen.subtitle(Math.roundDecimals(hz, 1) + " Hz" + extras.newLine() + signe + ecart + " cents")
        console.log(Math.roundDecimals(hz, 1) + " Hz  " + nom + " " + signe + ecart + " cents")
    } else {
        screen.text("--", ScreenPlace.Center, 2)
        screen.subtitle("Jouer une note")
    }
}
let hz = 0
let nom_affiche = ""
let noms_notes = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"]
let nom_note = ""
let cents = 0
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
let precedente = ""
forever(function () {
    hz = sensors.soundFrequency()
    nom_note = ""
    cents = 0
    if (hz >= 100) {
        note_de(hz)
    }
    if (nom_note == precedente) {
        nom_affiche = nom_note
    } else {
        nom_affiche = ""
    }
    dessiner(hz, nom_affiche, cents)
    precedente = nom_note
    pause(100)
})
