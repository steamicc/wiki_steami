forever(function () {
    screen.clear()
    screen.title(sensors.gestureName(sensors.waitForGesture(50)))
})
