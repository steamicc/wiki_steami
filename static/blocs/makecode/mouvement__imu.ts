let acceleration = ""
let rotation = ""
if (!sensors.isReady(BoardSensor.Accelerometer)) {
    console.log("Pas d'accéléromètre : " + sensors.about(SensorDetail.State, BoardSensor.Accelerometer))
}
sensors.onMove(BoardMove.Shaken, function () {
    console.log("Secousse !")
})
forever(function () {
    acceleration = "a = " + Math.roundDecimals(sensors.acceleration(BoardAxis.X), 2) + " " + Math.roundDecimals(sensors.acceleration(BoardAxis.Y), 2) + " " + Math.roundDecimals(sensors.acceleration(BoardAxis.Z), 2) + " g"
    rotation = "rotation = " + Math.round(sensors.rotation(BoardAxis.X)) + " " + Math.round(sensors.rotation(BoardAxis.Y)) + " " + Math.round(sensors.rotation(BoardAxis.Z)) + " °/s"
    console.log(acceleration + "   " + rotation)
    pause(200)
})
