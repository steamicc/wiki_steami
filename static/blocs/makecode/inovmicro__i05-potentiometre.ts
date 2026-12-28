let valeur = 0
let part = 0
edge.setFrequency(EdgePwmPin.P10, 1000)
edge.writeAnalog(EdgePwmPin.P10, 512)
let tour = 0
forever(function () {
    valeur = edge.readAnalog(EdgeAnalogPin.P3) * 4
    part = valeur / 4095
    edge.writeAnalog(EdgePwmPin.P10, Math.min(Math.max(part * 100, 0), 100) * 1023 / 100)
    if (tour % 10 == 0) {
        console.log(Math.trunc(part * 65535))
    }
    tour = tour + 1
    pause(20)
})
