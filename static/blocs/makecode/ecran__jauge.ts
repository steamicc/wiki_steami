forever(function () {
    screen.clear()
    screen.title("Humidité")
    screen.gauge(Math.round(sensors.humidity()), 0, 100)
    pause(1000)
})
