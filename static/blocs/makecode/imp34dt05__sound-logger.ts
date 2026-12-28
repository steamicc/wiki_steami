let secondes = 0
let somme = 0
let maximum = 0
let niveau = 0
let ligne = ""
usbFile.setName("SONS", "CSV")
let pret = usbFile.hasWorked()
if (pret && usbFile.isEmpty()) {
    usbFile.writeLine("secondes;moyenne_dB;maximum_dB")
}
let debut = control.millis()
while (pret) {
    secondes = Math.trunc((control.millis() - debut) / 1000)
    somme = 0
    maximum = 0
    for (let count = 0; count < 100; count++) {
        niveau = sensors.soundLevel()
        somme = somme + niveau
        maximum = Math.max(maximum, niveau)
        pause(100)
    }
    ligne = secondes + ";" + Math.roundDecimals(somme / 100, 1) + ";" + Math.roundDecimals(maximum, 1)
    usbFile.writeLine(ligne)
    console.log(ligne)
}
