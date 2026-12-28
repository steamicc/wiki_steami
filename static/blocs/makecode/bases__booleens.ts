let allumee = false
forever(function () {
    if (buttons.check(BoardButton.A, ButtonState.WasPressed)) {
        allumee = !allumee
        console.log("Allumée :" + " " + convertToText(allumee))
    }
    if (allumee) {
        leds.setLed(LedColor.Green, true)
    } else {
        leds.setLed(LedColor.Green, false)
    }
    pause(50)
})
