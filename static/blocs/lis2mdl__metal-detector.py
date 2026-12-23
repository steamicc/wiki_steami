from steami import Magnetometer
import utime
import math
from steami import Screen
from steami import tone

steami_screen = Screen()
steami_screen.begin()
steami_magnetometer = Magnetometer()

print('Garder la carte loin de tout métal')
somme = 0
for count in range(20):
    somme = somme + steami_magnetometer.strength()
    utime.sleep_ms(100)
repos = somme / 20
print('Champ au repos : ' + str(round(repos, 1)) + ' uT')

while True:
    ecart = math.fabs(steami_magnetometer.strength() - repos)
    steami_screen.clear()
    steami_screen.gauge(min([ecart, 60]), 0, 60)
    steami_screen.value(round(ecart, 1), unit='uT')
    steami_screen.show()
    if ecart > 8:
        tone(int(800 + 35 * min([ecart, 60])), int(60))
    utime.sleep_ms(150)
