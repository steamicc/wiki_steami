let temperature = 0
forever(function () {
    temperature = sensors.temperature()
    leds.setLedRGBOff()
    if (temperature < 19) {
        leds.setLed(LedColor.Blue, true)
        console.log("Trop froid : " + temperature)
    } else if (temperature > 25) {
        leds.setLed(LedColor.Red, true)
        console.log("Trop chaud : " + temperature)
    } else {
        leds.setLed(LedColor.Green, true)
        console.log("Bien : " + temperature)
    }
    pause(1000)
})
