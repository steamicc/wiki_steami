let a = false
let b = false
forever(function () {
    a = buttons.check(BoardButton.A, ButtonState.IsPressed)
    b = buttons.check(BoardButton.B, ButtonState.IsPressed)
    leds.setLedRGBOff()
    if (a && b) {
        leds.setLed(LedColor.Green, true)
    } else if (a || b) {
        leds.setLed(LedColor.Blue, true)
    }
    pause(50)
})
