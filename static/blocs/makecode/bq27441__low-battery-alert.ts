let charge = 0
forever(function () {
    charge = sensors.battery(BatteryValue.Charge)
    console.log("Charge : " + charge + " %")
    if (charge <= 20) {
        leds.setLed(LedColor.Red, true)
        pause(500)
        leds.setLed(LedColor.Red, false)
    }
    if (charge <= 5) {
        for (let count = 0; count < 2; count++) {
            music.playTone(1500, 200)
            pause(300)
        }
    }
    pause(1000)
})
