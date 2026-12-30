let SEUIL_CHOC = 1.5
let x = 0
let y = 0
let z = 0
forever(function () {
    x = Math.roundDecimals(sensors.acceleration(BoardAxis.X), 2)
    y = Math.roundDecimals(sensors.acceleration(BoardAxis.Y), 2)
    z = Math.roundDecimals(sensors.acceleration(BoardAxis.Z), 2)
    screen.clear()
    screen.title("Inclinaison")
    screen.text(sensors.positionName(sensors.position()), ScreenPlace.Center)
    screen.subtitle("X:" + x + "g" + extras.newLine() + "Y:" + y + "g" + extras.newLine() + "Z:" + z + "g")
    if (sensors.acceleration(BoardAxis.Strength) > SEUIL_CHOC) {
        music.tone(880, 80)
    }
    pause(200)
})
