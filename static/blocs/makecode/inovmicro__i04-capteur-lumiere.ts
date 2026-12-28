let part = 0
let lumiere = 0
let SEUIL_CLAIR = 30000
forever(function () {
    part = edge.readAnalog(EdgeAnalogPin.P3) * 4 / 4095
    lumiere = Math.trunc(part * 65535)
    console.log(lumiere)
    if (lumiere > SEUIL_CLAIR) {
        leds.setLedRGBOff()
        leds.setLed(LedColor.Green, true)
    } else {
        leds.setLedRGBOff()
        leds.setLed(LedColor.Red, true)
    }
    pause(500)
})
