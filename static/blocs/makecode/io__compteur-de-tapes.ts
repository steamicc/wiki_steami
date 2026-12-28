screen.clear()
screen.title("Appuyer sur A")
forever(function () {
    if (buttons.check(BoardButton.A, ButtonState.WasPressed)) {
        leds.toggleLed(LedColor.Green)
        console.log(buttons.presses(BoardButton.A))
    }
    pause(50)
})
