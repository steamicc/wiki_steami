screen.setDecimals(2)
forever(function () {
    screen.clear()
    screen.title("Accélération")
    screen.value(Math.roundDecimals(sensors.acceleration(BoardAxis.Z), 2), "g")
    screen.subtitle(sensors.positionName(sensors.position()))
    console.log(sensors.positionName(sensors.position()))
    pause(500)
})
