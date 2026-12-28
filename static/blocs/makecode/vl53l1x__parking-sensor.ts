let distance = 0
forever(function () {
    distance = sensors.distance(DistanceUnit.Millimeters)
    if (distance > 0 && distance < 200) {
        console.log("Distance : " + distance + " mm")
        music.playTone(1600, 20)
        pause(20 + 3 * distance)
    } else {
        music.stopAllSounds()
        pause(50)
    }
})
