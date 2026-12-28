forever(function () {
    screen.clear()
    screen.title("Bonjour")
    screen.value(Math.roundDecimals(sensors.temperature(), 1), "°C")
    console.log(sensors.temperature())
    pause(1000)
})
