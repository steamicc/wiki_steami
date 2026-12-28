function degres(cap: number) {
    if (cap != cap) {
        return "nan"
    } else {
        return convertToText((Math.round(cap) % 360 + 360) % 360) + " °"
    }
}
let a_plat = 0
let compense = 0
if (sensors.isReady(BoardSensor.Compass)) {
    console.log("Boussole prête. MENU pour calibrer (12 s).")
} else {
    console.log("Pas de boussole :" + " " + sensors.about(SensorDetail.State, BoardSensor.Compass))
}
forever(function () {
    if (buttons.check(BoardButton.Menu, ButtonState.WasPressed)) {
        console.log("Calibration : tourner lentement la carte dans tous les sens...")
        sensors.calibrateCompass(12)
        if (sensors.calibrationWorked()) {
            console.log("Calibration terminée. Pencher la carte sans la tourner.")
        } else {
            console.log("Un axe n'a pas assez tourné : MENU pour recommencer.")
        }
    }
    a_plat = sensors.heading()
    compense = sensors.heading(true)
    console.log("à plat :" + " " + degres(a_plat) + " " + "  compensé :" + " " + degres(compense))
    pause(500)
})
