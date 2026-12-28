forever(function () {
    screen.clear()
    screen.title("Distance")
    screen.value(sensors.distance(DistanceUnit.Millimeters), "mm")
    screen.bar(sensors.distance(DistanceUnit.Millimeters), 500)
    pause(200)
})
