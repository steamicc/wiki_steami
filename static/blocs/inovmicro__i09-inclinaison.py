from steami import Accelerometer
from steami import Screen
from steami import tone
import utime
from steami import no_tone

steami_screen = Screen()
steami_screen.begin()
steami_accelerometer = Accelerometer()

SEUIL_CHOC = 1.5
FREQUENCE_BIP = 880
DUREE_BIP_MS = 80
PAUSE_MS = 200
try:
    while True:
        x, y, z = steami_accelerometer.read()
        steami_screen.clear()
        steami_screen.title('Inclinaison')
        steami_screen.text(steami_accelerometer.orientation(), at='CENTER')
        steami_screen.subtitle(*str('X:' + '{:+.2f}'.format(x) + 'g\nY:' + '{:+.2f}'.format(y) + 'g\nZ:' + '{:+.2f}'.format(z) + 'g').split('\n'))
        steami_screen.show()
        if steami_accelerometer.strength() > SEUIL_CHOC:
            tone(int(FREQUENCE_BIP), int(DUREE_BIP_MS))
        utime.sleep_ms(PAUSE_MS)
finally:
    no_tone()
