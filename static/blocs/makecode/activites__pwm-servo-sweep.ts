let angle = -90
while (angle < 91) {
    edge.servo(EdgePwmPin.P10, angle + 90)
    console.log(angle)
    pause(300)
    angle += 10
}
angle = 90
while (angle > -91) {
    edge.servo(EdgePwmPin.P10, angle + 90)
    console.log(angle)
    pause(300)
    angle -= 10
}
edge.servo(EdgePwmPin.P10, 90)
