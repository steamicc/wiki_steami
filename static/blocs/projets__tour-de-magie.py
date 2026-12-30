from steami import Magnetometer
import utime
from steami import Screen
import math
from steami import tone

steami_screen = Screen()
steami_screen.begin()
steami_magnetometer = Magnetometer()

def dessiner(hauteur):
    steami_screen.clear()
    steami_screen.circle(steami_screen.u(64), steami_screen.u(80 - hauteur), steami_screen.u(16), color=(255, 255, 85), fill=True)
    steami_screen.circle(steami_screen.u(57), steami_screen.u(76 - hauteur), steami_screen.u(3), color=(68, 68, 68), fill=True)
    steami_screen.circle(steami_screen.u(71), steami_screen.u(76 - hauteur), steami_screen.u(3), color=(68, 68, 68), fill=True)
    steami_screen.rect(steami_screen.u(38), steami_screen.u(72), steami_screen.u(52), steami_screen.u(34), color=(153, 153, 153), fill=True)
    steami_screen.rect(steami_screen.u(38), steami_screen.u(78), steami_screen.u(52), steami_screen.u(6), color=(255, 85, 85), fill=True)
    steami_screen.show()

somme = 0
for count in range(20):
    somme = somme + steami_magnetometer.strength()
    utime.sleep_ms(50)
repos = somme / 20
sorti = False
dessiner(-9)
if repos > 0:
    print('Prêt')
else:
    print('Le magnétomètre ne répond pas')

while True:
    aimant = math.fabs(steami_magnetometer.strength() - repos) > 40
    if aimant and (not sorti):
        sorti = True
        print('Abracadabra !')
        for hauteur in range(-9, 24, 3):
            dessiner(hauteur)
            tone(int(700 + 20 * hauteur), int(40))
            utime.sleep_ms(40)
        utime.sleep(1)
    if sorti and (not aimant):
        sorti = False
        dessiner(-9)
    utime.sleep_ms(50)
