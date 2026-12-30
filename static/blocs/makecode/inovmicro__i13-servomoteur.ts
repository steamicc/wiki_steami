forever(function () {
    modules.servo1.setAngle(0)
    console.log(0)
    pause(1000)
    modules.servo1.setAngle(180)
    console.log(180)
    pause(1000)
})
