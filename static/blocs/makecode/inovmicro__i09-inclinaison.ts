let SEUIL_CHOC = 1.5
forever(function () {
    screen.clear()
    screen.title("Inclinaison")
    screen.text(sensors.positionName(sensors.position()), ScreenPlace.Center)
    screen.subtitle("X:" + Math.roundDecimals(sensors.acceleration(BoardAxis.X), 2) + "g" + extras.newLine() + "Y:" + Math.roundDecimals(sensors.acceleration(BoardAxis.Y), 2) + "g" + extras.newLine() + "Z:" + Math.roundDecimals(sensors.acceleration(BoardAxis.Z), 2) + "g")
    if (sensors.acceleration(BoardAxis.Strength) > SEUIL_CHOC) {
        music.tone(880, 80)
    }
    pause(200)
})
