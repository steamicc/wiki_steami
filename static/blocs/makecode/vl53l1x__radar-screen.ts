let distance = 0
let proximite = 0
if (!sensors.isReady(BoardSensor.Distance)) {
    console.log("VL53L1X absent : " + sensors.about(SensorDetail.State, BoardSensor.Distance))
    while (true) {
        pause(1000)
    }
}
forever(function () {
    distance = sensors.distance(DistanceUnit.Millimeters)
    screen.clear()
    screen.title("RADAR")
    if (distance < 0 || distance > 1000) {
        screen.gauge(0, 0, 1000, 0x666666)
        screen.text("---- mm", ScreenPlace.Center, 2)
        screen.subtitle("Hors de portée")
    } else {
        proximite = 1000 - distance
        if (proximite > 700) {
            screen.gauge(proximite, 0, 1000, 0xff5555)
        } else if (proximite > 400) {
            screen.gauge(proximite, 0, 1000, 0xbbbbbb)
        } else {
            screen.gauge(proximite, 0, 1000, 0x999999)
        }
        screen.value(distance, "mm")
        screen.subtitle("Proximité")
    }
    pause(50)
})
