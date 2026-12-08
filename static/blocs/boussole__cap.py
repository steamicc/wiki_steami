from steami import Screen
from steami import Compass
import utime

steami_screen = Screen()
steami_screen.begin()
steami_compass = Compass()

while True:
    steami_screen.clear()
    steami_screen.compass(steami_compass.heading())
    steami_screen.show()
    print(steami_compass.direction())
    utime.sleep_ms(200)
