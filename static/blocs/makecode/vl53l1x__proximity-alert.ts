let distance = 0
forever(function () {
    distance = sensors.distance(DistanceUnit.Millimeters)
    console.log("Distance : " + distance + " mm")
    if (distance > 0 && distance < 200) {
        music.ringTone(1500 - 5 * distance)
    } else {
        music.stopAllSounds()
    }
    pause(50)
})
