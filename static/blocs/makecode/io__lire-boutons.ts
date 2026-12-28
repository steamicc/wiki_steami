forever(function () {
    if (buttons.check(BoardButton.A, ButtonState.IsPressed)) {
        leds.setLed(LedColor.Red, true)
    } else {
        leds.setLed(LedColor.Red, false)
    }
    if (buttons.check(BoardButton.B, ButtonState.IsPressed)) {
        leds.setLed(LedColor.Green, true)
    } else {
        leds.setLed(LedColor.Green, false)
    }
    if (buttons.check(BoardButton.Menu, ButtonState.IsPressed)) {
        leds.setLed(LedColor.Blue, true)
    } else {
        leds.setLed(LedColor.Blue, false)
    }
})
