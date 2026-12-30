let brut = 0
let volts = 0
for (let index = 0; index < 20; index++) {
    brut = edge.readAnalog(EdgeAnalogPin.P2) * 64
    volts = Math.roundDecimals(brut * 3.3 / 65535, 2)
    console.log(brut + "  " + volts + " V")
    pause(500)
}
