buttons.onEvent(BoardButton.A, ButtonEvent.Pressed, function () {
    console.log("A_BUTTON pressed")
    leds.toggleLed(LedColor.Red)
})
buttons.onEvent(BoardButton.B, ButtonEvent.Pressed, function () {
    console.log("B_BUTTON pressed")
    leds.toggleLed(LedColor.Green)
})
buttons.onEvent(BoardButton.Menu, ButtonEvent.Pressed, function () {
    console.log("MENU_BUTTON pressed")
    leds.toggleLed(LedColor.Blue)
})
