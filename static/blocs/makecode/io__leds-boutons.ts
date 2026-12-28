forever(function () {
    if (buttons.check(BoardButton.A, ButtonState.WasPressed)) {
        console.log("A_BUTTON pressed")
        leds.toggleLed(LedColor.Red)
    }
    if (buttons.check(BoardButton.B, ButtonState.WasPressed)) {
        console.log("B_BUTTON pressed")
        leds.toggleLed(LedColor.Green)
    }
    if (buttons.check(BoardButton.Menu, ButtonState.WasPressed)) {
        console.log("MENU_BUTTON pressed")
        leds.toggleLed(LedColor.Blue)
    }
    pause(10)
})
