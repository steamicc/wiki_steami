function map_val(val: number, in_min: number, in_max: number, out_min: number, out_max: number) {
    let rapport = (val - in_min) / (in_max - in_min)
    return Math.trunc(out_min + rapport * (out_max - out_min))
}
let distance = 0
let frequence = 0
let DIST_MIN = 50
let DIST_MAX = 500
let FREQ_MIN = 440
let FREQ_MAX = 880
console.log("Thérémine prêt. Bougez la main devant le capteur !")
forever(function () {
    distance = sensors.distance(DistanceUnit.Millimeters)
    if (DIST_MIN <= distance && distance <= DIST_MAX) {
        frequence = map_val(distance, DIST_MIN, DIST_MAX, FREQ_MIN, FREQ_MAX)
        music.ringTone(frequence)
    } else {
        music.stopAllSounds()
    }
    pause(30)
})
