forever(function () {
    leds.setLed(LedColor.Blue, true)
    pause(500)
    leds.setLed(LedColor.Blue, false)
    pause(500)
})
