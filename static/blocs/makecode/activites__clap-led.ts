function dessiner(allumee: boolean, claquements: number) {
    screen.clear()
    screen.title("CLAQUEMENTS")
    if (allumee) {
        screen.text("ON", ScreenPlace.Center, 2, 0x5555ff)
    } else {
        screen.text("OFF", ScreenPlace.Center, 2, 0x999999)
    }
    screen.subtitle("Nombre : " + convertToText(claquements) + extras.newLine() + CONSIGNE)
}
let CONSIGNE = ""
let instant = 0
let niveau = 0
let FENETRE_MS = 10
let CLAP_DB = 80
let HOLD_OFF_MS = 300
leds.setLed(LedColor.Blue, false)
if (!sensors.isReady(BoardSensor.Microphone)) {
    console.log("Pas de microphone :" + " " + sensors.about(SensorDetail.State, BoardSensor.Microphone))
    screen.clear()
    screen.title("CLAQUEMENTS")
    screen.subtitle("Pas de micro" + extras.newLine() + sensors.about(SensorDetail.State, BoardSensor.Microphone))
    while (true) {
        pause(1000)
    }
}
sensors.setSoundWindow(FENETRE_MS)
let PETIT_ECRAN = screen.info(ScreenInfo.Width) < 240
if (PETIT_ECRAN) {
    CONSIGNE = "Applaudir"
} else {
    CONSIGNE = "Taper des mains"
}
let allumee = false
let claquements = 0
dessiner(allumee, claquements)
console.log("Taper des mains près de la carte.")
forever(function () {
    if (sensors.isSoundReady() && sensors.isLoud(CLAP_DB)) {
        instant = control.millis()
        claquements += 1
        allumee = !allumee
        if (allumee) {
            leds.setLed(LedColor.Blue, true)
        } else {
            leds.setLed(LedColor.Blue, false)
        }
        if (allumee) {
            console.log("Claquement " + convertToText(claquements) + " : LED " + "allumée")
        } else {
            console.log("Claquement " + convertToText(claquements) + " : LED " + "éteinte")
        }
        dessiner(allumee, claquements)
        while (control.millis() - instant < HOLD_OFF_MS) {
            pause(10)
        }
        niveau = sensors.soundLevel()
    }
    pause(1)
})
