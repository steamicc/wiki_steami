let maintenant = false
if (!sensors.isReady(BoardSensor.Microphone)) {
    console.log("Pas de microphone :" + " " + sensors.about(SensorDetail.State, BoardSensor.Microphone))
}
sensors.setSoundWindow(20)
let claquements = 0
let fort = false
forever(function () {
    if (sensors.isSoundReady()) {
        maintenant = sensors.isLoud(70)
        if (maintenant && !fort) {
            claquements += 1
            console.log("Claquement" + " " + convertToText(claquements))
        }
        fort = maintenant
    }
    pause(5)
})
