forever(function () {
    if (sensors.isNear(100)) {
        leds.setLed(LedColor.Red, true)
    } else {
        leds.setLed(LedColor.Red, false)
    }
    pause(100)
})
