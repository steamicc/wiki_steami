forever(function () {
    screen.clear()
    screen.title("Distance")
    screen.value(sensors.distance(DistanceUnit.Millimeters), "mm")
    console.log(sensors.distance(DistanceUnit.Millimeters))
    pause(200)
})
