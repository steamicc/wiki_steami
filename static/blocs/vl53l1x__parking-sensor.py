from steami import Distance
from steami import tone
import utime
from steami import no_tone

steami_distance = Distance()

try:
    while True:
        distance = steami_distance.read()
        if distance > 0 and distance < 200:
            print('Distance : ' + str(distance) + ' mm')
            tone(int(1600), int(20))
            utime.sleep_ms(20 + 3 * distance)
        else:
            no_tone()
            utime.sleep_ms(50)
finally:
    no_tone()
