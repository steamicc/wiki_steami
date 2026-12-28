screen.clear()
screen.text("Approche...", ScreenPlace.Center)
let distance = sensors.distance(DistanceUnit.Millimeters)
while (distance < 0 || distance > 200) {
    pause(100)
    distance = sensors.distance(DistanceUnit.Millimeters)
}
console.log("Une main à " + distance + " mm")
screen.clear()
screen.face(ScreenFace.Happy)
