let humidite = 0
let seuil = 70
forever(function () {
    humidite = Math.roundDecimals(sensors.humidity(), 1)
    console.log("Humidité : " + humidite + " %")
    if (humidite > seuil) {
        console.log("Attention : humidité trop haute")
        for (let count = 0; count < 2; count++) {
            music.playTone(1500, 200)
            pause(300)
        }
    }
    pause(1000)
})
