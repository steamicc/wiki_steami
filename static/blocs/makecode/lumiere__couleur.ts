forever(function () {
    console.log(sensors.light())
    console.log(sensors.colorChannel(LightChannel.Red))
    pause(1000)
})
