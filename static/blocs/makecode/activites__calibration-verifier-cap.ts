screen.clear()
screen.title("Tourner")
sensors.calibrateCompass(12)
forever(function () {
    screen.clear()
    screen.compass(sensors.heading())
    pause(200)
})
