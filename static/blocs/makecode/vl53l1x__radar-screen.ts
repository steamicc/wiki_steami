function dessiner(distance: number) {
    screen.clear()
    if (distance < 0 || distance > 1000) {
        screen.title("RADAR")
        screen.text("----" + " " + "mm", ScreenPlace.Center, 2)
        screen.subtitle("Hors de portée")
    } else {
        if (distance < 300) {
            screen.gauge(1000 - distance, 0, 1000, 0xff5555)
        } else if (distance < 600) {
            screen.gauge(1000 - distance, 0, 1000, 0xffff55)
        } else {
            screen.gauge(1000 - distance, 0, 1000, 0x77ff77)
        }
        screen.title("RADAR")
        screen.value(distance, "mm")
    }
}
forever(function () {
    dessiner(sensors.distance(DistanceUnit.Millimeters))
    pause(50)
})
