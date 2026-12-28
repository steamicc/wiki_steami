let secondes = 0
let ligne = ""
usbFile.setName("MESURES", "CSV")
let pret = usbFile.hasWorked()
if (pret && usbFile.isEmpty()) {
    usbFile.writeLine("secondes;humidite_pct;temperature_C")
}
let debut = control.millis()
while (pret) {
    secondes = Math.trunc((control.millis() - debut) / 1000)
    ligne = secondes + ";" + Math.roundDecimals(sensors.humidity(), 1) + ";" + Math.roundDecimals(sensors.temperature(), 1)
    usbFile.writeLine(ligne)
    console.log(ligne)
    pause(5000)
}
