let DELAI = 500
forever(function () {
    leds.setLed(LedColor.Blue, true)
    pause(DELAI)
    leds.setLed(LedColor.Blue, false)
    pause(DELAI)
})
