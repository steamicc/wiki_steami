from steami import Screen
from steami import Accelerometer
from steami import tone
import utime
from steami import no_tone

steami_screen = Screen()
steami_screen.begin()
steami_accelerometer = Accelerometer()

SEUIL_CHOC = 1.5
try:
    while True:
        steami_screen.clear()
        steami_screen.title('Inclinaison')
        steami_screen.text(steami_accelerometer.orientation(), at='CENTER')
        steami_screen.subtitle(*str('X:' + str(round(steami_accelerometer.x(), 2)) + 'g\nY:' + str(round(steami_accelerometer.y(), 2)) + 'g\nZ:' + str(round(steami_accelerometer.z(), 2)) + 'g').split('\n'))
        steami_screen.show()
        if steami_accelerometer.strength() > SEUIL_CHOC:
            tone(int(880), int(80))
        utime.sleep_ms(200)
finally:
    no_tone()
