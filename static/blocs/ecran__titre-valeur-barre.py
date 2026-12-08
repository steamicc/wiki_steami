from steami import Screen
from steami import Distance
import utime

steami_screen = Screen()
steami_screen.begin()
steami_distance = Distance()

while True:
    steami_screen.clear()
    steami_screen.title('Distance')
    steami_screen.value(steami_distance.read(), unit='mm')
    steami_screen.bar(steami_distance.read(), 500)
    steami_screen.show()
    utime.sleep_ms(200)
