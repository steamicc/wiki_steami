console.log("Bonjour !")
forever(function () {
    console.log("@Graph:Température:" + sensors.temperature() + "|")
    pause(50)
    pause(1000)
})
