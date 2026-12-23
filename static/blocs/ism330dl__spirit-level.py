from steami import Accelerometer
import math
from steami import Led
from steami import Screen
import utime

steami_screen = Screen()
steami_screen.begin()
steami_accelerometer = Accelerometer()
steami_led = Led()

while True:
    ax = steami_accelerometer.x()
    ay = steami_accelerometer.y()
    if math.fabs(ax) < 0.05 and math.fabs(ay) < 0.05:
        steami_led.on(Led.GREEN)
    else:
        steami_led.off(Led.GREEN)
    steami_screen.clear()
    steami_screen.rect(steami_screen.u(54), steami_screen.u(54), steami_screen.u(20), steami_screen.u(20), color=(153, 153, 153))
    steami_screen.circle(steami_screen.u(64 - 50 * ay), steami_screen.u(64 + 50 * ax), steami_screen.u(8), fill=True)
    steami_screen.show()
    utime.sleep_ms(20)
