let a_actif = false
let b_actif = false
let tour_libre = true
forever(function () {
    a_actif = buttons.check(BoardButton.A, ButtonState.IsPressed)
    b_actif = buttons.check(BoardButton.B, ButtonState.IsPressed)
    if (!a_actif && !b_actif) {
        leds.setLed(LedColor.Red, false)
        leds.setLed(LedColor.Blue, false)
        tour_libre = true
    } else if (tour_libre && a_actif) {
        leds.setLed(LedColor.Red, true)
        tour_libre = false
    } else if (tour_libre && b_actif) {
        leds.setLed(LedColor.Blue, true)
        tour_libre = false
    }
    pause(20)
})
