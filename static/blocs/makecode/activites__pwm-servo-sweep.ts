let angle = 0
while (angle < 181) {
    modules.servo1.setAngle(angle)
    console.log(angle)
    pause(300)
    angle += 10
}
angle = 180
while (angle > -1) {
    modules.servo1.setAngle(angle)
    console.log(angle)
    pause(300)
    angle += -10
}
modules.servo1.setAngle(90)
