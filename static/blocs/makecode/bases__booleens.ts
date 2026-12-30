let allumee = false
buttons.onEvent(BoardButton.A, ButtonEvent.Pressed, function () {
    allumee = !allumee
    console.log("Allumée : " + allumee)
})
forever(function () {
    if (allumee) {
        leds.setLed(LedColor.Green, true)
    } else {
        leds.setLed(LedColor.Green, false)
    }
    pause(50)
})
