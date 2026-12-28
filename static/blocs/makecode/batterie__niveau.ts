forever(function () {
    screen.clear()
    screen.title("Batterie")
    screen.gauge(sensors.battery(BatteryValue.Charge), 0, 100)
    console.log(sensors.battery(BatteryValue.Voltage))
    console.log(sensors.isCharging())
    pause(2000)
})
