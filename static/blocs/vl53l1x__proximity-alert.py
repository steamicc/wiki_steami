from steami import Distance
from steami import tone
from steami import no_tone
import utime

steami_distance = Distance()

try:
    while True:
        distance = steami_distance.read()
        print('Distance : ' + str(distance) + ' mm')
        if distance > 0 and distance < 200:
            tone(int(1500 - 5 * distance), int(0))
        else:
            no_tone()
        utime.sleep_ms(50)
finally:
    no_tone()
