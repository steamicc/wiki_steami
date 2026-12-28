forever(function () {
    screen.clear()
    screen.compass(sensors.heading())
    console.log(sensors.direction())
    pause(200)
})
