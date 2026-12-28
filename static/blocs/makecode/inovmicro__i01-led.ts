let delai = 500
forever(function () {
    leds.setLed(LedColor.Blue, true)
    pause(delai)
    leds.setLed(LedColor.Blue, false)
    pause(delai)
})
