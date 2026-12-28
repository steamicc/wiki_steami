let secondes = 0
let ligne = ""
usbFile.setName("BATTERIE", "CSV")
let pret = usbFile.hasWorked()
if (pret && usbFile.isEmpty()) {
    usbFile.writeLine("secondes;tension_V;charge_pct;courant_mA")
}
let debut = control.millis()
while (pret) {
    secondes = Math.trunc((control.millis() - debut) / 1000)
    ligne = secondes + ";" + sensors.battery(BatteryValue.Voltage) + ";" + sensors.battery(BatteryValue.Charge) + ";" + sensors.battery(BatteryValue.Current)
    usbFile.writeLine(ligne)
    console.log(ligne)
    pause(60000)
}
