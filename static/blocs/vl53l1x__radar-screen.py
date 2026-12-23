from steami import Screen
from steami import Distance
import utime

steami_screen = Screen()
steami_screen.begin()
steami_distance = Distance()

def dessiner(distance):
    steami_screen.clear()
    if distance < 0 or distance > 1000:
        steami_screen.title('RADAR')
        steami_screen.value('----', unit='mm')
        steami_screen.subtitle('Hors de portée')
    else:
        if distance < 300:
            steami_screen.gauge(1000 - distance, 0, 1000, color=(255, 85, 85))
        elif distance < 600:
            steami_screen.gauge(1000 - distance, 0, 1000, color=(255, 255, 85))
        else:
            steami_screen.gauge(1000 - distance, 0, 1000, color=(119, 255, 119))
        steami_screen.title('RADAR')
        steami_screen.value(distance, unit='mm')
    steami_screen.show()

while True:
    dessiner(steami_distance.read())
    utime.sleep_ms(50)
