console.log("Bonjour !")
forever(function () {
    console.logValue("Température", sensors.temperature())
    pause(1000)
})
