function couleur(db: number) {
    if (db >= SEUIL_TRES_FORT_DB) {
        return screen.color(0xff5555)
    }
    if (db >= SEUIL_FORT_DB) {
        return screen.color(0xffff55)
    }
    return screen.color(0x77ff77)
}
function dessiner(db: number, le_plus_fort: number) {
    screen.clear()
    screen.gauge(db, JAUGE_MIN, JAUGE_MAX, couleur(db))
    screen.title("SON")
    if (db == db) {
        screen.value(Math.round(db), "dB SPL")
    } else {
        screen.text("--" + " " + "dB SPL", ScreenPlace.Center, 2)
    }
    screen.subtitle("max " + convertToText(Math.round(le_plus_fort)))
}
let db = 0
let FENETRE_MS = 200
let JAUGE_MIN = 30
let JAUGE_MAX = 100
let SEUIL_FORT_DB = 60
let SEUIL_TRES_FORT_DB = 80
if (!sensors.isReady(BoardSensor.Microphone)) {
    console.log("Pas de microphone :" + " " + sensors.about(SensorDetail.State, BoardSensor.Microphone))
    screen.clear()
    screen.title("SONOMÈTRE")
    screen.subtitle("Pas de micro" + extras.newLine() + sensors.about(SensorDetail.State, BoardSensor.Microphone))
    while (true) {
        pause(1000)
    }
}
sensors.setSoundWindow(FENETRE_MS)
console.log("Microphone:" + " " + sensors.about(SensorDetail.Chip, BoardSensor.Microphone))
let le_plus_fort = 0.0
forever(function () {
    if (sensors.isSoundReady()) {
        db = sensors.soundLevel()
        if (db > le_plus_fort) {
            le_plus_fort = db
        }
        console.log(convertToText(Math.roundDecimals(db, 1)) + " dB SPL (max " + convertToText(Math.roundDecimals(le_plus_fort, 1)) + ")")
        dessiner(db, le_plus_fort)
    }
    pause(10)
})
