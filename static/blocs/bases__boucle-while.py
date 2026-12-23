from steami import Screen
from steami import Distance
import utime

steami_screen = Screen()
steami_screen.begin()
steami_distance = Distance()

steami_screen.clear()
steami_screen.text('Approche...', at='CENTER')
steami_screen.show()
distance = steami_distance.read()
while distance < 0 or distance > 200:
    utime.sleep_ms(100)
    distance = steami_distance.read()
print('Une main à ' + str(distance) + ' mm')
steami_screen.clear()
steami_screen.face('happy', compact=False)
steami_screen.show()
