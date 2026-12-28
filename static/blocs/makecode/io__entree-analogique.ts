forever(function () {
    console.log(edge.readAnalog(EdgeAnalogPin.P0) * 4 / 4096 * 3.3)
    pause(1000)
})
