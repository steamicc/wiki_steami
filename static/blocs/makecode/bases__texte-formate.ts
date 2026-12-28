let temperature = 0
let humidite = 0
forever(function () {
    temperature = Math.roundDecimals(sensors.temperature(), 1)
    humidite = Math.round(sensors.humidity())
    console.log("Il fait " + temperature + " °C, avec " + humidite + " % d'humidité.")
    pause(2000)
})
