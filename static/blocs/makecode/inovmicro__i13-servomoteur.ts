forever(function () {
    edge.servo(EdgePwmPin.P10, 0)
    console.log(-90)
    pause(1000)
    edge.servo(EdgePwmPin.P10, 180)
    console.log(90)
    pause(1000)
})
