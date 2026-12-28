let secondes = 0
let ligne = ""
usbFile.setName("CHAMP", "CSV")
let pret = usbFile.hasWorked()
if (pret && usbFile.isEmpty()) {
    usbFile.writeLine("secondes;x_uT;y_uT;z_uT;intensite_uT")
}
let debut = control.millis()
while (pret) {
    secondes = Math.trunc((control.millis() - debut) / 1000)
    ligne = secondes + ";" + Math.roundDecimals(sensors.magneticField(BoardAxis.X), 1) + ";" + Math.roundDecimals(sensors.magneticField(BoardAxis.Y), 1) + ";" + Math.roundDecimals(sensors.magneticField(BoardAxis.Z), 1) + ";" + Math.roundDecimals(sensors.magneticField(BoardAxis.Strength), 1)
    usbFile.writeLine(ligne)
    console.log(ligne)
    pause(1000)
}
