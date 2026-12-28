usbFile.setName("MESURES", "CSV")
usbFile.clear()
forever(function () {
    usbFile.writeLine(convertToText(sensors.temperature()))
    console.log(sensors.temperature())
    pause(2000)
})
