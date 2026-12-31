from steami import Distance
from steami import tone
from steami import no_tone
import utime

steami_distance = Distance()

def map_val(val, in_min, in_max, out_min, out_max):
    rapport = (val - in_min) / (in_max - in_min)
    return int(out_min + rapport * (out_max - out_min))

DIST_MIN = 50
DIST_MAX = 500
FREQ_MIN = 440
FREQ_MAX = 880
print('Thérémine prêt. Bougez la main devant le capteur !')
try:
    while True:
        distance = steami_distance.read()
        if DIST_MIN <= distance <= DIST_MAX:
            frequence = map_val(distance, DIST_MIN, DIST_MAX, FREQ_MIN, FREQ_MAX)
            tone(int(frequence), int(0))
        else:
            no_tone()
        utime.sleep_ms(30)
finally:
    no_tone()
