let ax = 0
let ay = 0
forever(function () {
    ax = sensors.acceleration(BoardAxis.X)
    ay = sensors.acceleration(BoardAxis.Y)
    if (Math.abs(ax) < 0.05 && Math.abs(ay) < 0.05) {
        leds.setLed(LedColor.Green, true)
    } else {
        leds.setLed(LedColor.Green, false)
    }
    screen.clear()
    screen.rectangle(ScreenShape.Outline, 54, 54, 20, 20, 0x999999)
    screen.circle(ScreenShape.Filled, 64 - 50 * ay, 64 + 50 * ax, 8, 0xffffff)
    pause(20)
})
