from steami import Screen
from steami import Compass
import utime

steami_screen = Screen()
steami_screen.begin()
steami_compass = Compass()

steami_screen.clear()
steami_screen.title('Tourner')
steami_screen.show()
steami_compass.calibrate()

while True:
    steami_screen.clear()
    steami_screen.compass(steami_compass.heading())
    steami_screen.show()
    utime.sleep_ms(200)
